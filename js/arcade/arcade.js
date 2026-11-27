/* bunchofbullshit — round 8: 🕹️ Bullshit Arcade. Hub + shared game shell + leaderboards + achievements.
   Games register via ARC.reg({...}) (see games-*.js). All client-side except the optional score board (/api/arcade/*). */
const ARC = {
  games: {}, order: [], cur: null, _clean: [],
  reg(g) { ARC.games[g.id] = g; ARC.order.push(g.id); TROPHIES["arc_" + g.id] = [g.e, g.t + ": played", "Played " + g.t + " in the Bullshit Arcade."]; TROPHIES["arc_" + g.id + "_top"] = [g.e, g.t + ": top rank", "Reached the best rank in " + g.t + ": “" + g.ranks[g.ranks.length - 1][1] + "”."]; for (const k in (g.special || {})) TROPHIES["arc_" + g.id + "_" + k] = [g.e, g.special[k][0], g.special[k][1], true]; },
  hi(id) { return LS.get("arc_hi_" + id, 0) },
  rank(g, s) { let r = g.ranks[0][1]; for (const [m, n] of g.ranks) if (s >= m) r = n; return r },
  stop() { const c = ARC._clean; ARC._clean = []; c.forEach(f => { try { f() } catch (e) { } }); ARC.cur = null },
  played() { return LS.get("arc_played", []) },
};
TROPHIES.arcrat = ["🐀", "Arcade Rat", "Played all 8 games in the Bullshit Arcade. Your thumbs filed a ticket."];
TROPHIES.arccoin = ["🪙", "Coin-Operated", "Inserted a fake coin. Karma debited. No refund."];
TROPHIES.arcboard = ["🏆", "On the Board", "Put a score on the arcade leaderboard."];

/* ---------- game shell ---------- */
function arcApi(g, stage, end) {
  const api = {
    stage, J: JUICE, dbg: {},
    canvas(W, H) {
      const c = document.createElement("canvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = W * dpr; c.height = H * dpr; c.className = "arc-canvas"; c.tabIndex = 0;
      const gx = c.getContext("2d"); gx.scale(dpr, dpr); stage.appendChild(c);
      const fit = () => { const aw = Math.min(stage.clientWidth || W, 460), ah = Math.max(300, window.innerHeight - 190); const s = Math.min(aw / W, ah / H); c.style.width = Math.round(W * s) + "px"; c.style.height = Math.round(H * s) + "px"; };
      fit(); window.addEventListener("resize", fit); ARC._clean.push(() => window.removeEventListener("resize", fit));
      const loc = ev => { const r = c.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H }; };
      return { c, g: gx, W, H, loc };
    },
    loop(fn) {
      let on = true, last = performance.now();
      const f = t => { if (!on) return; const dt = Math.min(.05, (t - last) / 1000); last = t; fn(dt); requestAnimationFrame(f); };
      requestAnimationFrame(f); const stop = () => { on = false }; ARC._clean.push(stop); return stop;
    },
    key(down, up) {
      const ok = e => { const t = e.target && e.target.tagName; return !(t === "INPUT" || t === "TEXTAREA" || t === "SELECT"); };
      const d = e => { if (!ok(e)) return; if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault(); if (!e.repeat || api.repeat) down && down(e.key, e) };
      const u = e => { up && up(e.key, e) };
      document.addEventListener("keydown", d); document.addEventListener("keyup", u);
      ARC._clean.push(() => { document.removeEventListener("keydown", d); document.removeEventListener("keyup", u) });
    },
    timeout(f, ms) { const h = setTimeout(f, ms); ARC._clean.push(() => clearTimeout(h)); return h },
    interval(f, ms) { const h = setInterval(f, ms); ARC._clean.push(() => clearInterval(h)); return h },
    hud(html) { let h = stage.querySelector(".arc-hud"); if (!h) { h = document.createElement("div"); h.className = "arc-hud"; stage.prepend(h) } h.innerHTML = html },
    end(score, detail) { end(Math.max(0, Math.floor(score)), detail || {}) },
  };
  return api;
}

