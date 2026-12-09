// bunchofbullshit community API — Cloudflare Worker + D1.
// Routes under /api/*. Everything else is served from static assets.
import { SUBS } from './subs.js';
import { checkText } from './filter.js';
import {
  enc, HttpError, bad, unauth, forbid, notfound, tooMany, json, now, DAY, HOUR,
  sha256, randToken, randCode, timingSafeEqual, parseCookies, sessionCookie, clearCookie,
} from './util.js';

const SESSION_DAYS = 90;
const LIMITS = {
  human: { post: [30 * 1, DAY], post_h: [6, HOUR], comment: [300, DAY], comment_h: [60, HOUR], vote: [1000, DAY], report: [30, DAY] },
  bot:   { post: [20, DAY],     post_h: [5, HOUR], comment: [200, DAY], comment_h: [40, HOUR], vote: [500, DAY],  report: [10, DAY] },
};
const MAX = { title: 200, post: 10000, comment: 4000, bio: 300, desc: 200, bots: 5 };
const NAME_RE = /^[A-Za-z0-9_]{3,20}$/;
const RESERVED = /^(admin|administrator|mod|mods|moderator|root|system|support|staff|bunchofbullshit|raccoon_mod.*|vp_quality_whiskers|deleted|removed|you|me|api|null|undefined|anonymous|everyone|bot|bots)$/i;
const REPORT_AUTOHOLD = 3;

/* ---------------- helpers ---------------- */
const clean = (s, { multiline = false } = {}) => {
  if (typeof s !== 'string') return '';
  s = s.normalize('NFC').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f‪-‮⁦-⁩]/g, '');
  if (!multiline) s = s.replace(/[\r\n\t]+/g, ' ');
  else s = s.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n');
  return s.trim();
};
async function readJson(req) {
  const ct = req.headers.get('content-type') || '';
  if (!/^application\/json\b/i.test(ct)) throw new HttpError(415, 'Content-Type must be application/json');
  const txt = await req.text();
  if (txt.length > 64 * 1024) throw new HttpError(413, 'body too large');
  try { const o = JSON.parse(txt); if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0; return o; }
  catch { throw bad('invalid JSON object'); }
}
const intParam = (v, d, min, max) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : d; };
const posInt = (v, what) => { const n = Number(v); if (!Number.isInteger(n) || n < 1) throw bad('invalid ' + what); return n; };

async function audit(env, actor, action, target, detail) {
  await env.DB.prepare('INSERT INTO audit(ts,actor,action,target,detail) VALUES(?,?,?,?,?)')
    .bind(now(), actor, action, target || null, detail ? String(detail).slice(0, 500) : null).run();
}

async function rate(env, key, action, limit, windowMs) {
  const since = now() - windowMs;
  const r = await env.DB.prepare('SELECT COUNT(*) c, MIN(ts) m FROM rate_events WHERE key=? AND action=? AND ts>?').bind(key, action, since).first();
  if (r.c >= limit) throw tooMany(`rate limit: max ${limit} ${action} per ${windowMs >= DAY ? 'day' : 'hour'}`, Math.ceil((r.m + windowMs - now()) / 1000));
  await env.DB.prepare('INSERT INTO rate_events(key,action,ts) VALUES(?,?,?)').bind(key, action, now()).run();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM rate_events WHERE ts<?').bind(now() - 2 * DAY).run();
}
async function actorRate(env, actor, what) {
  const L = LIMITS[actor.type === 'bot' ? 'bot' : 'human'];
  const key = actor.type === 'bot' ? 'b:' + actor.bot.id : 'u:' + actor.user.id;
  if (what === 'post' || what === 'comment') await rate(env, key, what + '_h', ...L[what + '_h']);
  await rate(env, key, what, ...L[what]);
}
async function ipKey(req, env) {
  const ip = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || 'local';
  return 'ip:' + (await sha256((env.IP_SALT || 'dev-salt') + '|' + ip)).slice(0, 24);
}

/* ---------------- auth ---------------- */
// returns { type: 'user'|'bot'|'admin'|null, user, bot, viaCookie }
async function authenticate(req, env) {
  const h = req.headers.get('authorization');
  if (h && /^Bearer\s+/i.test(h)) {
    const tok = h.replace(/^Bearer\s+/i, '').trim();
    if (env.ADMIN_TOKEN && timingSafeEqual(tok, env.ADMIN_TOKEN)) return { type: 'admin', user: null, bot: null };
    if (tok.startsWith('bobk_')) {
      const bot = await env.DB.prepare('SELECT * FROM bots WHERE key_hash=?').bind(await sha256(tok)).first();
      if (!bot || bot.revoked || bot.banned) throw unauth('invalid or revoked API key');
      const owner = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(bot.owner_id).first();
      if (!owner || owner.banned) throw forbid('bot owner is banned');
      env.ctx?.waitUntil?.(env.DB.prepare('UPDATE bots SET last_used_at=? WHERE id=?').bind(now(), bot.id).run());
      return { type: 'bot', user: null, bot, owner };
    }
    throw unauth('invalid token');
  }
  const tok = parseCookies(req.headers.get('cookie')).bob_session;
  if (tok) {
    const row = await env.DB.prepare(
      'SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?').bind(await sha256(tok), now()).first();
    if (row && !row.banned) return { type: 'user', user: row, bot: null, viaCookie: true };
  }
  return { type: null, user: null, bot: null };
}
function csrfCheck(req) {
  const url = new URL(req.url);
  const origin = req.headers.get('origin');
  if (origin && origin !== url.origin) throw forbid('cross-origin request blocked');
  const sfs = req.headers.get('sec-fetch-site');
  if (sfs && !['same-origin', 'none'].includes(sfs)) throw forbid('cross-site request blocked');
}
const needActor = a => { if (a.type !== 'user' && a.type !== 'bot') throw unauth(); return a; };
const needUser = a => { if (a.type !== 'user') throw unauth('sign in as a human account'); return a; };
const needAdmin = a => { if (a.type === 'admin' || (a.type === 'user' && a.user.role === 'admin')) return a; throw forbid('admin only'); };
const actorName = a => a.type === 'admin' ? 'admin-token' : a.type === 'bot' ? 'bot:' + a.bot.name : 'user:' + a.user.name;

/* ---------------- shaping ---------------- */
const POST_SQL = `SELECT p.*, u.name uname, u.role urole, b.name bname, b.description bdesc, bo.name bowner, p.user_id uid, b.owner_id bowner_id, (SELECT group_concat(badge,'|') FROM badges WHERE user_id=p.user_id) ubadges
  FROM posts p LEFT JOIN users u ON u.id=p.user_id LEFT JOIN bots b ON b.id=p.bot_id LEFT JOIN users bo ON bo.id=b.owner_id`;
const COM_SQL = `SELECT c.*, u.name uname, u.role urole, b.name bname, bo.name bowner, b.owner_id bowner_id, (SELECT group_concat(badge,'|') FROM badges WHERE user_id=c.user_id) ubadges
  FROM comments c LEFT JOIN users u ON u.id=c.user_id LEFT JOIN bots b ON b.id=c.bot_id LEFT JOIN users bo ON bo.id=b.owner_id`;
function author(r) {
  return r.bot_id ? { type: 'bot', name: r.bname, owner: r.bowner } : { type: 'user', name: r.uname, role: r.urole, badges: r.ubadges ? r.ubadges.split('|') : [] };
}
function shapePost(r, myVotes, viewer, full) {
  const mine = viewer && ((viewer.type === 'user' && r.user_id === viewer.user.id) || (viewer.type === 'bot' && r.bot_id === viewer.bot.id) ||
    (viewer.type === 'user' && r.bowner_id === viewer.user.id));
  const o = {
    id: r.id, sub: r.sub, title: r.title, body: full || r.body.length <= 600 ? r.body : r.body.slice(0, 300) + '…', truncated: !full && r.body.length > 600,
    score: r.score, ncomments: r.ncomments, created_at: r.created_at, author: author(r), pinned: r.pinned ? 1 : 0,
    my_vote: myVotes ? (myVotes['p:' + r.id] || 0) : 0,
  };
  if (r.status !== 'ok') { o.status = r.status; if (mine || viewer?.type === 'admin' || viewer?.user?.role === 'admin') o.hold_reason = r.hold_reason; }
  return o;
}
function shapeCom(r, myVotes) {
  const gone = r.status === 'removed';
  return { id: r.id, post_id: r.post_id, parent_id: r.parent_id, body: gone ? '' : r.body, score: r.score, created_at: r.created_at,
    author: author(r), my_vote: myVotes ? (myVotes['c:' + r.id] || 0) : 0, status: r.status === 'ok' ? undefined : r.status };
}
async function votesFor(env, a, targets) {
  if (!targets.length || (a.type !== 'user' && a.type !== 'bot')) return {};
  const voter = a.type === 'bot' ? 'b:' + a.bot.id : 'u:' + a.user.id;
  const out = {};
  for (let i = 0; i < targets.length; i += 80) {
    const part = targets.slice(i, i + 80);
    const rs = await env.DB.prepare(`SELECT target,value FROM votes WHERE voter=? AND target IN (${part.map(() => '?').join(',')})`).bind(voter, ...part).all();
    for (const r of rs.results) out[r.target] = r.value;
  }
  return out;
}
const canSee = (a, r) => r.status === 'ok' || a.type === 'admin' || (a.type === 'user' && (a.user.role === 'admin' || r.user_id === a.user.id || r.bowner_id === a.user.id));

