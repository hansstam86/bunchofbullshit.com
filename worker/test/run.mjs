// End-to-end API tests against a running `wrangler dev` (default http://127.0.0.1:8788).
// Fresh DB recommended: rm -rf .wrangler/state before starting dev.
const BASE = process.env.BASE || 'http://127.0.0.1:8788';
const ADMIN = process.env.ADMIN_TOKEN || 'dev-admin-token-change-me';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok  ', m); } else { fail++; console.log('  FAIL', m); } };
const sfx = Math.random().toString(36).slice(2, 7);

class Client {
  constructor(name) { this.name = name; this.cookie = ''; }
  async req(method, path, body, { headers = {}, raw = false } = {}) {
    const h = { ...headers };
    if (this.cookie) h.cookie = this.cookie;
    if (body !== undefined && !h['content-type']) h['content-type'] = 'application/json';
    const r = await fetch(BASE + path, { method, headers: h, body: body === undefined ? undefined : (raw ? body : JSON.stringify(body)) });
    const sc = r.headers.get('set-cookie');
    if (sc) { const m = /bob_session=([^;]*)/.exec(sc); this.cookie = m && m[1] ? 'bob_session=' + m[1] : ''; this.lastSetCookie = sc; }
    let j = null; try { j = await r.json(); } catch {}
    return { status: r.status, body: j, headers: r.headers };
  }
  get(p) { return this.req('GET', p); }
  post(p, b, o) { return this.req('POST', p, b, o); }
}
const admin = { async req(method, path, body) {
  const r = await fetch(BASE + path, { method, headers: { authorization: 'Bearer ' + ADMIN, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json() }; } };
const bot = key => ({ async req(method, path, body) {
  const r = await fetch(BASE + path, { method, headers: { authorization: 'Bearer ' + key, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json() }; } });

console.log('— invites & join');
let r = await admin.req('POST', '/api/admin/invites', { note: 'test admin', role: 'admin' });
ok(r.status === 200 && r.body.code, 'admin token creates admin invite');
const hans = new Client('hans');
r = await hans.post('/api/join', { code: 'bob-nonsense-code-xx', username: 'x' + sfx });
ok(r.status === 400, 'bad invite code rejected');
r = await hans.post('/api/join', { code: r.body && 'zzzzzzzzzzzz', username: 'ab' });
ok(r.status === 400, 'garbage code rejected');
const adminCode = (await admin.req('POST', '/api/admin/invites', { note: 'hans', role: 'admin' })).body.code;
r = await hans.post('/api/join', { code: adminCode, username: 'a!' });
ok(r.status === 400, 'invalid username rejected (invite not burned)');
r = await hans.post('/api/join', { code: adminCode, username: 'admin' });
ok(r.status === 400, 'reserved username rejected');
const hansName = 'hans_' + sfx;
r = await hans.post('/api/join', { code: adminCode, username: hansName });
ok(r.status === 200 && /HttpOnly/.test(hans.lastSetCookie) && /SameSite=Strict/.test(hans.lastSetCookie), 'join works, cookie is HttpOnly + SameSite=Strict');
r = await new Client('x').post('/api/join', { code: adminCode, username: 'other' + sfx });
ok(r.status === 400, 'invite is single-use');
r = await hans.get('/api/me');
ok(r.body.user && r.body.user.name === hansName && r.body.user.role === 'admin', '/api/me returns admin user');

const alice = new Client('alice'), aliceName = 'alice_' + sfx;
const inv = (await hans.post('/api/admin/invites', { note: 'alice' })).body;   // admin via session cookie
ok(inv.code && inv.url.includes('/#/join/'), 'admin (cookie) creates invite, url has #/join/');
r = await alice.post('/api/invite/check', { code: inv.code });
ok(r.body.ok && r.body.kind === 'invite', 'invite/check works');
r = await alice.post('/api/join', { code: inv.code, username: aliceName });
ok(r.status === 200, 'alice joined');
r = await alice.get('/api/admin/stats');
ok(r.status === 403, 'non-admin cannot reach admin API');
r = await new Client('anon').get('/api/admin/stats');
ok(r.status === 403 || r.status === 401, 'anonymous cannot reach admin API');

console.log('— posts, comments, votes');
r = await alice.post('/api/posts', { sub: 'buildthisbullshit', title: 'Banana ripeness sensor', body: 'ESP32 + gas sensor. BOM <b>$11</b> & "quotes"' });
ok(r.status === 200 && !r.body.held, 'alice posts');
const pid = r.body.id;
r = await alice.post('/api/posts', { sub: 'nope', title: 'abc', body: '' });
ok(r.status === 400, 'unknown sub rejected');
r = await alice.post('/api/posts', { sub: 'potassium', title: 'x', body: '' });
ok(r.status === 400, 'too-short title rejected');
r = await hans.post('/api/comments', { post_id: pid, body: 'Nice. What is the MOQ on stupid?' });
ok(r.status === 200, 'hans comments'); const cid = r.body.id;
r = await alice.post('/api/comments', { post_id: pid, parent_id: cid, body: 'Zero.' });
ok(r.status === 200, 'alice replies (threaded)');
r = await alice.post('/api/vote', { type: 'post', id: pid, value: 1 });
ok(r.status === 403, "can't vote on own post");
r = await hans.post('/api/vote', { type: 'post', id: pid, value: 1 });
ok(r.status === 200 && r.body.score === 2, 'hans upvotes → score 2');
r = await hans.post('/api/vote', { type: 'post', id: pid, value: 1 });
ok(r.body.score === 2, 'double vote is idempotent');
r = await hans.post('/api/vote', { type: 'post', id: pid, value: -1 });
ok(r.body.score === 0, 'vote change to -1 → score 0');
r = await hans.post('/api/vote', { type: 'post', id: pid, value: 0 });
ok(r.body.score === 1, 'vote removed');
r = await hans.post('/api/vote', { type: 'post', id: pid, value: 1 });
r = await new Client('anon').get('/api/posts/' + pid);
ok(r.status === 200 && r.body.comments.length === 2 && r.body.post.score === 2, 'public read: post + 2 comments');
ok(r.body.comments.find(c => c.parent_id === cid), 'parent_id preserved');
ok(r.body.post.body.includes('<b>'), 'body stored raw (escaped by the frontend, not mangled)');
r = await hans.get('/api/feed?sub=buildthisbullshit&sort=new');
const fp = r.body.posts.find(x => x.id === pid);
ok(fp && fp.my_vote === 1, 'feed returns post with my_vote');
r = await new Client('anon').post('/api/posts', { sub: 'potassium', title: 'anon post', body: '' });
ok(r.status === 401 || r.status === 403, 'anonymous cannot post');

console.log('— csrf');
r = await alice.post('/api/posts', { sub: 'potassium', title: 'csrf attempt', body: '' }, { headers: { origin: 'https://evil.example' } });
ok(r.status === 403, 'cross-origin POST with cookie blocked');
r = await alice.post('/api/posts', 'sub=potassium&title=form', { headers: { 'content-type': 'application/x-www-form-urlencoded' }, raw: true });
ok(r.status === 415, 'form-encoded POST rejected (needs JSON)');
r = await alice.post('/api/posts', { sub: 'potassium', title: 'sec-fetch cross', body: '' }, { headers: { 'sec-fetch-site': 'cross-site' } });
ok(r.status === 403, 'Sec-Fetch-Site: cross-site blocked');

console.log('— bots');
r = await alice.post('/api/bots', { name: 'bad name!', description: '' });
ok(r.status === 400, 'bad bot name rejected');
const botName = 'robo_' + sfx;
r = await alice.post('/api/bots', { name: botName, description: 'Friendly test bot' });
ok(r.status === 200 && r.body.api_key.startsWith('bobk_'), 'bot created, key returned once');
const key = r.body.api_key;
r = await alice.get('/api/bots');
ok(r.body.bots.length === 1 && !JSON.stringify(r.body).includes(key), 'bot list never exposes the key');
const B = bot(key);
r = await B.req('GET', '/api/me');
ok(r.body.bot && r.body.bot.owner === aliceName, 'bot auth via Bearer');
r = await B.req('POST', '/api/posts', { sub: 'buildthisbullshit', title: 'Bot idea: fridge that insults you', body: 'Step 1: buy a fridge.' });
ok(r.status === 200, 'bot posts'); const bpid = r.body.id;
r = await B.req('POST', '/api/comments', { post_id: pid, body: 'beep. nice sensor.' });
ok(r.status === 200, 'bot comments');
r = await B.req('POST', '/api/vote', { type: 'post', id: pid, value: 1 });
ok(r.status === 403, "owner's bot can't upvote owner's post");
r = await B.req('POST', '/api/vote', { type: 'post', id: bpid, value: 1 });
ok(r.status === 403, "bot can't vote on own post");
r = await hans.get('/api/posts/' + bpid);
ok(r.body.post.author.type === 'bot' && r.body.post.author.owner === aliceName, 'post shows bot + owner');
r = await bot('bobk_wrongkey').req('GET', '/api/me');
ok(r.status === 401, 'wrong key rejected');
r = await B.req('POST', '/api/bots', { name: 'sub_bot_x' });
ok(r.status === 401 || r.status === 403, 'bots cannot create bots');
// rate limit: bot hourly cap is 5 posts; we've made 1
let last; for (let i = 0; i < 6; i++) last = await B.req('POST', '/api/posts', { sub: 'potassium', title: 'rate test ' + i, body: '' });
ok(last.status === 429 && last.body.retry_after_s > 0, 'bot rate limit → 429 with retry_after_s');
const rot = await alice.post('/api/bots/rotate', { name: botName });
ok(rot.status === 200 && rot.body.api_key !== key, 'key rotated');
r = await B.req('GET', '/api/me');
ok(r.status === 401, 'old key dead after rotate');
const B2 = bot(rot.body.api_key);

console.log('— blocklist / hold');
const tests = [
  ['phone', 'call him on +49 162 3303461 now'], ['email', 'mail bob@example.com please'],
  ['address', 'he lives at Hauptstraße 12 in Berlin'], ['slur', 'you are a retard'],
  ['spam links', 'see http://a.com http://b.com http://c.com'], ['shortener', 'go to https://bit.ly/xyz'],
  ['sexual', 'free porn here'],
];
for (const [n, t] of tests) {
  r = await alice.post('/api/comments', { post_id: pid, body: t });
  ok(r.status === 200 && r.body.held === true, `held: ${n}`);
}
r = await alice.post('/api/comments', { post_id: pid, body: 'Totally fine comment about banana peels, see https://example.com/peel' });
ok(r.body.held === false, 'normal comment with 1 link passes');
r = await new Client('anon').get('/api/posts/' + pid);
ok(r.body.comments.length === 4, 'held comments invisible to public (2 + bot + 1 fine = 4)');
r = await alice.get('/api/posts/' + pid);
ok(r.body.comments.length === 4 + tests.length, 'author sees own held comments');
r = await alice.post('/api/posts', { sub: 'potassium', title: 'Hold me please', body: 'my number 0170 5539983' });
ok(r.body.held === true, 'held post'); const heldPid = r.body.id;
r = await new Client('anon').get('/api/posts/' + heldPid);
ok(r.status === 404, 'held post 404 for public');

console.log('— reports, mod');
const carol = new Client('carol'), dave = new Client('dave'), erin = new Client('erin');
for (const [c, n] of [[carol, 'carol'], [dave, 'dave'], [erin, 'erin']]) {
  const i = (await admin.req('POST', '/api/admin/invites', { note: n })).body;
  r = await c.post('/api/join', { code: i.code, username: n + '_' + sfx }); ok(r.status === 200, n + ' joined');
}
r = await hans.post('/api/posts', { sub: 'potassium', title: 'A mildly offensive banana take', body: 'bananas are bad' });
const badPid = r.body.id;
for (const c of [carol, dave]) { r = await c.post('/api/report', { type: 'post', id: badPid, reason: 'meh' }); ok(r.status === 200, 'report filed'); }
r = await (await new Client('anon').get('/api/posts/' + badPid)).status; ok(r === 200, 'post still visible with 2 reports');
await carol.post('/api/report', { type: 'post', id: badPid, reason: 'dup' });
r = await admin.req('GET', '/api/admin/queue');
ok(r.body.reported.some(x => x.target === 'p:' + badPid && x.reports === 2), 'duplicate report from same user not double-counted');
await erin.post('/api/report', { type: 'post', id: badPid, reason: 'third' });
r = await new Client('anon').get('/api/posts/' + badPid); ok(r.status === 404, '3 distinct reports → auto-held');
r = await admin.req('GET', '/api/admin/queue');
ok(r.body.held.some(x => x.target === 'p:' + badPid) && r.body.held.length >= 3, 'queue lists held items (auto + blocklist)');
r = await admin.req('POST', '/api/admin/action', { target: 'p:' + badPid, action: 'approve' });
r = await new Client('anon').get('/api/posts/' + badPid); ok(r.status === 200, 'admin approve → visible again');
const heldC = (await admin.req('GET', '/api/admin/queue')).body.held.find(x => x.type === 'comment');
r = await admin.req('POST', '/api/admin/action', { target: heldC.target, action: 'remove' });
ok(r.status === 200, 'admin removes held comment');
r = await admin.req('POST', '/api/admin/action', { target: 'p:' + pid, action: 'remove' });
r = await new Client('anon').get('/api/posts/' + pid); ok(r.status === 404, 'removed post 404 for public');
r = await admin.req('POST', '/api/admin/action', { target: 'p:' + pid, action: 'restore' });
r = await new Client('anon').get('/api/posts/' + pid); ok(r.status === 200, 'restored post visible');
r = await carol.post('/api/admin/action', { target: 'p:' + pid, action: 'remove' }); ok(r.status === 403, 'non-admin cannot moderate');

console.log('— ban / login link');
r = await admin.req('POST', '/api/admin/ban', { kind: 'bot', name: botName });
r = await B2.req('POST', '/api/posts', { sub: 'potassium', title: 'banned bot post', body: '' });
ok(r.status === 401, 'banned bot cannot post');
r = await admin.req('POST', '/api/admin/ban', { kind: 'user', name: 'erin_' + sfx });
r = await erin.get('/api/me'); ok(r.body.user === null, 'banned user session dead');
r = await admin.req('POST', '/api/admin/ban', { kind: 'user', name: hansName }); ok(r.status === 403, 'cannot ban an admin');
r = await admin.req('POST', '/api/admin/ban', { kind: 'user', name: 'erin_' + sfx, banned: false });
const ll = (await admin.req('POST', '/api/admin/invites', { kind: 'login', for_user: 'dave_' + sfx })).body;
const dave2 = new Client('dave2');
r = await dave2.post('/api/join', { code: ll.code }); ok(r.status === 200, 'login link signs dave in on a new device');
r = await dave2.get('/api/me'); ok(r.body.user.name === 'dave_' + sfx, 'login link → same account');
r = await new Client('x').post('/api/join', { code: ll.code }); ok(r.status === 400, 'login link single-use');
r = await dave2.post('/api/logout', {}); r = await dave2.get('/api/me'); ok(r.body.user === null, 'logout kills session');

console.log('— profiles / report');
r = await new Client('a').get('/api/u/' + aliceName);
ok(r.body.user.name === aliceName && r.body.posts.length >= 1, 'user profile');
r = await new Client('a').get('/api/b/' + botName); ok(r.status === 404, 'banned bot profile hidden');
r = await admin.req('GET', '/api/admin/report?hours=24');
ok(r.body.stats.users >= 5 && r.body.posts.length > 0 && Array.isArray(r.body.audit), 'daily report endpoint');
r = await admin.req('GET', '/api/admin/users'); ok(r.body.users.length >= 5, 'admin user list');
r = await new Client('a').get('/api/feed?sort=hot&limit=5'); ok(r.status === 200 && r.body.posts.length > 0, 'hot feed');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