function arcShell(id) {
  const g = ARC.games[id]; if (!g) return view404();
  ARC.stop();
  document.title = g.t + " · Bullshit Arcade · bunchofbullshit";
  app.innerHTML = `<div class="arc"><div class="arc-bar"><a href="#/arcade">◀ ARCADE</a><b>${g.e} ${esc(g.t)}</b><span><button class="arc-mini" id="arc-snd" title="Sound (off by default)">${JUICE.on ? "🔊" : "🔇"}</button></span></div><div class="arc-screen" id="arcscr"></div></div>`;
  setSide("");
  $("#arc-snd").onclick = () => { $("#arc-snd").textContent = JUICE.toggle() ? "🔊" : "🔇" };
  title(); 
  function scr() { return $("#arcscr") }
  function title() {
    ARC.stop();
    scr().innerHTML = `<div class="arc-title"><div class="arc-marq">${g.e}</div><h1>${esc(g.t)}</h1><div class="arc-tag">${esc(g.tag)}</div>
 <div class="arc-how">🎮 ${esc(g.how)}</div><div class="arc-hi">HI-SCORE <b>${ARC.hi(id)}</b></div>
 <div class="arc-btns"><button class="arc-btn" id="arc-go">▶ PRESS START</button><button class="arc-btn ghost" id="arc-top">🏆 TOP 20</button></div><div id="arc-board"></div>
 <div class="arc-note">Costs 1 karma. Karma is fake. So is the coin.</div></div>`;
    $("#arc-go").onclick = start; $("#arc-top").onclick = () => arcBoard($("#arc-board"), id);
    ARC.cur = { id, phase: "title" };
  }
  function start() {
    ARC.stop(); addK(-1);
    scr().innerHTML = `<div class="arc-stage" id="arcstage"></div>`;
    const stage = $("#arcstage"); let done = false;
    const api = arcApi(g, stage, (score, detail) => { if (done) return; done = true; JUICE.sfx("win"); ARC.stop(); finish(score, detail) });
    ARC.cur = { id, phase: "play", api };
    try { const stop = g.play(api); if (typeof stop === "function") ARC._clean.push(stop); } catch (e) { console.error(e); stage.innerHTML = "<div class='arc-title'>This game crashed. Classic. <a href='#/arcade'>Back</a></div>"; }
    ARC.cur = { id, phase: "play", api };
  }
  function finish(score, detail) {
    const prev = ARC.hi(id), isHi = score > prev; if (isHi) LS.set("arc_hi_" + id, score);
    const pl = ARC.played(); if (!pl.includes(id)) { pl.push(id); LS.set("arc_played", pl) }
    stat("arcade"); trophy("arc_" + id); const rk = ARC.rank(g, score);
    if (rk === g.ranks[g.ranks.length - 1][1]) trophy("arc_" + id + "_top");
    if (detail.special && TROPHIES["arc_" + id + "_" + detail.special]) trophy("arc_" + id + "_" + detail.special);
    if (ARC.order.slice(0, 8).every(k => pl.includes(k))) trophy("arcrat");
    addK(Math.min(200, Math.floor(score / 20)));
    ARC.cur = { id, phase: "end", score, rank: rk };
    scr().innerHTML = `<div class="arc-end"><div class="arc-over">GAME OVER</div><div class="arc-score">${score}</div>${isHi ? '<div class="arc-newhi">★ NEW HI-SCORE ★</div>' : `<div class="arc-hi">HI-SCORE ${prev}</div>`}
 ${detail.line ? `<div class="arc-line">${esc(detail.line)}</div>` : ""}<div class="arc-rank">RANK: <b>${esc(rk)}</b></div>
 <div class="arc-lesson">💡 <b>the real lesson:</b> ${esc(g.lesson)}</div>
 <div class="arc-btns"><button class="arc-btn" id="arc-again">↻ REPLAY</button><button class="arc-btn ghost" id="arc-share">↗ Share to r/${esc(g.sub)}</button><a class="arc-btn ghost" href="#/arcade">🕹️ ARCADE</a></div>
 <div class="arc-sub" id="arc-sub"></div><div id="arc-board"></div></div>`;
    $("#arc-again").onclick = start;
    $("#arc-share").onclick = () => arcShare(g, score, rk, detail);
    arcSubmitUI($("#arc-sub"), id, score, () => arcBoard($("#arc-board"), id));
  }
}

function arcShare(g, score, rk, detail) {
  const sub = SUBS[g.sub] ? g.sub : "buildthisbullshit";
  $("#ps").value = sub;
  $("#pt").value = `I scored ${score} in ${g.t} and got the rank “${rk}”`;
  $("#pb").value = `${g.e} ${g.t} in the Bullshit Arcade${detail && detail.line ? " (" + detail.line + ")" : ""}.\nRank: ${rk}.\nThe real lesson: ${g.lesson}\nBeat me: ${location.origin}/#/arcade/${g.id}`;
  $("#pnote").innerHTML = BOB.me ? "✅ This is a <b>real</b> post." : "🔒 Not signed in: stored in your own browser only.";
  $("#modal").classList.add("show");
}