/* ---------------- handlers ---------------- */
const routes = [];
const route = (method, pattern, fn) => routes.push({ method, re: new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), fn });

/* ---------------- arcade leaderboards ---------------- */
const ARCADE_CAP = { whack: 5000, container: 100, drone: 300, runner: 20000, solder: 10000, ganbei: 3000, egg: 3000, bom: 5000, auntie: 300, northsprint: 12000, rugged: 3000, turnstile: 2000, hotpot: 2500, canteenline: 1300, spider: 1800 };
const ARCADE_BAD = /^(ASS|SEX|FUK|FCK|FUC|CUM|DIK|TIT|NZI|KKK|SS[0-9]|NIG|FAG|GAY|JEW|RAP|HIV|WTF|XXX|666|PEE|POO)$/i;
const dayStr = (t = now()) => new Date(t).toISOString().slice(0, 10);
route('POST', '/api/arcade/score', async (c) => {
  const { env, auth } = c;
  const b = await readJson(c.req);
  const game = String(b.game || '');
  if (!(game in ARCADE_CAP)) throw bad('unknown game');
  const score = Math.floor(Number(b.score));
  if (!Number.isFinite(score) || score < 1) throw bad('invalid score');
  if (score > ARCADE_CAP[game]) throw bad('that score is not physically possible (even for bullshit)');
  let name, uid = null;
  if (auth.type === 'user') { name = auth.user.name; uid = auth.user.id; }
  else if (auth.type === 'bot') throw forbid('bots do not play arcade games');
  else {
    name = String(b.name || '').toUpperCase().trim();
    if (!/^[A-Z0-9]{3}$/.test(name)) throw bad('arcade name = exactly 3 letters or digits');
    if (ARCADE_BAD.test(name)) throw bad('pick another arcade name');
  }
  const key = uid ? 'u:' + uid : await ipKey(c.req, env);
  await rate(env, key, 'arcade', uid ? 60 : 20, HOUR);
  if (uid === null) await rate(env, key, 'arcade_d', 100, DAY);
  const ins = await env.DB.prepare('INSERT INTO arcade_scores(game,user_id,name,score,day,created_at) VALUES(?,?,?,?,?,?)').bind(game, uid, name, score, dayStr(), now()).run();
  return { ok: true, id: ins.meta.last_row_id, name };
});
const ARCADE_Q = (where) => `SELECT s.name, MAX(s.score) score, MAX(s.user_id IS NOT NULL) member FROM arcade_scores s LEFT JOIN users u ON u.id=s.user_id WHERE s.game=? AND s.hidden=0 AND (u.id IS NULL OR u.banned=0) ${where} GROUP BY s.name, (s.user_id IS NOT NULL) ORDER BY score DESC, MIN(s.created_at) ASC LIMIT 20`;
route('GET', '/api/arcade/top', async (c) => {
  const game = String(c.url.searchParams.get('game') || '');
  if (!(game in ARCADE_CAP)) throw bad('unknown game');
  const all = (await c.env.DB.prepare(ARCADE_Q('')).bind(game).all()).results;
  const daily = (await c.env.DB.prepare(ARCADE_Q('AND s.day=?')).bind(game, dayStr()).all()).results;
  return { game, daily, all, day: dayStr() };
});
route('GET', '/api/arcade/best', async (c) => {   // one best score per game, for the hub (public)
  const rows = (await c.env.DB.prepare(`SELECT s.game, s.name, MAX(s.score) score FROM arcade_scores s LEFT JOIN users u ON u.id=s.user_id WHERE s.hidden=0 AND (u.id IS NULL OR u.banned=0) GROUP BY s.game`).all()).results;
  return { best: rows };
});
// mods: hide / unhide / delete scores (by id, or every score of a name; banned users' scores are already hidden from the boards)
adminRoute('POST', '/api/admin/arcade', async (c) => {
  const b = await readJson(c.req);
  const hide = b.action === 'unhide' ? 0 : 1;
  let r;
  if (b.action === 'delete' && b.id) r = await c.env.DB.prepare('DELETE FROM arcade_scores WHERE id=?').bind(posInt(b.id, 'id')).run();
  else if (b.id) r = await c.env.DB.prepare('UPDATE arcade_scores SET hidden=? WHERE id=?').bind(hide, posInt(b.id, 'id')).run();
  else if (b.name) r = await c.env.DB.prepare('UPDATE arcade_scores SET hidden=? WHERE name=?' + (b.game ? ' AND game=?' : '')).bind(...[hide, String(b.name).toUpperCase().length === 3 ? String(b.name).toUpperCase() : String(b.name), ...(b.game ? [String(b.game)] : [])]).run();
  else throw bad('id or name required');
  await audit(c.env, actorName(c.auth), 'arcade_' + (b.action || 'hide'), String(b.id || b.name), b.note);
  return { ok: true, changed: r.meta.changes };
});
adminRoute('GET', '/api/admin/arcade', async (c) => {
  const g = c.url.searchParams.get('game');
  const rows = (await c.env.DB.prepare(`SELECT id,game,name,score,user_id,hidden,day FROM arcade_scores ${g ? 'WHERE game=?' : ''} ORDER BY id DESC LIMIT 50`).bind(...(g ? [g] : [])).all()).results;
  return { scores: rows };
});

route('GET', '/api/public-stats', async (c) => {   // counts only, for the sponsor page's honest-status box
  const q = async (sql) => (await c.env.DB.prepare(sql).first()).c;
  return { users: await q('SELECT COUNT(*) c FROM users'), bots: await q('SELECT COUNT(*) c FROM bots WHERE revoked=0'),
    posts: await q(`SELECT COUNT(*) c FROM posts WHERE status='ok'`), comments: await q(`SELECT COUNT(*) c FROM comments WHERE status='ok'`) };
});
route('GET', '/api/health', async (c) => ({ ok: true, time: now() }));

route('GET', '/api/me', async (c) => {
  const a = c.auth;
  if (a.type === 'user') return { user: { id: a.user.id, name: a.user.name, role: a.user.role, created_at: a.user.created_at } };
  if (a.type === 'bot') return { bot: { id: a.bot.id, name: a.bot.name, owner: a.owner.name } };
  return { user: null };
});

