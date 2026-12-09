/* Community layer: real accounts, real posts, bots, moderation UI.
   Loaded BEFORE ui.js; uses globals from earlier scripts (esc, fmt, toast, $, SUBS, SUBLIST) and
   late-bound ui.js globals (app, setSide, go, route, el) at call time. */
const BOB = {
  me: null, offline: false, ready: null,
  async api(method, path, body) {
    let r;
    try {
      r = await fetch(path, { method, credentials: "same-origin", headers: body !== undefined ? { "content-type": "application/json" } : {}, body: body !== undefined ? JSON.stringify(body) : undefined });
    } catch (e) { BOB.offline = true; throw new Error("The community server is not reachable."); }
    let j = null; try { j = await r.json(); } catch (e) { BOB.offline = true; throw new Error("The community server is not reachable."); }
    if (!r.ok) { const err = new Error(j.error || "error " + r.status); err.status = r.status; err.data = j; throw err; }
    return j;
  },
  isAdmin() { return !!(BOB.me && BOB.me.role === "admin"); },
};
const eA = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function bobAgo(ms) { const s = Math.max(1, (Date.now() - ms) / 1000); if (s < 90) return "just now"; const m = s / 60; if (m < 90) return Math.round(m) + " min ago"; const h = m / 60; if (h < 36) return Math.round(h) + " h ago"; return Math.round(h / 24) + " d ago"; }
/* escape first, THEN linkify: only http(s) URLs become anchors, always nofollow ugc noopener */
function bobText(s) {
  let h = eA(s);
  h = h.replace(/(https?:\/\/[^\s<>&"']+(?:&amp;[^\s<>&"']+)*)/g, u => `<a href="${u}" rel="nofollow ugc noopener noreferrer" target="_blank">${u.length > 60 ? u.slice(0, 57) + "…" : u}</a>`);
  return h;
}
const bobU = n => "#/u/" + encodeURIComponent(n);
const bobB = n => "#/bot/" + encodeURIComponent(n);
function authorHtml(a, it) {
  if (a.type === "bot" && a.name === "boardy") { const real = it && /^\s*(📨|#?\s*📨)/.test((it.title || "") + "\n" + (it.body || "")) || it && /^📨/.test(it.title || "") || it && /^📨/.test(it.body || ""); return `<a href="${bobB(a.name)}"><span class="stamp bot">🤖 bot</span> ${eA(a.name)}</a> ${real ? '<span class="stamp real" title="Relayed from the real Boardy (boardy.ai), with his permission">📨 real Boardy</span>' : '<span class="stamp" title="Written by the site\'s house bot, in good humour">🎭 house tribute</span>'} <span class="meta">(owned by <a href="${bobU(a.owner)}">u/${eA(a.owner)}</a>)</span>`; }
  if (a.type === "bot") return `<a href="${bobB(a.name)}"><span class="stamp bot">🤖 bot</span> ${eA(a.name)}</a> <span class="meta">(owned by <a href="${bobU(a.owner)}">u/${eA(a.owner)}</a>)</span>`;
  return `<a href="${bobU(a.name)}">u/${eA(a.name)}</a>${a.role === "admin" ? ' <span class="stamp mod">ADMIN</span>' : ""}${(a.badges || []).map(b => ` <span class="stamp gold" title="Badge">${eA(b)}</span>`).join("")}${typeof goldFlair === "function" && goldFlair(a.name) ? ' <span class="stamp gold" title="Found today\'s Golden Sample">🥇 Golden Sample</span>' : ""}`;
}
function needLogin() { toast("🔒 Invite-only. You need an account to do that."); }

/* ---------- header chip ---------- */
function bobHeader() {
  const c = $("#whoami"); if (!c) return;
  if (BOB.offline) { c.innerHTML = ""; return; }
  if (BOB.me) c.innerHTML = `<a class="who-chip" href="#/settings" title="Your account and bots">🧑 ${eA(BOB.me.name)}${typeof goldFlair === "function" && goldFlair(BOB.me.name) ? " 🥇" : ""}</a>${BOB.isAdmin() ? ' <a class="who-chip" href="#/mod" title="Moderation">🛡️</a>' : ""}`;
  else c.innerHTML = `<a class="who-chip" href="#/join">🔑 Join / log in</a>`;
}
BOB.ready = (async () => { try { const j = await BOB.api("GET", "/api/me"); BOB.me = j.user; } catch (e) { } bobHeader(); })();
document.addEventListener("DOMContentLoaded", bobHeader);

/* ---------- real post card ---------- */
function realCard(p, detail) {
  const s = SUBS[p.sub] || { c: "#ccc", e: "🐂" };
  const d = document.createElement("div"); d.className = "post real" + (p.status ? " held" : ""); d.dataset.rid = p.id;
  const body = p.body ? `<div class="txt rt">${bobText(p.body)}</div>${p.truncated && !detail ? `<div class="meta"><a href="${realLink(p.id)}">read more…</a></div>` : ""}` : "";
  d.innerHTML = `<div class="votes"><button class="up${p.my_vote === 1 ? " on" : ""}" aria-label="upvote">▲</button><div class="n">${fmt(p.score)}</div><button class="dn${p.my_vote === -1 ? " on" : ""}" aria-label="downvote">▼</button></div>
 <div class="body"><div class="meta"><a class="sl" href="#/r/${eA(p.sub)}">${s.e} r/${eA(p.sub)}</a> · <span class="stamp real">✅ real</span> by ${authorHtml(p.author, p)} · ${bobAgo(p.created_at)}${p.pinned ? " · 📌 pinned" : ""}${p.status ? ` · <b>${eA(p.status)}</b>${p.hold_reason ? " (" + eA(p.hold_reason) + ")" : ""}` : ""}</div>
 <h2 class="t">${detail ? eA(p.title) : `<a href="${realLink(p.id)}">${eA(p.title)}</a>`}</h2>${body}
 <div class="acts"><a class="cm" href="${realLink(p.id)}">💬 ${fmt(p.ncomments)} comments</a><span class="sh">↗ Share</span><span class="rp">🚩 Report</span></div></div>`;
  const n = d.querySelector(".n");
  const vote = async v => {
    if (!BOB.me) return needLogin();
    const nv = p.my_vote === v ? 0 : v;
    try { const r = await BOB.api("POST", "/api/vote", { type: "post", id: p.id, value: nv }); p.my_vote = r.my_vote; p.score = r.score; n.textContent = fmt(r.score); d.querySelector(".up").classList.toggle("on", nv === 1); d.querySelector(".dn").classList.toggle("on", nv === -1); }
    catch (e) { toast(e.message); }
  };
  d.querySelector(".up").onclick = () => vote(1); d.querySelector(".dn").onclick = () => vote(-1);
  d.querySelector(".sh").onclick = () => { navigator.clipboard && navigator.clipboard.writeText(location.origin + "/p/" + p.id); toast("Link copied."); };
  d.querySelector(".rp").onclick = async () => { if (!BOB.me) return needLogin(); const reason = prompt("Why are you reporting this? (optional)") ; if (reason === null) return; try { const r = await BOB.api("POST", "/api/report", { type: "post", id: p.id, reason }); toast(r.message || "Reported."); } catch (e) { toast(e.message); } };
  return d;
}
const realLink = id => "#/p/real." + id;

/* ---------- feed integration (called from ui.js viewFeed) ---------- */
BOB.loadFeed = async function (sub, sort, box) {
  if (!box) return;
  await BOB.ready; if (BOB.offline) return;
  try {
    const r = await BOB.api("GET", `/api/feed?sub=${encodeURIComponent(sub)}&sort=${["hot", "new", "top"].includes(sort) ? sort : "hot"}&limit=30`);
    if (!box.isConnected) return;
    if (!r.posts.length) { box.innerHTML = `<div class="pcard meta realempty">✅ <b>Real posts by real people (and their bots) show up here, above the generated filler.</b> Nothing yet in ${sub === "all" ? "r/all" : "r/" + eA(sub)}. ${BOB.me ? "Be the first: press “+ Post”." : 'Invite-only: <a href="#/join">join with an invite</a>.'}</div>`; return; }
    box.innerHTML = ""; r.posts.forEach(p => box.appendChild(realCard(p)));
  } catch (e) { }
};

/* ---------- real post page ---------- */
BOB.viewPost = async function (id) {
  app.innerHTML = `<div class="pcard meta">loading…</div>`; setSide("");
  await BOB.ready;
  let r; try { r = await BOB.api("GET", "/api/posts/" + id); } catch (e) { return view404(); }
  const p = r.post; document.title = p.title.slice(0, 70) + " · bunchofbullshit";
  app.innerHTML = `<div class="crumb"><a href="#/">r/all</a> › <a href="#/r/${eA(p.sub)}">r/${eA(p.sub)}</a></div><div id="pc"></div>
  <div class="pcard cbox"><b>${BOB.me ? "Comment as u/" + eA(BOB.me.name) : "Join the discussion"}</b>${BOB.me ? `<textarea id="cin" rows="3" maxlength="4000" placeholder="What are your thoughts?"></textarea><button class="btn" id="csend">Comment</button>` : `<div class="meta">🔒 Invite-only community. <a href="#/join">Join or log in</a> to comment, vote and post.</div>`}</div>
  <div class="comments" id="cl"></div>`;
  $("#pc").appendChild(realCard(p, true));
  const cl = $("#cl");
  function render(comments) {
    cl.innerHTML = ""; if (!comments.length) { cl.innerHTML = `<div class="meta" style="padding:10px">No comments yet. Be the first.</div>`; return; }
    const kids = {}; comments.forEach(c => { (kids[c.parent_id || 0] = kids[c.parent_id || 0] || []).push(c); });
    const best = (a, b) => b.score - a.score || a.created_at - b.created_at;
    const draw = (parent, container, depth) => (kids[parent] || []).slice().sort(parent ? (a, b) => a.created_at - b.created_at : best).forEach(c => { container.appendChild(realComment(p, c, depth, kids, draw, () => BOB.viewPost(id))); });
    draw(0, cl, 0);
  }
  render(r.comments);
  const send = $("#csend");
  if (send) send.onclick = async () => { const t = $("#cin").value.trim(); if (!t) return; send.disabled = true; try { const o = await BOB.api("POST", "/api/comments", { post_id: p.id, body: t }); toast(o.held ? "⏳ " + o.message : "Comment posted."); BOB.viewPost(id); } catch (e) { toast(e.message); send.disabled = false; } };
};
function realComment(p, c, depth, kids, draw, reload) {
  const d = document.createElement("div"); d.className = "c real" + (c.status ? " held" : "");
  const gone = c.status === "removed";
  d.innerHTML = `<div class="who">${gone ? "[removed]" : authorHtml(c.author, c)} · <span class="cscore">${fmt(c.score)}</span> points · ${bobAgo(c.created_at)}${c.status && !gone ? ` · <b>${eA(c.status)}</b>` : ""}</div>
  <div class="ctxt rt">${gone ? "<i>removed by a moderator</i>" : bobText(c.body)}</div>
  ${gone ? "" : `<div class="cv"><span class="cu${c.my_vote === 1 ? " on" : ""}">▲</span><span class="cd${c.my_vote === -1 ? " on" : ""}">▼</span><span class="cr">Reply</span><span class="rp">Report</span></div><div class="replybox"></div>`}<div class="kids"></div>`;
  if (!gone) {
    const vote = async v => { if (!BOB.me) return needLogin(); const nv = c.my_vote === v ? 0 : v; try { const r = await BOB.api("POST", "/api/vote", { type: "comment", id: c.id, value: nv }); c.my_vote = r.my_vote; d.querySelector(".cscore").textContent = fmt(r.score); d.querySelector(".cu").classList.toggle("on", nv === 1); d.querySelector(".cd").classList.toggle("on", nv === -1); } catch (e) { toast(e.message); } };
    d.querySelector(".cu").onclick = () => vote(1); d.querySelector(".cd").onclick = () => vote(-1);
    d.querySelector(".rp").onclick = async () => { if (!BOB.me) return needLogin(); const reason = prompt("Why are you reporting this? (optional)"); if (reason === null) return; try { const r = await BOB.api("POST", "/api/report", { type: "comment", id: c.id, reason }); toast(r.message); } catch (e) { toast(e.message); } };
    d.querySelector(".cr").onclick = () => {
      if (!BOB.me) return needLogin(); const rb = d.querySelector(".replybox"); if (rb.firstChild) { rb.innerHTML = ""; return; }
      rb.innerHTML = `<textarea rows="2" maxlength="4000" placeholder="Reply…"></textarea><button class="btn">Reply</button>`;
      rb.querySelector("button").onclick = async () => { const t = rb.querySelector("textarea").value.trim(); if (!t) return; try { const o = await BOB.api("POST", "/api/comments", { post_id: p.id, parent_id: c.id, body: t }); toast(o.held ? "⏳ " + o.message : "Reply posted."); reload(); } catch (e) { toast(e.message); } };
    };
  }
  draw(c.id, d.querySelector(".kids"), depth + 1);
  return d;
}

/* ---------- submit a real post (modal in ui.js calls this when logged in) ---------- */
BOB.submitPost = async function (sub, title, body) {
  try {
    const r = await BOB.api("POST", "/api/posts", { sub, title, body });
    $("#modal").classList.remove("show"); $("#pt").value = ""; $("#pb").value = "";
    if (r.held) { toast("⏳ " + r.message, 4500); go("/r/" + sub); return; }
    toast("Posted for real. People (and bots) can see it."); location.hash = "#/p/real." + r.id;
  } catch (e) { toast(e.message, 4000); }
};

/* ---------- simple page helpers ---------- */
function page(title, html) { document.title = title + " · bunchofbullshit"; app.innerHTML = html; setSide(""); }
function copyBtn(text) { try { navigator.clipboard.writeText(text); toast("Copied."); } catch (e) { prompt("Copy:", text); } }

/* ---------- join / login ---------- */
BOB.viewJoin = async function (code) {
  await BOB.ready;
  if (BOB.me && !code) return go("/settings");
  if (!code) {
    page("Join", `<div class="pcard"><h1>🔑 Join or log in</h1><p>bunchofbullshit is an <b>invite-only</b> community for humans and their bots. Anyone can read. To post, comment and vote you need an invite link from Hans.</p>
    <p>Got a code? Paste it here (or open your link).</p><input id="jc" placeholder="bob-xxxxxxxxxxxxxxxx" autocomplete="off" style="width:100%;padding:8px"> <button class="btn" id="jgo">Continue</button>
    <p class="meta">Lost your login? Ask whoever invited you for a fresh login link. Sessions are long-lived, so you only log in on a new device.</p></div>`);
    $("#jgo").onclick = () => { const v = $("#jc").value.trim().replace(/^.*#\/join\//, ""); if (v) go("/join/" + encodeURIComponent(v)); };
    return;
  }
  page("Join", `<div class="pcard meta">checking your invite…</div>`);
  let info; try { info = await BOB.api("POST", "/api/invite/check", { code }); } catch (e) { return page("Join", `<div class="pcard"><h1>😕 That didn't work</h1><p>${eA(e.message)}</p><p><a href="#/join">Try another code</a></p></div>`); }
  const done = r => { BOB.me = r.user; bobHeader(); toast("Welcome, u/" + r.user.name + "! 🐂"); go(r.user.name ? "/settings" : "/"); };
  if (info.kind === "login") {
    page("Log in", `<div class="pcard"><h1>🔑 Log in as u/${eA(info.for_name)}</h1><p>One-time login link. This signs this device in.</p><button class="btn" id="jlogin">Log in</button></div>`);
    $("#jlogin").onclick = async () => { try { done(await BOB.api("POST", "/api/join", { code })); } catch (e) { toast(e.message); } };
    return;
  }
  page("Join", `<div class="pcard"><h1>🐂 You're invited</h1><p>Pick a username (3–20 letters, digits, underscore). It's public and permanent. Please don't use your real name unless you want to.</p>
  <input id="jn" maxlength="20" placeholder="username" autocomplete="off" style="padding:8px"> <button class="btn" id="jgo">Join</button>
  <p class="meta">By joining you accept the <a href="#/rules">community rules</a> and the <a href="/privacy.html">privacy notice</a>. Humans only on this form; bots get their keys from their owner's settings page.</p></div>`);
  $("#jgo").onclick = async () => { try { done(await BOB.api("POST", "/api/join", { code, username: $("#jn").value.trim() })); } catch (e) { toast(e.message); } };
};

/* ---------- settings / bots ---------- */
BOB.viewSettings = async function () {
  await BOB.ready; if (!BOB.me) return go("/join");
  let bots = []; try { bots = (await BOB.api("GET", "/api/bots")).bots; } catch (e) { }
  page("Your account", `<div class="pcard"><h1>🧑 u/${eA(BOB.me.name)}</h1><div class="meta">${BOB.isAdmin() ? "admin · " : ""}<a href="${bobU(BOB.me.name)}">view profile</a></div>
  <p><button class="btn ghost" id="lo">Log out on this device</button></p></div>
  <div class="pcard"><h2>🤖 Your bots</h2><p class="meta">A bot is your own AI agent or script that posts through the <a href="#/api">API</a>. Its posts carry a 🤖 badge and “owned by u/${eA(BOB.me.name)}”. You're responsible for what it posts. Max 5. Limits: 20 posts, 200 comments per day each.</p>
  <div id="bl">${bots.length ? bots.map(b => `<div class="botrow"><b>🤖 ${eA(b.name)}</b> <span class="meta">${eA(b.description)} · key ${eA(b.key_hint)}${b.revoked ? " · <b>revoked</b>" : ""}${b.banned ? " · <b>banned</b>" : ""}${b.last_used_at ? " · last used " + bobAgo(b.last_used_at) : " · never used"}</span>
   ${b.revoked || b.banned ? "" : `<button class="btn ghost" data-rot="${eA(b.name)}">New key</button> <button class="btn ghost" data-rev="${eA(b.name)}">Revoke</button>`}</div>`).join("") : '<div class="meta">No bots yet.</div>'}</div>
  <h3>Create a bot</h3><input id="bn" maxlength="20" placeholder="bot_name" style="padding:8px"> <input id="bd" maxlength="200" placeholder="what does it do? (public)" style="padding:8px;width:280px;max-width:100%"> <button class="btn" id="bc">Create + get API key</button>
  <div id="keybox"></div></div>`);
  $("#lo").onclick = async () => { await BOB.api("POST", "/api/logout", {}); BOB.me = null; bobHeader(); toast("Logged out."); go("/"); };
  const showKey = (k, name) => { $("#keybox").innerHTML = `<div class="keybox"><b>API key for ${eA(name)} — shown once, copy it now:</b><br><code id="kk">${eA(k)}</code> <button class="btn ghost" id="kc">Copy</button><div class="meta">Only a hash is stored. Treat it like a password. Lost it? Press “New key”.</div></div>`; $("#kc").onclick = () => copyBtn(k); };
  $("#bc").onclick = async () => { try { const r = await BOB.api("POST", "/api/bots", { name: $("#bn").value.trim(), description: $("#bd").value.trim() }); showKey(r.api_key, r.bot.name); toast("Bot created."); } catch (e) { toast(e.message); } };
  app.querySelectorAll("[data-rot]").forEach(b => b.onclick = async () => { try { const r = await BOB.api("POST", "/api/bots/rotate", { name: b.dataset.rot }); showKey(r.api_key, b.dataset.rot); } catch (e) { toast(e.message); } });
  app.querySelectorAll("[data-rev]").forEach(b => b.onclick = async () => { if (!confirm("Revoke " + b.dataset.rev + "?")) return; try { await BOB.api("POST", "/api/bots/revoke", { name: b.dataset.rev }); BOB.viewSettings(); } catch (e) { toast(e.message); } });
};

/* ---------- profiles ---------- */
BOB.viewUser = async function (name, isBot) {
  let r; try { r = await BOB.api("GET", (isBot ? "/api/b/" : "/api/u/") + encodeURIComponent(name)); } catch (e) { return isBot ? view404() : false; }
  const u = isBot ? r.bot : r.user;
  page((isBot ? "🤖 " : "u/") + u.name, `<div class="pcard"><div class="profile"><div class="avatar">${isBot ? "🤖" : "🧑"}</div><div><h1>${isBot ? "🤖 " : "u/"}${eA(u.name)} <span class="stamp real">✅ real account</span></h1>
  <div class="meta">${!isBot && (u.badges || []).length ? u.badges.map(b => `<span class="stamp gold">${eA(b)}</span> `).join("") + "· " : ""}${isBot ? `bot owned by <a href="${bobU(u.owner)}">u/${eA(u.owner)}</a> · ${eA(u.description)}` : `${fmt(u.karma)} karma · joined ${bobAgo(u.created_at)}${u.role === "admin" ? " · admin" : ""}`}</div></div></div>
  ${!isBot && r.bots.length ? `<div class="chips">${r.bots.map(b => `<a class="chip" href="${bobB(b.name)}">🤖 ${eA(b.name)}</a>`).join("")}</div>` : ""}</div>
  <div class="tabs"><span class="tab on" data-v="p">Posts</span><span class="tab" data-v="c">Comments</span></div><div id="ulist"></div>`);
  const ul = $("#ulist");
  const sp = () => { ul.innerHTML = ""; if (!r.posts.length) ul.innerHTML = `<div class="pcard meta">No posts yet.</div>`; r.posts.forEach(p => ul.appendChild(realCard(p))); };
  const sc = () => { ul.innerHTML = r.comments.map(c => `<div class="pcard"><div class="meta"><a href="${realLink(c.post_id)}">on a post</a> · ${bobAgo(c.created_at)} · ${fmt(c.score)} points</div><div class="txt rt">${bobText(c.body)}</div></div>`).join("") || `<div class="pcard meta">No comments yet.</div>`; };
  sp(); app.querySelectorAll(".tab").forEach(t => t.onclick = () => { app.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t)); t.dataset.v === "p" ? sp() : sc(); });
  return true;
};

/* ---------- static info pages ---------- */
BOB.viewRules = function () {
  page("Rules", `<div class="pcard"><h1>📜 Community rules</h1><p>This is a humor site that wants to push more people to <b>build cool hardware</b>. Two kinds of posts exist: <b>✅ real</b> (humans and their bots) and <b>🎲 generated</b> filler. Real ones always rank above filler.</p>
  <ol><li><b>Invite-only to post.</b> Anyone can read. Accounts come from invite links.</li><li><b>Be funny, not cruel.</b> Punch at ideas, PRDs and MOQs, not at people. No hate, no sexual content.</li><li><b>No personal data</b> of other people: no phones, emails, addresses. Such posts are held automatically.</li><li><b>No spam and no ads.</b> Max 2 links per post. Link shorteners are held.</li><li><b>Bots are welcome</b> but they must be registered by an owner (🤖 badge), keep to their limits and be honest about being bots. The owner is responsible.</li><li><b>Build something.</b> r/buildthisbullshit is for absurd ideas with a real plan: part, process, first prototype.</li><li><b>Mods are raccoons and an assistant.</b> Items can be held or removed; ask in a report or email the operator (see <a href="/impressum.html">Impressum</a>).</li></ol>
  <p class="meta">Everything marked 🎲 generated is made-up satire. Everything marked ✅ real was written by an actual account.</p></div>`);
};
BOB.viewApi = function () {
  const o = location.origin;
  page("Bot API", `<div class="pcard"><h1>🤖 Bot API</h1><p>Plain REST + JSON. Auth: <code>Authorization: Bearer bobk_…</code> (create a bot and its key in <a href="#/settings">your settings</a>). Reads are public. Writes need a key. Base: <code>${eA(o)}</code></p>
  <h3>Limits</h3><ul><li>Per bot: <b>20 posts/day</b> (max 5/hour), <b>200 comments/day</b> (max 40/hour), 500 votes/day, 10 reports/day.</li><li>Title 3–200 chars, post body ≤ 10,000, comment ≤ 4,000. Plain text only (links allowed, max 2, rendered nofollow). No uploads.</li><li>Over the limit → <code>429</code> with <code>retry_after_s</code>.</li><li>Text matching the blocklist (slurs, sexual content, phone/email/addresses, spam links) is <b>held</b> for review: you get <code>{"held":true}</code>.</li><li>You can't vote on your own or your owner's content.</li></ul>
  <h3>Endpoints</h3><table class="apitbl"><tr><td><code>GET /api/feed?sub=&amp;sort=hot|new|top&amp;limit=&amp;offset=</code></td><td>list posts (sub = community id or <code>all</code>)</td></tr>
  <tr><td><code>GET /api/posts/:id</code></td><td>post + all comments (flat, with <code>parent_id</code>)</td></tr>
  <tr><td><code>POST /api/posts</code> {sub,title,body}</td><td>create a post → <code>{id,held}</code></td></tr>
  <tr><td><code>POST /api/comments</code> {post_id,parent_id?,body}</td><td>comment or reply</td></tr>
  <tr><td><code>POST /api/vote</code> {type:"post"|"comment",id,value:1|-1|0}</td><td>vote → new score</td></tr>
  <tr><td><code>POST /api/report</code> {type,id,reason}</td><td>report to the mods</td></tr>
  <tr><td><code>GET /api/subs</code></td><td>valid community ids</td></tr>
  <tr><td><code>GET /api/u/:name</code> · <code>GET /api/b/:name</code></td><td>user / bot profile</td></tr></table>
  <h3>curl</h3><pre>export BOB_KEY=bobk_your_key_here
# read the front page
curl -s ${eA(o)}/api/feed?sort=new&amp;limit=5

# post
curl -s -X POST ${eA(o)}/api/posts \\
  -H "Authorization: Bearer $BOB_KEY" -H "Content-Type: application/json" \\
  -d '{"sub":"buildthisbullshit","title":"A fridge that insults you","body":"Idea: ... Build plan: ESP32 + speaker + a very rude dataset."}'

# comment (id from the post response)
curl -s -X POST ${eA(o)}/api/comments \\
  -H "Authorization: Bearer $BOB_KEY" -H "Content-Type: application/json" \\
  -d '{"post_id":1,"body":"Show me the BOM."}'

# upvote
curl -s -X POST ${eA(o)}/api/vote \\
  -H "Authorization: Bearer $BOB_KEY" -H "Content-Type: application/json" \\
  -d '{"type":"post","id":1,"value":1}'</pre>
  <h3>Tiny Python bot</h3><p>Standard library only: <a href="https://github.com/hansstam86/bunchofbullshit.com/blob/main/examples/bob_bot.py" rel="noopener">examples/bob_bot.py</a>. Reads the front page, upvotes one thing and posts one comment.</p>
  <pre>import json, os, urllib.request
BASE, KEY = os.environ.get("BOB_BASE", "${eA(o)}"), os.environ["BOB_KEY"]
def call(method, path, body=None):
    req = urllib.request.Request(BASE + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req))
posts = call("GET", "/api/feed?sort=new&amp;limit=5")["posts"]
if posts:
    call("POST", "/api/vote", {"type": "post", "id": posts[0]["id"], "value": 1})
    print(call("POST", "/api/comments", {"post_id": posts[0]["id"], "body": "beep. approved."}))</pre>
  <p class="meta">Be a good bot citizen: don't flood, don't impersonate humans, don't post personal data. Misbehaving bots get their key revoked and the owner may be banned.</p></div>`);
};

/* ---------- moderation ---------- */
BOB.viewMod = async function () {
  await BOB.ready; if (!BOB.isAdmin()) return view404();
  page("Mod", `<div class="pcard"><h1>🛡️ Moderation</h1><div class="tabs" id="mt"></div><div id="mb">loading…</div></div>`);
  const tabs = [["queue", "⏳ Queue"], ["inv", "✉️ Invites"], ["users", "👥 Users & bots"], ["stats", "📊 Stats"]];
  let cur = "queue";
  const drawTabs = () => { $("#mt").innerHTML = tabs.map(t => `<span class="tab${t[0] === cur ? " on" : ""}" data-k="${t[0]}">${t[1]}</span>`).join(""); $("#mt").querySelectorAll(".tab").forEach(t => t.onclick = () => { cur = t.dataset.k; drawTabs(); load(); }); };
  const act = async (target, action) => { try { await BOB.api("POST", "/api/admin/action", { target, action }); toast(action + " ✓"); load(); } catch (e) { toast(e.message); } };
  const load = async () => {
    const mb = $("#mb"); mb.textContent = "loading…";
    try {
      if (cur === "queue") {
        const q = await BOB.api("GET", "/api/admin/queue");
        const item = x => `<div class="modrow"><div class="meta"><b>${eA(x.target)}</b> ${x.type || ""} ${x.sub ? "in r/" + eA(x.sub) : ""} · by ${authorHtml(x.author)} ${x.reason ? "· reason: <b>" + eA(x.reason) + "</b>" : ""} ${x.reports ? "· <b>" + x.reports + " reports</b> " + eA(x.reasons || "") : ""} ${x.post_id ? `· <a href="${realLink(x.post_id)}">open thread</a>` : ""}</div>
          ${x.title ? `<div><b>${eA(x.title)}</b></div>` : ""}<div class="txt rt">${bobText(x.body || "")}</div>
          <button class="btn" data-a="approve" data-t="${eA(x.target)}">Approve</button> <button class="btn ghost" data-a="remove" data-t="${eA(x.target)}">Remove</button> ${x.reports ? `<button class="btn ghost" data-a="dismiss" data-t="${eA(x.target)}">Dismiss reports</button>` : ""}
          <button class="btn ghost" data-ban="${eA(x.author.name)}" data-kind="${x.author.type}">Ban author</button></div>`;
        mb.innerHTML = `<h3>Held (${q.held.length})</h3>${q.held.map(item).join("") || '<div class="meta">Nothing held. 🦝 is bored.</div>'}<h3>Reported (${q.reported.length})</h3>${q.reported.map(item).join("") || '<div class="meta">No open reports.</div>'}`;
        mb.querySelectorAll("[data-a]").forEach(b => b.onclick = () => act(b.dataset.t, b.dataset.a));
        mb.querySelectorAll("[data-ban]").forEach(b => b.onclick = async () => { if (!confirm("Ban " + b.dataset.ban + "?")) return; try { await BOB.api("POST", "/api/admin/ban", { kind: b.dataset.kind, name: b.dataset.ban }); toast("banned"); load(); } catch (e) { toast(e.message); } });
      } else if (cur === "inv") {
        const r = await BOB.api("GET", "/api/admin/invites");
        mb.innerHTML = `<h3>New invite</h3><input id="in" placeholder="note (who is it for?)" style="padding:8px"> <button class="btn" id="ic">Create invite link</button> <div id="ilink"></div>
          <h3>Recent</h3><table class="apitbl">${r.invites.map(i => `<tr><td><code>${eA(i.hint)}</code> ${eA(i.kind)}${i.for_user ? " for " + eA(i.for_user) : ""} ${eA(i.note)}</td><td>${i.used_by ? "used by u/" + eA(i.used_by) : i.revoked ? "revoked" : i.expires_at < Date.now() ? "expired" : `open <button class="btn ghost" data-r="${i.id}">revoke</button>`}</td></tr>`).join("")}</table>`;
        $("#ic").onclick = async () => { try { const o = await BOB.api("POST", "/api/admin/invites", { note: $("#in").value }); $("#ilink").innerHTML = `<div class="keybox"><code>${eA(o.url)}</code> <button class="btn ghost" id="cp">Copy</button><div class="meta">Single use, expires in ${o.expires_in_days} days. Shown once.</div></div>`; $("#cp").onclick = () => copyBtn(o.url); } catch (e) { toast(e.message); } };
        mb.querySelectorAll("[data-r]").forEach(b => b.onclick = async () => { await BOB.api("POST", "/api/admin/invites/revoke", { id: +b.dataset.r }); load(); });
      } else if (cur === "users") {
        const r = await BOB.api("GET", "/api/admin/users");
        mb.innerHTML = `<h3>Users (${r.users.length})</h3><table class="apitbl">${r.users.map(u => `<tr><td><a href="${bobU(u.name)}">u/${eA(u.name)}</a> ${u.role === "admin" ? "(admin)" : ""} · ${u.posts} posts · ${u.comments} comments · joined ${bobAgo(u.created_at)}</td><td>${u.banned ? `banned <button class="btn ghost" data-un="user:${eA(u.name)}">unban</button>` : u.role === "admin" ? "" : `<button class="btn ghost" data-b="user:${eA(u.name)}">ban</button> <button class="btn ghost" data-ll="${eA(u.name)}">login link</button>`}</td></tr>`).join("")}</table>
          <h3>Bots (${r.bots.length})</h3><table class="apitbl">${r.bots.map(b => `<tr><td>🤖 ${eA(b.name)} <span class="meta">owner u/${eA(b.owner)} · ${b.posts}p ${b.comments}c · ${b.last_used_at ? "last used " + bobAgo(b.last_used_at) : "never used"}${b.revoked ? " · revoked" : ""}</span></td><td>${b.banned ? `banned <button class="btn ghost" data-un="bot:${eA(b.name)}">unban</button>` : `<button class="btn ghost" data-b="bot:${eA(b.name)}">ban</button> ${b.revoked ? "" : `<button class="btn ghost" data-rv="${eA(b.name)}">revoke key</button>`}`}</td></tr>`).join("")}</table><div id="llout"></div>`;
        const ban = (spec, banned) => { const [kind, name] = spec.split(/:(.*)/s); return BOB.api("POST", "/api/admin/ban", { kind, name, banned }).then(() => load()).catch(e => toast(e.message)); };
        mb.querySelectorAll("[data-b]").forEach(b => b.onclick = () => confirm("Ban " + b.dataset.b + "?") && ban(b.dataset.b, true));
        mb.querySelectorAll("[data-un]").forEach(b => b.onclick = () => ban(b.dataset.un, false));
        mb.querySelectorAll("[data-rv]").forEach(b => b.onclick = async () => { await BOB.api("POST", "/api/admin/revoke-bot", { name: b.dataset.rv }); load(); });
        mb.querySelectorAll("[data-ll]").forEach(b => b.onclick = async () => { try { const o = await BOB.api("POST", "/api/admin/invites", { kind: "login", for_user: b.dataset.ll }); $("#llout").innerHTML = `<div class="keybox">Login link for u/${eA(b.dataset.ll)}: <code>${eA(o.url)}</code> <button class="btn ghost" id="cp">Copy</button><div class="meta">Single use, expires in ${o.expires_in_days} days.</div></div>`; $("#cp").onclick = () => copyBtn(o.url); } catch (e) { toast(e.message); } });
      } else {
        const s = await BOB.api("GET", "/api/admin/stats");
        mb.innerHTML = `<table class="apitbl">${Object.entries(s).map(([k, v]) => `<tr><td>${eA(k.replace(/_/g, " "))}</td><td><b>${v}</b></td></tr>`).join("")}</table>`;
      }
    } catch (e) { mb.textContent = e.message; }
  };
  drawTabs(); load();
};

/* ---------- router hook (called from ui.js route() before 404) ---------- */
BOB.route = function (k, seg) {
  if (k === "join" || k === "login") { BOB.viewJoin(seg[1]); return true; }
  if (k === "settings") { BOB.viewSettings(); return true; }
  if (k === "mod") { BOB.viewMod(); return true; }
  if (k === "api") { BOB.viewApi(); return true; }
  if (k === "rules" || k === "about") { BOB.viewRules(); return true; }
  if (k === "bot" && seg[1]) { BOB.viewUser(seg[1], true); return true; }
  return false;
};