/* ---------- leaderboard UI ---------- */
function arcSubmitUI(host, id, score, after) {
  if (score < 1) { host.innerHTML = ""; after(); return }
  const me = BOB.me, saved = (LS.get("arc_name", "") || "").toUpperCase().slice(0, 3);
  host.innerHTML = `<div class="arc-subbox">${me ? `Submit as <b>u/${esc(me.name)}</b>` : `Arcade name (3 letters) <input id="arc-nm" maxlength="3" value="${esc(saved)}" autocomplete="off" autocapitalize="characters" placeholder="AAA">`} <button class="arc-btn small" id="arc-send">🏆 Submit score</button><span id="arc-msg" class="arc-msg"></span></div>`;
  after();
  $("#arc-send").onclick = async () => {
    const nm = me ? undefined : ($("#arc-nm").value || "").toUpperCase().trim(), msg = $("#arc-msg");
    if (!me && !/^[A-Z0-9]{3}$/.test(nm)) { msg.textContent = " 3 letters or digits, please."; return }
    $("#arc-send").disabled = true;
    try { const r = await BOB.api("POST", "/api/arcade/score", { game: id, score, name: nm }); if (!me) LS.set("arc_name", nm); trophy("arcboard"); host.innerHTML = `<div class="arc-subbox">✅ Submitted as <b>${esc(r.name)}</b>.</div>`; arcBoard($("#arc-board"), id) }
    catch (e) { msg.textContent = " " + e.message; $("#arc-send").disabled = false }
  };
}
async function arcBoard(host, id) {
  if (!host) return; host.innerHTML = `<div class="arc-board"><div class="arc-bh">🏆 TOP 20 — loading…</div></div>`;
  let d; try { d = await BOB.api("GET", "/api/arcade/top?game=" + encodeURIComponent(id)) } catch (e) { host.innerHTML = `<div class="arc-board"><div class="arc-bh">🏆 TOP 20</div><div class="arc-empty">Leaderboard offline: ${esc(e.message)}</div></div>`; return }
  const draw = which => {
    const rows = d[which];
    host.innerHTML = `<div class="arc-board"><div class="arc-bh">🏆 TOP 20 <span><button class="arc-tab${which === "daily" ? " on" : ""}" data-w="daily">TODAY</button><button class="arc-tab${which === "all" ? " on" : ""}" data-w="all">ALL-TIME</button></span></div>${rows.length ? `<ol>${rows.map((r, i) => `<li><span class="n">${i + 1}.</span> <span class="nm">${r.member ? "👤 " : ""}${esc(r.name)}</span><span class="sc">${r.score}</span></li>`).join("")}</ol>` : '<div class="arc-empty">Nobody yet. Be the first idiot on the board.</div>'}</div>`;
    host.querySelectorAll(".arc-tab").forEach(b => b.onclick = () => draw(b.dataset.w));
  };
  draw(d.daily.length ? "daily" : "all");
}

/* ---------- hub ---------- */
function viewArcade() {
  ARC.stop(); document.title = "🕹️ Bullshit Arcade · bunchofbullshit"; stat("arcadehub");
  const coins = LS.get("arc_coins", 0), pl = ARC.played();
  app.innerHTML = `<div class="arc"><div class="arc-hub"><div class="arc-neon">🕹️ BULLSHIT ARCADE</div><div class="arc-sub2">8 games + 1 bonus. 1–3 minutes each. Every one hides a real hardware lesson. Mostly.</div>
 <div class="arc-coinbar"><button class="arc-btn small" id="arc-coin">🪙 INSERT COIN</button> <span>coins: <b id="arc-coins">${coins}</b> · coins do nothing · karma is debited</span> <button class="arc-mini" id="arc-snd" title="Sound (off by default)">${JUICE.on ? "🔊" : "🔇"}</button></div>
 <div class="arc-cabs">${ARC.order.map(id => { const g = ARC.games[id]; return `<a class="arc-cab" href="#/arcade/${id}" style="--c:${g.c}"><div class="arc-cab-top">${g.e}</div><div class="arc-cab-t">${esc(g.t)}</div><div class="arc-cab-d">${esc(g.tag)}</div><div class="arc-cab-s">HI <b>${ARC.hi(id)}</b> · WORLD <b data-w="${id}">…</b></div>${pl.includes(id) ? '<div class="arc-cab-p">✓ played</div>' : ""}</a>` }).join("")}</div>
 <div class="arc-rat">🐀 Arcade Rat: ${ARC.order.slice(0, 8).filter(k => pl.includes(k)).length}/8 played ${TR.arcrat ? "· badge unlocked" : ""}</div><div class="arc-note">Scores: logged-in members use their username; guests pick 3 letters. Tops are shared across the site. Be nice to the board.</div></div></div>`;
  setSide("");
  $("#arc-snd").onclick = () => { $("#arc-snd").textContent = JUICE.toggle() ? "🔊" : "🔇" };
  $("#arc-coin").onclick = () => { const n = LS.get("arc_coins", 0) + 1; LS.set("arc_coins", n); $("#arc-coins").textContent = n; addK(-3); trophy("arccoin"); JUICE.sfx("coin"); toast("🪙 Coin accepted. −3 karma. It was a button, not a coin.") };
  BOB.api("GET", "/api/arcade/best").then(d => { (d.best || []).forEach(b => { const e = document.querySelector(`[data-w="${b.game}"]`); if (e) e.textContent = b.score + " " + b.name }); document.querySelectorAll("[data-w]").forEach(e => { if (e.textContent === "…") e.textContent = "—" }) }).catch(() => { document.querySelectorAll("[data-w]").forEach(e => e.textContent = "—") });
}
function arcBox() { const n = ARC.played().filter(k => ARC.order.slice(0, 8).includes(k)).length; return `<div class="box"><h3 style="background:#7b2ff7">🕹️ Bullshit Arcade</h3><div>8 tiny games, each with a real hardware lesson.<br><span class="meta">${n}/8 played</span><p><a href="#/arcade">Insert coin →</a></p></div></div>` }
function arcRoute(seg) { if (seg[1]) return arcShell(seg[1]); return viewArcade() }