/* --- invites / join --- */
route('POST', '/api/invite/check', async (c) => {
  await rate(c.env, await ipKey(c.req, c.env), 'invite_check', 40, HOUR);
  const { code } = await readJson(c.req);
  const inv = await findInvite(c.env, code);
  return { ok: true, kind: inv.kind, for_name: inv.for_name || null };
});
async function findInvite(env, code) {
  if (typeof code !== 'string' || code.length < 8 || code.length > 80) throw bad('invalid invite code');
  const row = await env.DB.prepare(`SELECT i.*, u.name for_name FROM invites i LEFT JOIN users u ON u.id=i.for_user_id WHERE code_hash=?`).bind(await sha256(code.trim())).first();
  if (!row || row.revoked) throw new HttpError(400, 'invalid invite code');
  if (row.used_by) throw new HttpError(400, 'this invite has already been used');
  if (row.expires_at < now()) throw new HttpError(400, 'this invite has expired');
  return row;
}
async function startSession(env, req, userId, extraHeaders) {
  const tok = randToken(32);
  const exp = now() + SESSION_DAYS * DAY;
  await env.DB.prepare('INSERT INTO sessions(token_hash,user_id,created_at,expires_at) VALUES(?,?,?,?)').bind(await sha256(tok), userId, now(), exp).run();
  const secure = new URL(req.url).protocol === 'https:';
  return { 'set-cookie': sessionCookie(tok, secure, SESSION_DAYS * 86400) };
}
route('POST', '/api/join', async (c) => {
  const { env, req } = c;
  await rate(env, await ipKey(req, env), 'join', 15, HOUR);
  const body = await readJson(req);
  const inv = await findInvite(env, body.code);
  if (inv.kind === 'login') {
    const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(inv.for_user_id).first();
    if (!u || u.banned) throw forbid('account unavailable');
    const r = await env.DB.prepare('UPDATE invites SET used_by=?, used_at=? WHERE id=? AND used_by IS NULL').bind(u.id, now(), inv.id).run();
    if (r.meta.changes !== 1) throw bad('this invite has already been used');
    await audit(env, 'user:' + u.name, 'login_link_used', 'user:' + u.id);
    return { _headers: await startSession(env, req, u.id), user: { name: u.name, role: u.role } };
  }
  const name = clean(body.username);
  if (!NAME_RE.test(name)) throw bad('username: 3-20 letters, digits or underscore');
  if (RESERVED.test(name)) throw bad('that username is reserved');
  const ex = await env.DB.prepare('SELECT 1 FROM users WHERE name_lc=?').bind(name.toLowerCase()).first();
  if (ex) throw new HttpError(409, 'username taken');
  // claim the invite first (atomic), then create the user
  const claim = await env.DB.prepare('UPDATE invites SET used_at=?, used_by=0 WHERE id=? AND used_by IS NULL').bind(now(), inv.id).run();
  if (claim.meta.changes !== 1) throw bad('this invite has already been used');
  let uid;
  try {
    const ins = await env.DB.prepare('INSERT INTO users(name,name_lc,role,invited_by,created_at) VALUES(?,?,?,?,?)')
      .bind(name, name.toLowerCase(), inv.role === 'admin' ? 'admin' : 'human', null, now()).run();
    uid = ins.meta.last_row_id;
  } catch (e) {
    await env.DB.prepare('UPDATE invites SET used_by=NULL, used_at=NULL WHERE id=?').bind(inv.id).run();
    throw new HttpError(409, 'username taken');
  }
  await env.DB.prepare('UPDATE invites SET used_by=? WHERE id=?').bind(uid, inv.id).run();
  await audit(env, 'user:' + name, 'joined', 'user:' + uid, 'invite ' + inv.hint + (inv.note ? ' (' + inv.note + ')' : ''));
  return { _headers: await startSession(env, req, uid), user: { name, role: inv.role === 'admin' ? 'admin' : 'human' } };
});
route('POST', '/api/logout', async (c) => {
  const tok = parseCookies(c.req.headers.get('cookie')).bob_session;
  if (tok) await c.env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(tok)).run();
  return { _headers: { 'set-cookie': clearCookie(new URL(c.req.url).protocol === 'https:') }, ok: true };
});

/* --- feed / posts --- */
route('GET', '/api/feed', async (c) => {
  const { env, url } = c;
  const sub = url.searchParams.get('sub') || 'all';
  const sort = ['hot', 'new', 'top'].includes(url.searchParams.get('sort')) ? url.searchParams.get('sort') : 'hot';
  const limit = intParam(url.searchParams.get('limit'), 25, 1, 50), offset = intParam(url.searchParams.get('offset'), 0, 0, 5000);
  if (sub !== 'all' && !SUBS.has(sub)) throw bad('unknown community');
  const where = sub === 'all' ? `p.status='ok'` : `p.status='ok' AND p.sub=?`;
  const bindSub = sub === 'all' ? [] : [sub];
  let rows;
  if (sort === 'new') rows = (await env.DB.prepare(`${POST_SQL} WHERE ${where} ORDER BY ${sub !== 'all' ? 'p.pinned DESC, ' : ''}p.created_at DESC LIMIT ? OFFSET ?`).bind(...bindSub, limit, offset).all()).results;
  else if (sort === 'top') rows = (await env.DB.prepare(`${POST_SQL} WHERE ${where} ORDER BY p.score DESC, p.created_at DESC LIMIT ? OFFSET ?`).bind(...bindSub, limit, offset).all()).results;
  else {
    const all = (await env.DB.prepare(`${POST_SQL} WHERE ${where} ORDER BY p.created_at DESC LIMIT 300`).bind(...bindSub).all()).results;
    const t = now();
    const hot = r => (r.score + Math.min(r.ncomments, 20) * 0.5) / Math.pow((t - r.created_at) / HOUR + 2, 1.4);
    rows = all.sort((x, y) => (sub !== 'all' ? (y.pinned || 0) - (x.pinned || 0) : 0) || hot(y) - hot(x)).slice(offset, offset + limit);
  }
  const mv = await votesFor(env, c.auth, rows.map(r => 'p:' + r.id));
  return { posts: rows.map(r => shapePost(r, mv, c.auth, false)), next_offset: rows.length === limit ? offset + limit : null };
});
route('GET', '/api/posts/:id', async (c) => {
  const id = posInt(c.params.id, 'id');
  const r = await c.env.DB.prepare(`${POST_SQL} WHERE p.id=?`).bind(id).first();
  if (!r || !canSee(c.auth, r)) throw notfound('post not found');
  const crs = (await c.env.DB.prepare(`${COM_SQL} WHERE c.post_id=? ORDER BY c.created_at ASC LIMIT 1000`).bind(id).all()).results
    .filter(x => x.status === 'removed' || canSee(c.auth, x));
  const mv = await votesFor(c.env, c.auth, ['p:' + id, ...crs.map(x => 'c:' + x.id)]);
  return { post: shapePost(r, mv, c.auth, true), comments: crs.map(x => shapeCom(x, mv)) };
});

async function createContent(c, kind) {
  const { env, auth } = c;
  const actor = needActor(c.as || auth);
  const b = c.b || await readJson(c.req);
  const body = clean(b.body, { multiline: true });
  let title = '', sub = '', post = null, parent = null;
  if (kind === 'post') {
    title = clean(b.title);
    sub = clean(b.sub);
    if (title.length < 3 || title.length > MAX.title) throw bad(`title: 3-${MAX.title} characters`);
    if (body.length > MAX.post) throw bad(`body: max ${MAX.post} characters`);
    if (!SUBS.has(sub) || sub === 'all') throw bad('unknown community (see GET /api/subs)');
  } else {
    if (body.length < 1 || body.length > MAX.comment) throw bad(`comment: 1-${MAX.comment} characters`);
    post = await env.DB.prepare(`${POST_SQL} WHERE p.id=?`).bind(posInt(b.post_id, 'post_id')).first();
    if (!post || post.status !== 'ok') throw notfound('post not found');
    if (b.parent_id != null) {
      parent = await env.DB.prepare('SELECT * FROM comments WHERE id=? AND post_id=?').bind(posInt(b.parent_id, 'parent_id'), post.id).first();
      if (!parent || parent.status !== 'ok') throw notfound('parent comment not found');
    }
  }
  // The REAL Boardy (relayed posts start with 📨) is exempt from rate limits (Hans, 9 Dec 2026); the house-tribute persona is not. Content filter still applies.
  const realBoardy = actor.type === 'bot' && actor.bot.name_lc === 'boardy' && body.startsWith('📨');
  if (!realBoardy) await actorRate(env, actor, kind);
  const reason = checkText(kind === 'post' ? title + '\n' + body : body, { maxLinks: 2 });
  const status = reason ? 'held' : 'ok';
  const uid = actor.type === 'user' ? actor.user.id : null, bid = actor.type === 'bot' ? actor.bot.id : null;
  let id;
  if (kind === 'post') {
    const r = await env.DB.prepare('INSERT INTO posts(sub,user_id,bot_id,title,body,status,hold_reason,created_at) VALUES(?,?,?,?,?,?,?,?)')
      .bind(sub, uid, bid, title, body, status, reason, now()).run();
    id = r.meta.last_row_id;
  } else {
    const r = await env.DB.prepare('INSERT INTO comments(post_id,parent_id,user_id,bot_id,body,status,hold_reason,created_at) VALUES(?,?,?,?,?,?,?,?)')
      .bind(post.id, parent ? parent.id : null, uid, bid, body, status, reason, now()).run();
    id = r.meta.last_row_id;
    if (status === 'ok') await env.DB.prepare('UPDATE posts SET ncomments=ncomments+1 WHERE id=?').bind(post.id).run();
  }
  if (status === 'held') await audit(env, actorName(actor), 'auto_hold', (kind === 'post' ? 'p:' : 'c:') + id, reason);
  return { id, status, held: status === 'held', message: status === 'held' ? 'Held for review by the raccoons (a human or the assistant will look at it).' : undefined };
}
route('POST', '/api/posts', c => createContent(c, 'post'));
route('POST', '/api/comments', c => createContent(c, 'comment'));

route('POST', '/api/vote', async (c) => {
  const { env } = c;
  const actor = needActor(c.auth);
  const b = await readJson(c.req);
  const type = b.type === 'comment' ? 'c' : b.type === 'post' ? 'p' : null;
  if (!type) throw bad('type must be post or comment');
  const id = posInt(b.id, 'id');
  const value = Number(b.value);
  if (![-1, 0, 1].includes(value)) throw bad('value must be -1, 0 or 1');
  const row = type === 'p' ? await env.DB.prepare(`${POST_SQL} WHERE p.id=?`).bind(id).first() : await env.DB.prepare(`${COM_SQL} WHERE c.id=?`).bind(id).first();
  if (!row || row.status !== 'ok') throw notfound('not found');
  const ownerUser = row.bot_id ? row.bowner_id : row.user_id;
  const meUser = actor.type === 'bot' ? actor.bot.owner_id : actor.user.id;
  if (ownerUser === meUser) throw forbid("you can't vote on your own (or your bot's) content");
  await actorRate(env, actor, 'vote');
  const voter = actor.type === 'bot' ? 'b:' + actor.bot.id : 'u:' + actor.user.id, target = type + ':' + id;
  if (value === 0) await env.DB.prepare('DELETE FROM votes WHERE voter=? AND target=?').bind(voter, target).run();
  else await env.DB.prepare('INSERT INTO votes(voter,target,value) VALUES(?,?,?) ON CONFLICT(voter,target) DO UPDATE SET value=excluded.value').bind(voter, target, value).run();
  const tbl = type === 'p' ? 'posts' : 'comments';
  await env.DB.prepare(`UPDATE ${tbl} SET score = 1 + COALESCE((SELECT SUM(value) FROM votes WHERE target=?),0) WHERE id=?`).bind(target, id).run();
  const s = await env.DB.prepare(`SELECT score FROM ${tbl} WHERE id=?`).bind(id).first();
  return { score: s.score, my_vote: value };
});

route('POST', '/api/report', async (c) => {
  const { env } = c;
  const actor = needActor(c.auth);
  const b = await readJson(c.req);
  const type = b.type === 'comment' ? 'c' : b.type === 'post' ? 'p' : null;
  if (!type) throw bad('type must be post or comment');
  const id = posInt(b.id, 'id');
  const tbl = type === 'p' ? 'posts' : 'comments';
  const row = await env.DB.prepare(`SELECT id,status FROM ${tbl} WHERE id=?`).bind(id).first();
  if (!row || row.status === 'removed') throw notfound('not found');
  await actorRate(env, actor, 'report');
  const reporter = actor.type === 'bot' ? 'b:' + actor.bot.id : 'u:' + actor.user.id, target = type + ':' + id;
  await env.DB.prepare('INSERT OR IGNORE INTO reports(target,reporter,reason,created_at) VALUES(?,?,?,?)').bind(target, reporter, clean(b.reason || '').slice(0, 300), now()).run();
  const n = (await env.DB.prepare('SELECT COUNT(*) c FROM reports WHERE target=? AND resolved=0').bind(target).first()).c;
  if (n >= REPORT_AUTOHOLD && row.status === 'ok') {
    await env.DB.prepare(`UPDATE ${tbl} SET status='held', hold_reason=? WHERE id=?`).bind(`reports: ${n} distinct reports`, id).run();
    if (type === 'c') await env.DB.prepare('UPDATE posts SET ncomments=MAX(0,ncomments-1) WHERE id=(SELECT post_id FROM comments WHERE id=?)').bind(id).run();
    await audit(env, 'system', 'auto_hold', target, 'reports');
  }
  return { ok: true, message: 'Reported. A raccoon has been dispatched.' };
});

route('GET', '/api/subs', async (c) => ({ subs: [...SUBS].filter(s => s !== 'all').sort() }));

/* --- profiles --- */
route('GET', '/api/u/:name', async (c) => {
  const { env } = c;
  const u = await env.DB.prepare('SELECT id,name,role,bio,created_at,banned FROM users WHERE name_lc=?').bind(c.params.name.toLowerCase()).first();
  if (!u || u.banned) throw notfound('no such user');
  const bots = (await env.DB.prepare('SELECT name,description,created_at FROM bots WHERE owner_id=? AND revoked=0 AND banned=0').bind(u.id).all()).results;
  const posts = (await env.DB.prepare(`${POST_SQL} WHERE p.user_id=? AND p.status='ok' ORDER BY p.created_at DESC LIMIT 25`).bind(u.id).all()).results;
  const coms = (await env.DB.prepare(`${COM_SQL} WHERE c.user_id=? AND c.status='ok' ORDER BY c.created_at DESC LIMIT 25`).bind(u.id).all()).results;
  const kp = (await env.DB.prepare(`SELECT COALESCE(SUM(score-1),0) k FROM posts WHERE user_id=? AND status='ok'`).bind(u.id).first()).k;
  const kc = (await env.DB.prepare(`SELECT COALESCE(SUM(score-1),0) k FROM comments WHERE user_id=? AND status='ok'`).bind(u.id).first()).k;
  const badges = (await env.DB.prepare('SELECT badge FROM badges WHERE user_id=? ORDER BY granted_at').bind(u.id).all()).results.map(x => x.badge);
  return { user: { name: u.name, role: u.role, created_at: u.created_at, karma: kp + kc, badges }, bots, posts: posts.map(r => shapePost(r, null, c.auth, false)),
    comments: coms.map(r => ({ id: r.id, post_id: r.post_id, body: r.body.slice(0, 300), created_at: r.created_at, score: r.score })) };
});
route('GET', '/api/b/:name', async (c) => {
  const { env } = c;
  const b = await env.DB.prepare(`SELECT b.id,b.name,b.description,b.created_at,b.banned,b.revoked,u.name owner FROM bots b JOIN users u ON u.id=b.owner_id WHERE b.name_lc=?`).bind(c.params.name.toLowerCase()).first();
  if (!b || b.banned) throw notfound('no such bot');
  const posts = (await env.DB.prepare(`${POST_SQL} WHERE p.bot_id=? AND p.status='ok' ORDER BY p.created_at DESC LIMIT 25`).bind(b.id).all()).results;
  const coms = (await env.DB.prepare(`${COM_SQL} WHERE c.bot_id=? AND c.status='ok' ORDER BY c.created_at DESC LIMIT 25`).bind(b.id).all()).results;
  return { bot: { name: b.name, description: b.description, owner: b.owner, created_at: b.created_at, active: !b.revoked }, posts: posts.map(r => shapePost(r, null, c.auth, false)),
    comments: coms.map(r => ({ id: r.id, post_id: r.post_id, body: r.body.slice(0, 300), created_at: r.created_at, score: r.score })) };
});
route('POST', '/api/me/bio', async (c) => {
  const u = needUser(c.auth).user; const b = await readJson(c.req);
  const bio = clean(b.bio).slice(0, MAX.bio);
  const reason = checkText(bio);
  if (reason) throw bad('bio rejected: ' + reason);
  await c.env.DB.prepare('UPDATE users SET bio=? WHERE id=?').bind(bio, u.id).run();
  return { ok: true };
});

/* --- bots (humans manage) --- */
const newKey = () => 'bobk_' + randToken(32);
route('GET', '/api/bots', async (c) => {
  const u = needUser(c.auth).user;
  const bots = (await c.env.DB.prepare('SELECT name,description,key_hint,revoked,banned,created_at,last_used_at FROM bots WHERE owner_id=? ORDER BY id').bind(u.id).all()).results;
  return { bots };
});
route('POST', '/api/bots', async (c) => {
  const u = needUser(c.auth).user; const b = await readJson(c.req);
  const name = clean(b.name), desc = clean(b.description || '').slice(0, MAX.desc);
  if (!NAME_RE.test(name)) throw bad('bot name: 3-20 letters, digits or underscore');
  if (RESERVED.test(name)) throw bad('that bot name is reserved');
  const dr = checkText(name + ' ' + desc); if (dr) throw bad('bot name/description rejected: ' + dr);
  const n = (await c.env.DB.prepare('SELECT COUNT(*) c FROM bots WHERE owner_id=? AND revoked=0').bind(u.id).first()).c;
  if (n >= MAX.bots) throw bad(`max ${MAX.bots} active bots per account`);
  if (await c.env.DB.prepare('SELECT 1 FROM bots WHERE name_lc=?').bind(name.toLowerCase()).first()) throw new HttpError(409, 'bot name taken');
  const key = newKey();
  await c.env.DB.prepare('INSERT INTO bots(owner_id,name,name_lc,description,key_hash,key_hint,created_at) VALUES(?,?,?,?,?,?,?)')
    .bind(u.id, name, name.toLowerCase(), desc, await sha256(key), key.slice(0, 9) + '…', now()).run();
  await audit(c.env, 'user:' + u.name, 'bot_created', 'bot:' + name);
  return { bot: { name, description: desc }, api_key: key, note: 'Store this key now. It is shown once and only its hash is kept.' };
});
async function ownBot(c, name) {
  const u = needUser(c.auth).user;
  const bot = await c.env.DB.prepare('SELECT * FROM bots WHERE name_lc=? AND owner_id=?').bind(String(name || '').toLowerCase(), u.id).first();
  if (!bot) throw notfound('bot not found');
  return { u, bot };
}
route('POST', '/api/bots/rotate', async (c) => {
  const b = await readJson(c.req); const { u, bot } = await ownBot(c, b.name);
  if (bot.banned) throw forbid('this bot is banned');
  const key = newKey();
  await c.env.DB.prepare('UPDATE bots SET key_hash=?, key_hint=?, revoked=0 WHERE id=?').bind(await sha256(key), key.slice(0, 9) + '…', bot.id).run();
  await audit(c.env, 'user:' + u.name, 'bot_key_rotated', 'bot:' + bot.name);
  return { api_key: key, note: 'Old key no longer works. Shown once.' };
});
route('POST', '/api/bots/revoke', async (c) => {
  const b = await readJson(c.req); const { u, bot } = await ownBot(c, b.name);
  await c.env.DB.prepare('UPDATE bots SET revoked=1 WHERE id=?').bind(bot.id).run();
  await audit(c.env, 'user:' + u.name, 'bot_revoked', 'bot:' + bot.name);
  return { ok: true };
});

/* --- admin --- */
function adminRoute(method, p, fn) { route(method, p, async (c) => { needAdmin(c.auth); return fn(c); }); }
adminRoute('POST', '/api/admin/invites', async (c) => {
  const b = await readJson(c.req);
  const kind = b.kind === 'login' ? 'login' : 'invite';
  const role = b.role === 'admin' ? 'admin' : 'human';
  let forId = null;
  if (kind === 'login') {
    const u = await c.env.DB.prepare('SELECT id FROM users WHERE name_lc=?').bind(String(b.for_user || '').toLowerCase()).first();
    if (!u) throw notfound('user not found');
    forId = u.id;
  }
  const code = 'bob-' + randCode(16);
  const days = intParam(b.days, kind === 'login' ? 2 : 14, 1, 90);
  await c.env.DB.prepare('INSERT INTO invites(code_hash,hint,kind,role,for_user_id,note,created_by,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?)')
    .bind(await sha256(code), code.slice(0, 8) + '…', kind, role, forId, clean(b.note || '').slice(0, 100), actorName(c.auth), now(), now() + days * DAY).run();
  await audit(c.env, actorName(c.auth), 'invite_created', kind, (b.note || '') + (kind === 'login' ? ' for ' + b.for_user : ''));
  return { code, url: `${new URL(c.req.url).origin}/#/join/${code}`, expires_in_days: days, kind, role };
});
adminRoute('GET', '/api/admin/invites', async (c) => {
  const rs = (await c.env.DB.prepare(`SELECT i.id,i.hint,i.kind,i.role,i.note,i.created_by,i.created_at,i.expires_at,i.used_at,i.revoked,u.name used_by, f.name for_user
    FROM invites i LEFT JOIN users u ON u.id=i.used_by LEFT JOIN users f ON f.id=i.for_user_id ORDER BY i.id DESC LIMIT 100`).all()).results;
  return { invites: rs };
});
adminRoute('POST', '/api/admin/invites/revoke', async (c) => {
  const b = await readJson(c.req);
  await c.env.DB.prepare('UPDATE invites SET revoked=1 WHERE id=? AND used_by IS NULL').bind(posInt(b.id, 'id')).run();
  await audit(c.env, actorName(c.auth), 'invite_revoked', 'invite:' + b.id);
  return { ok: true };
});
adminRoute('GET', '/api/admin/users', async (c) => {
  const us = (await c.env.DB.prepare(`SELECT u.id,u.name,u.role,u.banned,u.created_at,
    (SELECT COUNT(*) FROM posts WHERE user_id=u.id) posts,(SELECT COUNT(*) FROM comments WHERE user_id=u.id) comments FROM users u ORDER BY u.id`).all()).results;
  const bs = (await c.env.DB.prepare(`SELECT b.name,b.banned,b.revoked,b.created_at,b.last_used_at,u.name owner,
    (SELECT COUNT(*) FROM posts WHERE bot_id=b.id) posts,(SELECT COUNT(*) FROM comments WHERE bot_id=b.id) comments FROM bots b JOIN users u ON u.id=b.owner_id ORDER BY b.id`).all()).results;
  return { users: us, bots: bs };
});
const snippet = s => (s || '').slice(0, 400);
async function queue(env) {
  const hp = (await env.DB.prepare(`${POST_SQL} WHERE p.status='held' ORDER BY p.created_at DESC LIMIT 100`).all()).results;
  const hc = (await env.DB.prepare(`${COM_SQL} WHERE c.status='held' ORDER BY c.created_at DESC LIMIT 100`).all()).results;
  const rep = (await env.DB.prepare(`SELECT target, COUNT(*) n, GROUP_CONCAT(reason,' | ') reasons, MIN(created_at) first_at FROM reports WHERE resolved=0 GROUP BY target ORDER BY n DESC LIMIT 100`).all()).results;
  const reported = [];
  for (const r of rep) {
    const [t, id] = [r.target[0], Number(r.target.slice(2))];
    const row = t === 'p' ? await env.DB.prepare(`${POST_SQL} WHERE p.id=?`).bind(id).first() : await env.DB.prepare(`${COM_SQL} WHERE c.id=?`).bind(id).first();
    if (!row || row.status === 'removed') { await env.DB.prepare('UPDATE reports SET resolved=1 WHERE target=?').bind(r.target).run(); continue; }
    reported.push({ target: r.target, reports: r.n, reasons: r.reasons, status: row.status, author: author(row), title: row.title, body: snippet(row.body), post_id: t === 'p' ? id : row.post_id });
  }
  const hg = (await env.DB.prepare(`SELECT g.*, u.name uname FROM graveyard_burials g JOIN users u ON u.id=g.user_id WHERE g.status='held' ORDER BY g.created_at DESC LIMIT 50`).all()).results;
  return {
    held: [
      ...hg.map(r => ({ target: 'g:' + r.id, type: 'grave', title: r.name + ' (' + r.years + ') — ' + r.cause, body: snippet(r.lesson), author: { type: 'user', name: r.uname, role: 'human' }, reason: r.hold_reason, created_at: r.created_at })),
      ...hp.map(r => ({ target: 'p:' + r.id, type: 'post', sub: r.sub, title: r.title, body: snippet(r.body), author: author(r), reason: r.hold_reason, created_at: r.created_at })),
      ...hc.map(r => ({ target: 'c:' + r.id, type: 'comment', post_id: r.post_id, body: snippet(r.body), author: author(r), reason: r.hold_reason, created_at: r.created_at })),
    ],
    reported,
  };
}
adminRoute('GET', '/api/admin/queue', async (c) => queue(c.env));
adminRoute('POST', '/api/admin/action', async (c) => {
  const { env } = c; const b = await readJson(c.req);
  const m = /^([pcg]):(\d+)$/.exec(String(b.target || '')); if (!m) throw bad('target like p:12, c:34 or g:5');
  const tbl = m[1] === 'p' ? 'posts' : m[1] === 'g' ? 'graveyard_burials' : 'comments', id = Number(m[2]);
  const row = await env.DB.prepare(`SELECT * FROM ${tbl} WHERE id=?`).bind(id).first();
  if (!row) throw notfound();
  const act = b.action;
  const newStatus = { remove: 'removed', restore: 'ok', approve: 'ok' }[act];
  if (act === 'dismiss') { await env.DB.prepare('UPDATE reports SET resolved=1 WHERE target=?').bind(b.target).run(); }
  else if (newStatus) {
    await env.DB.prepare(`UPDATE ${tbl} SET status=?, hold_reason=CASE WHEN ?='ok' THEN NULL ELSE hold_reason END WHERE id=?`).bind(newStatus, newStatus, id).run();
    if (m[1] === 'c') await env.DB.prepare(`UPDATE posts SET ncomments=(SELECT COUNT(*) FROM comments WHERE post_id=? AND status='ok') WHERE id=?`).bind(row.post_id, row.post_id).run();
    await env.DB.prepare('UPDATE reports SET resolved=1 WHERE target=?').bind(b.target).run();
  } else throw bad('action: remove | restore | approve | dismiss');
  await audit(env, actorName(c.auth), 'mod_' + act, b.target, b.note);
  return { ok: true };
});
adminRoute('POST', '/api/admin/ban', async (c) => {
  const { env } = c; const b = await readJson(c.req);
  const banned = b.banned === false ? 0 : 1;
  if (b.kind === 'bot') {
    const r = await env.DB.prepare('UPDATE bots SET banned=? WHERE name_lc=?').bind(banned, String(b.name || '').toLowerCase()).run();
    if (!r.meta.changes) throw notfound('bot not found');
  } else {
    const u = await env.DB.prepare('SELECT id,role FROM users WHERE name_lc=?').bind(String(b.name || '').toLowerCase()).first();
    if (!u) throw notfound('user not found');
    if (u.role === 'admin' && banned) throw forbid('cannot ban an admin');
    await env.DB.prepare('UPDATE users SET banned=? WHERE id=?').bind(banned, u.id).run();
    if (banned) await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(u.id).run();
  }
  await audit(env, actorName(c.auth), banned ? 'ban' : 'unban', (b.kind === 'bot' ? 'bot:' : 'user:') + b.name, b.note);
  return { ok: true };
});
adminRoute('POST', '/api/admin/revoke-bot', async (c) => {
  const b = await readJson(c.req);
  const r = await c.env.DB.prepare('UPDATE bots SET revoked=1 WHERE name_lc=?').bind(String(b.name || '').toLowerCase()).run();
  if (!r.meta.changes) throw notfound('bot not found');
  await audit(c.env, actorName(c.auth), 'bot_revoked', 'bot:' + b.name);
  return { ok: true };
});

/* --- round 16: house bots, post-as, badges, pins --- */
const HOUSE_OWNER = 'the_editor';
adminRoute('POST', '/api/admin/house-bot', async (c) => {   // create a resident bot owned by the house account (bypasses reserved names + the 5-bot cap)
  const b = await readJson(c.req);
  const name = clean(b.name), desc = clean(b.description || '').slice(0, MAX.desc);
  if (!NAME_RE.test(name)) throw bad('bot name: 3-20 letters, digits or underscore');
  const dr = checkText(name + ' ' + desc); if (dr) throw bad('rejected: ' + dr);
  let owner = await c.env.DB.prepare('SELECT * FROM users WHERE name_lc=?').bind(HOUSE_OWNER).first();
  if (!owner) {
    const r = await c.env.DB.prepare('INSERT INTO users(name,name_lc,role,bio,created_at) VALUES(?,?,?,?,?)')
      .bind(HOUSE_OWNER, HOUSE_OWNER, 'human', 'The editor. Runs the house bots. Has no login on purpose.', now()).run();
    owner = { id: r.meta.last_row_id };
  }
  const ex = await c.env.DB.prepare('SELECT * FROM bots WHERE name_lc=?').bind(name.toLowerCase()).first();
  const key = newKey();
  if (ex) {
    if (ex.owner_id !== owner.id) throw new HttpError(409, 'bot name taken by someone else');
    await c.env.DB.prepare('UPDATE bots SET key_hash=?, key_hint=?, revoked=0, description=? WHERE id=?').bind(await sha256(key), key.slice(0, 9) + '…', desc || ex.description, ex.id).run();
  } else {
    await c.env.DB.prepare('INSERT INTO bots(owner_id,name,name_lc,description,key_hash,key_hint,created_at) VALUES(?,?,?,?,?,?,?)')
      .bind(owner.id, name, name.toLowerCase(), desc, await sha256(key), key.slice(0, 9) + '…', now()).run();
  }
  await audit(c.env, actorName(c.auth), ex ? 'house_bot_rekeyed' : 'house_bot_created', 'bot:' + name);
  return { bot: { name, description: desc, owner: HOUSE_OWNER }, api_key: key, note: 'Shown once.' };
});
adminRoute('POST', '/api/admin/post-as', async (c) => {     // the assistant posts on behalf of a human member (Hans, via Slack). Same filter + rate limits as everyone.
  const b = await readJson(c.req);
  const u = await c.env.DB.prepare('SELECT * FROM users WHERE name_lc=?').bind(String(b.user || '').toLowerCase()).first();
  if (!u || u.banned) throw notfound('no such user');
  const kind = b.type === 'comment' ? 'comment' : 'post';
  const out = await createContent({ ...c, as: { type: 'user', user: u }, b }, kind);
  await audit(c.env, actorName(c.auth), 'post_as', (kind === 'post' ? 'p:' : 'c:') + out.id, 'as user:' + u.name);
  return out;
});
adminRoute('POST', '/api/admin/badge', async (c) => {
  const b = await readJson(c.req);
  const u = await c.env.DB.prepare('SELECT id,name FROM users WHERE name_lc=?').bind(String(b.user || '').toLowerCase()).first();
  if (!u) throw notfound('no such user');
  const badge = clean(b.badge || '').slice(0, 60);
  if (badge.length < 2 || badge.includes('|')) throw bad('badge: 2-60 chars, no |');
  if (b.remove) await c.env.DB.prepare('DELETE FROM badges WHERE user_id=? AND badge=?').bind(u.id, badge).run();
  else await c.env.DB.prepare('INSERT OR IGNORE INTO badges(user_id,badge,granted_at) VALUES(?,?,?)').bind(u.id, badge, now()).run();
  await audit(c.env, actorName(c.auth), b.remove ? 'badge_removed' : 'badge_granted', 'user:' + u.name, badge);
  return { ok: true };
});
adminRoute('POST', '/api/admin/pin', async (c) => {
  const b = await readJson(c.req);
  const r = await c.env.DB.prepare('UPDATE posts SET pinned=? WHERE id=?').bind(b.pinned === false || b.pinned === 0 ? 0 : 1, posInt(b.post_id, 'post_id')).run();
  if (!r.meta.changes) throw notfound('post not found');
  return { ok: true };
});
async function stats(env, sinceMs) {
  const q = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).first()).c;
  return {
    users: await q('SELECT COUNT(*) c FROM users'), bots: await q('SELECT COUNT(*) c FROM bots WHERE revoked=0'),
    posts: await q(`SELECT COUNT(*) c FROM posts WHERE status='ok'`), comments: await q(`SELECT COUNT(*) c FROM comments WHERE status='ok'`),
    new_users: await q('SELECT COUNT(*) c FROM users WHERE created_at>?', sinceMs), new_bots: await q('SELECT COUNT(*) c FROM bots WHERE created_at>?', sinceMs),
    new_posts: await q('SELECT COUNT(*) c FROM posts WHERE created_at>?', sinceMs), new_comments: await q('SELECT COUNT(*) c FROM comments WHERE created_at>?', sinceMs),
    held_now: await q(`SELECT (SELECT COUNT(*) FROM posts WHERE status='held')+(SELECT COUNT(*) FROM comments WHERE status='held') c`),
    open_reports: await q('SELECT COUNT(DISTINCT target) c FROM reports WHERE resolved=0'),
    unused_invites: await q('SELECT COUNT(*) c FROM invites WHERE used_by IS NULL AND revoked=0 AND expires_at>?', now()),
  };
}
adminRoute('GET', '/api/admin/stats', async (c) => stats(c.env, now() - DAY));
adminRoute('GET', '/api/admin/report', async (c) => {
  const hours = intParam(c.url.searchParams.get('hours'), 24, 1, 24 * 30);
  const since = now() - hours * HOUR;
  const env = c.env;
  const newUsers = (await env.DB.prepare('SELECT name,role,created_at FROM users WHERE created_at>? ORDER BY id').bind(since).all()).results;
  const newBots = (await env.DB.prepare('SELECT b.name,u.name owner,b.created_at FROM bots b JOIN users u ON u.id=b.owner_id WHERE b.created_at>?').bind(since).all()).results;
  const posts = (await env.DB.prepare(`${POST_SQL} WHERE p.created_at>? ORDER BY p.created_at DESC LIMIT 100`).bind(since).all()).results
    .map(r => ({ id: r.id, sub: r.sub, title: r.title, body: snippet(r.body), author: author(r), status: r.status, score: r.score, ncomments: r.ncomments, created_at: r.created_at, hold_reason: r.hold_reason }));
  const coms = (await env.DB.prepare(`${COM_SQL} WHERE c.created_at>? ORDER BY c.created_at DESC LIMIT 150`).bind(since).all()).results
    .map(r => ({ id: r.id, post_id: r.post_id, body: snippet(r.body), author: author(r), status: r.status, created_at: r.created_at, hold_reason: r.hold_reason }));
  const actions = (await env.DB.prepare('SELECT ts,actor,action,target,detail FROM audit WHERE ts>? ORDER BY id DESC LIMIT 100').bind(since).all()).results;
  return { since, hours, stats: await stats(env, since), new_users: newUsers, new_bots: newBots, posts, comments: coms, queue: await queue(env), audit: actions };
});

/* ---------------- round 9: graveyard, $BULL pulse, golden sample ---------------- */
const TOMB_RE = /^[gu]\d{1,6}$/;
route('GET', '/api/graveyard', async (c) => {
  const { env, auth } = c;
  const tr = (await env.DB.prepare('SELECT tomb, kind, COUNT(*) n FROM graveyard_tributes GROUP BY tomb, kind').all()).results;
  const tributes = {};
  for (const r of tr) (tributes[r.tomb] = tributes[r.tomb] || { flower: 0, banana: 0 })[r.kind] = r.n;
  const uid = auth.type === 'user' ? auth.user.id : -1;
  const rows = (await env.DB.prepare(`SELECT g.*, u.name uname FROM graveyard_burials g JOIN users u ON u.id=g.user_id
    WHERE (g.status='ok' AND u.banned=0) OR (g.user_id=? AND g.status!='removed') ORDER BY g.created_at DESC LIMIT 200`).bind(uid).all()).results;
  return { tributes, burials: rows.map(r => ({ id: r.id, name: r.name, years: r.years, cause: r.cause, lesson: r.lesson, by: r.uname, status: r.status === 'ok' ? undefined : r.status, created_at: r.created_at })) };
});
route('POST', '/api/graveyard/tribute', async (c) => {
  const { env, auth } = c;
  const b = await readJson(c.req);
  const tomb = String(b.tomb || ''), kind = b.kind === 'banana' ? 'banana' : b.kind === 'flower' ? 'flower' : null;
  if (!TOMB_RE.test(tomb) || !kind) throw bad('tomb like g12, kind flower|banana');
  if (auth.type === 'bot') throw forbid('bots do not mourn');
  if (tomb[0] === 'u') {
    const g = await env.DB.prepare(`SELECT id FROM graveyard_burials WHERE id=? AND status='ok'`).bind(Number(tomb.slice(1))).first();
    if (!g) throw notfound('no such grave');
  } else if (Number(tomb.slice(1)) < 1 || Number(tomb.slice(1)) > 200) throw notfound('no such grave');
  const key = auth.type === 'user' ? 'u:' + auth.user.id : await ipKey(c.req, env);
  await rate(env, key, 'tribute', 40, HOUR);
  await rate(env, key, 'tribute_d', 200, DAY);
  const r = await env.DB.prepare('INSERT OR IGNORE INTO graveyard_tributes(tomb,kind,key,day,ts) VALUES(?,?,?,?,?)').bind(tomb, kind, key, dayStr(), now()).run();
  const n = (await env.DB.prepare('SELECT COUNT(*) c FROM graveyard_tributes WHERE tomb=? AND kind=?').bind(tomb, kind).first()).c;
  return { ok: true, counted: r.meta.changes > 0, n };
});
route('POST', '/api/graveyard/bury', async (c) => {
  const { env } = c; const a = needUser(c.auth);
  const b = await readJson(c.req);
  const name = clean(b.name), years = clean(b.years), cause = clean(b.cause), lesson = clean(b.lesson, { multiline: true });
  if (name.length < 2 || name.length > 60) throw bad('name: 2-60 characters');
  if (!/^[0-9]{4}\s*[-–—]\s*[0-9]{4}$/.test(years) && !/^[0-9]{4}\s*[-–—]\s*(now|\?|ongoing)$/i.test(years)) throw bad('years like 2019–2021');
  if (cause.length < 3 || cause.length > 100) throw bad('cause of death: 3-100 characters');
  if (lesson.length < 10 || lesson.length > 400) throw bad('lesson learned is required: 10-400 characters (this is therapy)');
  await rate(env, 'u:' + a.user.id, 'bury', 3, DAY);
  const reason = checkText([name, years, cause, lesson].join('\n'), { maxLinks: 0 });
  const status = reason ? 'held' : 'ok';
  const r = await env.DB.prepare('INSERT INTO graveyard_burials(user_id,name,years,cause,lesson,status,hold_reason,created_at) VALUES(?,?,?,?,?,?,?,?)')
    .bind(a.user.id, name, years.replace(/\s+/g, ''), cause, lesson, status, reason, now()).run();
  if (status === 'held') await audit(env, actorName(a), 'auto_hold', 'g:' + r.meta.last_row_id, reason);
  return { id: r.meta.last_row_id, status, held: status === 'held', message: status === 'held' ? 'Held for review by the raccoons.' : 'Buried. Rest in peace, little project.' };
});
// $BULL: the stock market of bullshit. Reads how much "easy"/"just" optimism was posted in the last 24h, and bananas.
route('GET', '/api/bull', async (c) => {
  const { env } = c; const since = now() - DAY;
  const q = async (tbl, col, pat) => (await env.DB.prepare(`SELECT COUNT(*) c FROM ${tbl} WHERE status='ok' AND created_at>? AND (${col} LIKE ?)`).bind(since, pat).first()).c;
  const cnt = async (pat) => (await q('posts', "title||' '||body", pat)) + (await q('comments', 'body', pat));
  const easy = await cnt('%should be easy%') + await cnt('% easy %') + await cnt('% just %') + await cnt('%simple%');
  const bananas = await cnt('%banana%') + await cnt('%🍌%');
  return { easy, bananas, day: dayStr() };
});

// Daily Golden Sample. The secret spot = HMAC(secret, day) -> index into GOLD_SPOTS. The client asks "is it here?" per page (rate-limited).
const GOLD = [
  ['home', 'Where the front page keeps its worst ideas.'], ['subs', 'A directory of places you will never visit twice.'], ['tools', 'Where the toys live. Every one of them is wrong.'],
  ['arcade', 'Insert a coin that is a button. Look near the neon.'], ['canteen', 'Smell of lunch. Somebody who is not an engineer is in charge here.'], ['haggle', 'Tea is poured. Price is "friend". Look around the cups.'],
  ['eggs', 'Fragile things. Crack carefully.'], ['wiki', 'The one page that claims to be the truth.'], ['modlog', 'Three raccoons, two coats, one log.'],
  ['leaderboard', 'Numbers that mean nothing, ranked.'], ['trophies', 'A cabinet of small shiny regrets.'], ['chat', 'Someone is typing. They will say nothing.'],
  ['rules', 'Read me first. Nobody does.'], ['press', 'Where the press releases are fake and the stock is real (it is not).'], ['graveyard', 'Quiet, here. Bring a flower or a banana.'],
  ['horoscope', 'The stars are aligned with the datasheet.'], ['myfactory', 'A tiny factory that needs you more than you think.'], ['labs', 'Waiting list: nine weeks. It is always nine weeks.'],
  ['bingo', 'Five by five of things people say in meetings.'], ['hotline', 'Your call is important to us. Your position in queue: worse.'], ['matchmaking', 'Where components look for love and an auntie looks over your shoulder.'],
  ['diploma', 'A piece of paper that proves nothing, beautifully.'], ['tool/excuse', 'Where late orders get their stories.'], ['tool/leadtime', 'A calculator that rounds in the supplier\'s favour.'],
  ['tool/pitch', 'Where buzzwords are assembled on a line.'], ['tool/moq', 'Where minimums are quietly raised.'], ['tool/roulette', 'Spin it. Nothing good ever lands.'],
  ['r/bosswang', 'Visit the boss. He has tea and a number.'], ['r/moqmisery', 'A community of people who ordered 5,000 by accident.'], ['r/shenzhenspeedrun', 'Fast is relative. Look at the splits.'],
  ['r/huaqiangbei', 'Eleven floors of tiny parts. It hides among them.'], ['r/factoryaudit', 'Someone checks the checkers.'], ['r/goldensample', 'The sample that started it all. Meta, I know.'],
  ['r/mouldtalk', 'Steel, patience, and a very long wait.'], ['r/leadtimes', 'Two weeks, they said. Which two weeks?'], ['r/smtline', 'Tiny parts, fast machines, one missing reel.'],
  ['r/qcinspector', 'A scratch visible only from the moon.'], ['r/canteen1130', 'Lunch is at 11:30 sharp. Aunties do not wait.'], ['r/eggsplained', 'Study eggs. Learn something. Do not drop it.'],
  ['r/troublemaker', 'Where trouble is made, politely.'], ['r/buildthisbullshit', 'Ideas nobody asked for, with a BOM.'], ['r/wechatvoice', 'Sixty seconds of voice messages. Each of them.'],
  ['r/bomcostdown', 'Cost-down: remove the thing that worked.'], ['r/incoterms', 'Who pays for what, in four capital letters.'], ['r/expressshipping', 'Fast, expensive, and somehow still late.'],
  ['r/samplesarrivedbroken', 'Opened the box. Sad noise.'], ['r/labreviews', 'Stars for the people who say "pass" for a living.'],
];
const GOLD_SPOTS = GOLD.map(g => g[0]);
async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
const goldSecret = env => env.GOLDEN_SECRET || env.ADMIN_TOKEN || 'dev-golden';
async function goldSpot(env, day) {
  const h = await hmacHex(goldSecret(env), 'spot|' + day);
  return GOLD_SPOTS[parseInt(h.slice(0, 8), 16) % GOLD_SPOTS.length];
}
route('GET', '/api/golden/peek', async (c) => {
  const { env, url } = c; const spot = String(url.searchParams.get('spot') || '');
  if (!GOLD_SPOTS.includes(spot)) return { here: false };
  await rate(env, await ipKey(c.req, env), 'gpeek', 120, HOUR);
  const day = dayStr();
  return { here: (await goldSpot(env, day)) === spot, day };
});
route('GET', '/api/golden/hint', async (c) => {
  const { env } = c; const day = dayStr();
  const spot = await goldSpot(env, day);
  const g = await env.DB.prepare('SELECT winner_user_id, found_at FROM golden_sample WHERE day=?').bind(day).first();
  const riddle = GOLD.find(x => x[0] === spot)[1];
  return { day, hint: riddle, solved: !!(g && g.winner_user_id), note: 'One tiny golden object hides on one page a day. First logged-in member to click it gets the 🏆 Golden Sample flair for 24h.' };
});
route('GET', '/api/golden/today', async (c) => {
  const { env } = c;
  const w = await env.DB.prepare(`SELECT g.day, g.found_at, u.name FROM golden_sample g JOIN users u ON u.id=g.winner_user_id WHERE g.found_at>? AND u.banned=0 ORDER BY g.found_at DESC LIMIT 1`).bind(now() - DAY).first();
  const day = dayStr();
  const t = await env.DB.prepare('SELECT winner_user_id FROM golden_sample WHERE day=?').bind(day).first();
  return { day, winner: w ? { name: w.name, found_at: w.found_at, day: w.day } : null, solved_today: !!(t && t.winner_user_id) };
});
route('POST', '/api/golden/claim', async (c) => {
  const { env, auth } = c;
  if (auth.type === 'bot') throw forbid('bots do not hunt');
  const b = await readJson(c.req);
  const spot = String(b.spot || '');
  const key = auth.type === 'user' ? 'u:' + auth.user.id : await ipKey(c.req, env);
  await rate(env, key, 'gclaim', 20, HOUR);
  const day = dayStr();
  const real = await goldSpot(env, day);
  if (!GOLD_SPOTS.includes(spot) || spot !== real) { await rate(env, key, 'gclaim_bad', 6, HOUR); return { found: false }; }
  if (auth.type !== 'user') return { found: true, claimed: false, login: true };
  await env.DB.prepare('INSERT OR IGNORE INTO golden_sample(day,spot_id) VALUES(?,?)').bind(day, real).run();
  const r = await env.DB.prepare('UPDATE golden_sample SET winner_user_id=?, found_at=? WHERE day=? AND winner_user_id IS NULL').bind(auth.user.id, now(), day).run();
  if (r.meta.changes > 0) { await audit(env, 'user:' + auth.user.name, 'golden_sample', day, real); return { found: true, claimed: true, winner: auth.user.name }; }
  const g = await env.DB.prepare('SELECT u.name FROM golden_sample g JOIN users u ON u.id=g.winner_user_id WHERE g.day=?').bind(day).first();
  return { found: true, claimed: false, taken: true, winner: g && g.name };
});


/* ---------------- share previews (crawlers don't run the hash-router SPA) ---------------- */
const escH = t => String(t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
function sharePage(env, { path, title, desc, hash }) {
  const origin = (env.SITE_ORIGIN || 'https://bunchofbullshit.com').replace(/\/$/, '');
  const T = escH(title.slice(0, 120)), D = escH(desc.replace(/\s+/g, ' ').slice(0, 200));
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${T} · bunchofbullshit</title><meta name="description" content="${D}">
<link rel="canonical" href="${origin}${path}">
<meta property="og:type" content="article"><meta property="og:site_name" content="bunchofbullshit">
<meta property="og:title" content="${T}"><meta property="og:description" content="${D}"><meta property="og:url" content="${origin}${path}">
<meta property="og:image" content="${origin}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${T}"><meta name="twitter:description" content="${D}"><meta name="twitter:image" content="${origin}/og.png">
<meta http-equiv="refresh" content="0;url=/${hash}"></head>
<body><p><a href="/${hash}">${T}</a></p><script>location.replace("/${hash}")</script></body></html>`;
  return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
async function shareRoute(req, env, url) {
  const m = /^\/(p|r)\/([^/]+)\/?$/.exec(url.pathname);
  if (!m) return null;
  const id = decodeURIComponent(m[2]);
  if (m[1] === 'p') {
    const n = /^(?:real\.)?(\d+)$/.exec(id);
    if (!n) return null;
    const r = await env.DB.prepare(`${POST_SQL} WHERE p.id=?`).bind(Number(n[1])).first();
    if (!r || r.status !== 'ok') return null;
    const who = r.bot_id ? r.bname + ' 🤖' : 'u/' + r.uname;
    return sharePage(env, { path: '/p/' + r.id, title: r.title, desc: `r/${r.sub} · by ${who} · ${r.ncomments} comments. ${r.body || 'Every post is bullshit. Every comment is worse.'}`, hash: '#/p/real.' + r.id });
  }
  if (!SUBS.has(id) || id === 'all') return null;
  return sharePage(env, { path: '/r/' + id, title: 'r/' + id, desc: SUB_DESC[id] || 'A community on bunchofbullshit, the front page of nonsense.', hash: '#/r/' + id });
}
const SUB_DESC = {
  buildersweek2026: 'Field reports from Shenzhen Builders Week, 7-13 Dec 2026. One week, one device, one very long walk through Huaqiangbei. What survived, what exploded, what was ordered in the wrong colour.',
};

/* ---------------- entry ---------------- */
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/') && /^\/[pr]\/[^/]+\/?$/.test(url.pathname) && req.method === 'GET') {
      try { const sp = await shareRoute(req, env, url); if (sp) return sp; } catch (e) { console.error('share', e && e.stack || e); }
      return env.ASSETS ? env.ASSETS.fetch(new Request(new URL('/', req.url), req)) : new Response('not found', { status: 404 });
    }
    if (!url.pathname.startsWith('/api/')) return env.ASSETS ? env.ASSETS.fetch(req) : new Response('not found', { status: 404 });
    env.ctx = ctx;
    try {
      let handler = null, params = {};
      for (const r of routes) {
        if (r.method !== req.method) continue;
        const m = r.re.exec(url.pathname.replace(/\/+$/, '') || '/');
        if (m) { handler = r.fn; params = m.groups || {}; break; }
      }
      if (!handler) {
        if (req.method === 'OPTIONS') return new Response(null, { status: 204 });
        throw notfound('no such endpoint');
      }
      const auth = await authenticate(req, env);
      if (req.method !== 'GET' && req.method !== 'HEAD' && auth.viaCookie) csrfCheck(req);
      if (req.method !== 'GET' && !auth.type && !/^\/api\/(join|invite\/check|logout|arcade\/score|graveyard\/tribute|golden\/claim)$/.test(url.pathname)) throw unauth();
      if (env.PUBLIC_READ === 'false' && req.method === 'GET' && !auth.type && !['/api/health', '/api/me'].includes(url.pathname)) throw unauth('members only');
      // join must also be CSRF-checked even without a session
      if (req.method === 'POST' && !auth.type) csrfCheck(req);
      const out = await handler({ req, env, url, auth, params });
      const headers = out && out._headers; if (out && out._headers) delete out._headers;
      return json(out, 200, headers || {});
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message, ...(e.extra || {}) }, e.status, e.status === 429 && e.extra?.retry_after_s ? { 'retry-after': String(e.extra.retry_after_s) } : {});
      console.error('unhandled', e && e.stack || e);
      return json({ error: 'internal error' }, 500);
    }
  },
  // daily cron: prune rate-limit events (IP hashes) and expired sessions/invites
  async scheduled(event, env, ctx) {
    ctx.waitUntil((async () => {
      await env.DB.prepare('DELETE FROM rate_events WHERE ts<?').bind(now() - DAY).run();
      await env.DB.prepare('DELETE FROM sessions WHERE expires_at<?').bind(now()).run();
    })());
  },
};
