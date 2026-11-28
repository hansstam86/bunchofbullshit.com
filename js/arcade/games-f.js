/* Arcade games 12–14 (round 17): parodies of three real games from The Hardest Lessons.
   Hold the Gate (turnstile at Futian), Three Plates (of hotpot), Read the Line (at the canteen). */

/* ============ 12. HOLD THE GATE (the turnstile at Futian) ============ */
ARC.reg({
  id: "turnstile", e: "🚇", t: "Hold the Gate (Futian Turnstile)", c: "#0b6e4f", sub: "gamesoftheline",
  tag: "The gate is a turnstile. The queue is long. The evidence is mixed.",
  how: "Each card is a deliverable at the gate. ◀ HOLD (A / ←) when evidence is missing, PASS ▶ (D / →) when it's attached. 45 seconds. Pressure rises every hold; the sponsor storms in at 100%.",
  lesson: "Hold the gate when the evidence says not yet: but don't hold it for fun. The cost of passing an open issue is paid later, at 5–10× per phase (HHL ch. 1). Pass what has evidence, hold what doesn't, and decide per item.",
  ranks: [[0, "Turnstile Tourist"], [200, "Monthly-Pass Holder"], [450, "Gate Warden"], [700, "Evidence Enforcer"], [950, "The Gate Holds"]],
  special: { clean: ["Zero Debt", "Finished without passing a single open issue."] },
  play(api) {
    const J = api.J, st = { t: 45, score: 0, press: 15, debt: 0, held: 0, passed: 0, wrong: 0, over: false, cur: null, n: 0 };
    const GOOD = [["🌡️", "Thermal results: attached"], ["📐", "Tolerance stack: signed"], ["🧪", "Cert pre-scan: passed (report #4412)"], ["🔩", "Tooling drawing: rev C, reviewed"], ["📋", "Fixture validated on golden sample"], ["🔋", "Battery UN 38.3 report: attached"], ["📊", "Yield: first-pass AND final, both"], ["📦", "Pack-out photo with scale"], ["🔌", "Interface owner named: Anna"], ["📅", "Lab slot booked for the 14th"], ["📝", "Requirement has number, unit, method, pass line"], ["🧰", "Test limits agreed with the factory"]];
    const BAD = [["🌡️", "Thermal results: 'next week'"], ["📐", "Tolerance stack: 'it'll fit'"], ["🧪", "Cert: 'we think it's fine'"], ["🔩", "Tooling: 'basically released'"], ["📋", "Fixture: 'validated' (by vibes)"], ["🔋", "Battery report: 'supplier says OK'"], ["📊", "Yield: final only ('retested')"], ["📦", "Pack-out: 'nice box'"], ["🔌", "Interface owner: team"], ["📅", "Lab slot: 3rd of Never"], ["📝", "Requirement: 'battery: yes'"], ["🧰", "Test limits: 'we'll see'"], ["🧯", "Open issue ×14, owner TBD"], ["🎙️", "PRD: a voice message"]];
    api.stage.innerHTML = `<div class="arc-hud" id="tsh"></div><div class="r17ts"><div class="r17tscard" id="tscard"></div><div class="arc-meter" style="width:min(100%,420px)" title="sponsor pressure"><i id="tspress" style="background:#ff4b4b;width:0"></i></div><div class="r17tsbtns"><button class="arc-btn" id="tshold">◀ HOLD</button><button class="arc-btn ghost" id="tspass">PASS ▶</button></div><div class="arc-note" id="tslog" style="min-height:2.4em;text-align:center"></div></div>`;
    const hud = api.stage.querySelector("#tsh"), card = api.stage.querySelector("#tscard"), log = api.stage.querySelector("#tslog");
    const draw = () => { hud.innerHTML = `<span>⏱ ${Math.ceil(st.t)}s</span><span>⭐ ${st.score}</span><span>✋ ${st.held}</span><span>🧾 debt ${st.debt}</span>`; api.stage.querySelector("#tspress").style.width = Math.min(100, st.press) + "%" };
    function next() { const good = Math.random() < .5; const it = pickA(good ? GOOD : BAD); st.cur = { good, e: it[0], t: it[1] }; st.n++; card.innerHTML = `<div class="r17tsE">${it[0]}</div><div class="r17tsT">${it[1]}</div>`; card.className = "r17tscard in" }
    function end(line) { if (st.over) return; st.over = true; const sc = Math.max(0, st.score - st.debt * 20); api.timeout(() => api.end(sc, { line: line + ` Debt: ${st.debt}.`, special: st.debt === 0 && st.passed > 3 ? "clean" : undefined }), 350) }
    function decide(hold) {
      if (st.over || !st.cur) return; const c = st.cur;
      if (hold && !c.good) { st.score += 25; st.press += 4; st.held++; J.sfx("good"); log.textContent = "✋ Held. Correct. The queue sighs."; }
      else if (hold && c.good) { st.score = Math.max(0, st.score - 10); st.press += 14; J.sfx("bad"); log.textContent = "✋ Held a good one. The evidence was attached. The queue is annoyed." }
      else if (!hold && c.good) { st.score += 20; st.press = Math.max(0, st.press - 6); st.passed++; J.sfx("hit"); log.textContent = "✔ Passed. Evidence on file." }
      else { st.debt++; st.score += 5; st.press = Math.max(0, st.press - 8); st.passed++; J.sfx("bad"); J.shake(api.stage, 3); log.textContent = "⚠️ Passed an open issue. It will be 5–10× more expensive in the next phase." }
      draw(); if (st.press >= 100) { end("The sponsor stormed in. The gate opened itself."); return } next()
    }
    api.key(k => { if (k === "ArrowLeft" || k === "a" || k === "A") decide(true); else if (k === "ArrowRight" || k === "d" || k === "D") decide(false) });
    api.stage.querySelector("#tshold").onclick = () => decide(true); api.stage.querySelector("#tspass").onclick = () => decide(false);
    api.interval(() => { if (st.over) return; st.t -= .25; st.press += .35; if (st.t <= 0) { st.t = 0; end("Time. The gate was a turnstile the whole time.") } else if (st.press >= 100) end("The sponsor stormed in."); draw() }, 250);
    next(); draw();
  }
});

/* ============ 13. THREE PLATES (of hotpot) ============ */
ARC.reg({
  id: "hotpot", e: "🍲", t: "Three Plates (of hotpot)", c: "#c1121f", sub: "gamesoftheline",
  tag: "Looks like. Works like. Feels like. Keep all three spinning.",
  how: "Three plates wobble. Tap a plate (or press 1 / 2 / 3) to steady it before it falls. Catch it between 60 and 90 for a bonus. 45 seconds, 3 lives.",
  lesson: "A prototype answers one question; a programme asks three at once (looks like, works like, feels like). Check each regularly: one plate at a time, before it falls, because late saves cost more (HHL ch. 2).",
  ranks: [[0, "Dropped The Lamb"], [180, "Hotpot Beginner"], [380, "Three-Plate Juggler"], [600, "Lazy Susan"], [820, "Plates Of Steel"]],
  special: { perfect: ["All Plates Home", "Finished with all three lives."] },
  play(api) {
    const J = api.J, W = 360, H = 540, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const PL = [{ n: "LOOKS LIKE", e: "🥩", x: 70, w: 20, v: 9, cd: 0 }, { n: "WORKS LIKE", e: "🥬", x: 180, w: 40, v: 11, cd: 0 }, { n: "FEELS LIKE", e: "🍜", x: 290, w: 10, v: 8, cd: 0 }];
    const st = { t: 45, lives: 3, score: 0, steady: 0, over: false, drop: 0 };
    function tap(i) { if (st.over) return; const p = PL[i]; if (p.cd > 0) return; p.cd = .22; const bonus = p.w >= 60 && p.w < 92; st.steady++; st.score += bonus ? 22 : 8; J.sfx(bonus ? "win" : "hit"); P.text(p.x, 360, bonus ? "CLOSE SAVE +22" : "+8", bonus ? "#5dff8a" : "#ffe14a", bonus ? 14 : 13); P.burst(p.x, 380, bonus ? 9 : 4, ["#fff", "#ffd400"], 90); p.w = Math.max(0, p.w - (bonus ? 70 : 45)) }
    api.key(k => { if (k === "1" || k === "ArrowLeft") tap(0); else if (k === "2" || k === "ArrowDown") tap(1); else if (k === "3" || k === "ArrowRight") tap(2) });
    cv.c.addEventListener("pointerdown", e => { const p = cv.loc(e); let b = 0, bd = 1e9; PL.forEach((q, i) => { const d = Math.abs(q.x - p.x); if (d < bd) { bd = d; b = i } }); tap(b) });
    function finish(line) { if (st.over) return; st.over = true; const sc = Math.round(st.score + (45 - Math.max(0, st.t)) * 4 + st.lives * 40); api.timeout(() => api.end(sc, { line, special: st.lives === 3 && st.t <= 0 ? "perfect" : undefined }), 400) }
    api.loop(dt => {
      if (!st.over) {
        st.t -= dt; const prog = 1 - st.t / 45;
        for (const p of PL) { p.cd = Math.max(0, p.cd - dt); p.w += (p.v + prog * 8 + Math.sin(st.t * 3 + p.x) * 3) * dt; if (p.w >= 100) { st.lives--; p.w = 28; st.drop = .4; J.sfx("bad"); J.shake(api.stage, 8); J.flash(api.stage, "#ff0000"); P.text(p.x, 300, "CRASH! " + p.e, "#ff4b4b", 18); P.burst(p.x, 330, 14, ["#fff", "#c1121f", "#e0e0e0"], 140) } }
        if (st.lives <= 0) finish("Dropped all three plates. The lamb never forgave you.");
        else if (st.t <= 0) { st.t = 0; finish(`Three plates, still spinning. ${st.steady} saves.`) }
      }
      st.drop = Math.max(0, st.drop - dt); P.update(dt);
      g.fillStyle = "#2a0a0a"; g.fillRect(0, 0, W, H); g.fillStyle = "#3d1111"; g.fillRect(0, 380, W, 160); g.fillStyle = "#5a1a1a"; g.fillRect(0, 380, W, 4);
      g.textAlign = "center"; g.textBaseline = "middle";
      for (const p of PL) {
        const k = p.w / 100, wob = Math.sin(performance.now() / (90 - k * 50)) * k * 16;
        g.save(); g.translate(p.x, 250); g.rotate(wob * Math.PI / 180);
        g.fillStyle = k > .8 ? "#fff1f1" : "#f5f5f0"; g.beginPath(); g.ellipse(0, 0, 54, 16, 0, 0, 6.3); g.fill(); g.strokeStyle = k > .8 ? "#ff4b4b" : "#aaa"; g.lineWidth = 2; g.stroke();
        g.font = "34px serif"; g.fillText(p.e, 0, -18); g.restore();
        g.fillStyle = "#000"; g.fillRect(p.x - 40, 400, 80, 10); g.fillStyle = k < .6 ? "#5dff8a" : k < .85 ? "#ffd400" : "#ff4b4b"; g.fillRect(p.x - 40, 400, 80 * Math.min(1, k), 10);
        g.fillStyle = "#ffe7e7"; g.font = "700 11px sans-serif"; g.fillText(p.n, p.x, 424); g.fillStyle = "#d7a1a1"; g.fillText(["1", "2", "3"][PL.indexOf(p)] + " · tap", p.x, 442)
      }
      g.fillStyle = "#ffe7e7"; g.font = "700 12px sans-serif"; g.fillText("Steam: sort of. Plates: three. Chopsticks: two.", W / 2, 500);
      P.draw(g);
    });
    api.interval(() => api.hud(`<span>⏱ ${Math.max(0, st.t).toFixed(0)}s</span><span>⭐ ${st.score}</span><span>❤️ ${"♥".repeat(Math.max(0, st.lives))}</span>`), 150);
    api.hud(`<span>⏱ 45s</span><span>⭐ 0</span><span>❤️ ♥♥♥</span>`);
    api.dbg.st = st;
  }
});

/* ============ 14. READ THE LINE (at the canteen) ============ */
ARC.reg({
  id: "canteenline", e: "🍚", t: "Read the Line (at the Canteen)", c: "#f4a300", sub: "gamesoftheline",
  tag: "The canteen quotes 600 people an hour. One station says no.",
  how: "10 rounds, 8 seconds each. Tap the station that is the real bottleneck: a big pile in front and almost nothing after. Beware decoys: a pile in front AND behind means the problem is downstream.",
  lesson: "Quoted capacity is a design-day story. Real capacity is the slowest station's measured cycle. The pile in front of a station with nothing behind it marks the bottleneck (HFL ch. 7). Read the pile before you read the report.",
  ranks: [[0, "Queue Tourist"], [250, "Tray Taster"], [500, "Soup Seeker"], [750, "Pile Reader"], [950, "It's Always The Soup"]],
  special: { flawless: ["It Was The Soup", "10 / 10 bottlenecks found."] },
  play(api) {
    const J = api.J, NAMES = [["🍽️", "Trays"], ["🍚", "Rice"], ["🍖", "Meat"], ["🥬", "Veg"], ["🍲", "Soup"], ["💳", "Pay"]];
    const st = { r: 0, score: 0, ok: 0, t: 8, over: false, cur: null };
    api.stage.innerHTML = `<div class="arc-hud" id="clh"></div><div class="r17cl"><div class="arc-note" id="clq" style="text-align:center"></div><div class="r17clrow" id="clrow"></div><div class="arc-note" id="clmsg" style="text-align:center;min-height:2.6em"></div></div>`;
    const hud = api.stage.querySelector("#clh"), row = api.stage.querySelector("#clrow"), msg = api.stage.querySelector("#clmsg"), q = api.stage.querySelector("#clq");
    const people = n => "🧍".repeat(Math.min(n, 12));
    const draw = () => { hud.innerHTML = `<span>🍽️ ${st.r}/10</span><span>⏱ ${Math.ceil(st.t)}s</span><span>⭐ ${st.score}</span><span>✅ ${st.ok}</span>` };
    function round() {
      st.r++; st.t = 8; const idx = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5).slice(0, 5); const b = Math.floor(Math.random() * 5), dec = (b + 1 + Math.floor(Math.random() * 4)) % 5;
      const sts = idx.map((n, i) => i === b ? { n, f: 9 + Math.floor(Math.random() * 4), a: Math.floor(Math.random() * 2), bn: true } : i === dec ? { n, f: 6 + Math.floor(Math.random() * 3), a: 6 + Math.floor(Math.random() * 3) } : { n, f: 1 + Math.floor(Math.random() * 4), a: 1 + Math.floor(Math.random() * 4) });
      st.cur = { sts, b }; q.textContent = `Round ${st.r}: the canteen quotes ${[600, 540, 720, 480][st.r % 4]} people an hour. Which station is the real bottleneck?`;
      row.innerHTML = sts.map((s, i) => `<button class="r17st" data-i="${i}"><div class="r17stn">${NAMES[s.n][0]} ${NAMES[s.n][1]}</div><div class="r17stq"><span class="meta">in front</span><div>${people(s.f)}</div></div><div class="r17stq"><span class="meta">after</span><div>${s.a ? people(s.a) : "—"}</div></div></button>`).join("");
      row.querySelectorAll("[data-i]").forEach(el => el.onclick = () => pick(+el.dataset.i)); msg.textContent = ""; draw();
    }
    function pick(i) {
      if (st.over || !st.cur) return; const c = st.cur, ok = i === c.b, nm = NAMES[c.sts[c.b].n][1]; st.cur = null;
      if (ok) { st.ok++; const sc = 70 + Math.round(st.t * 6); st.score += sc; J.sfx("win"); msg.textContent = `✔ ${nm} it is. +${sc}. ${nm === "Soup" ? "It's always the soup." : "A pile before, nothing after."}` }
      else { J.sfx("bad"); J.shake(api.stage, 4); st.score = Math.max(0, st.score - 20); msg.textContent = `✖ It was ${nm}: big pile in front, nothing behind. That's the bottleneck.` }
      draw(); api.timeout(() => { if (st.r >= 10) end(); else round() }, 900)
    }
    function end() { if (st.over) return; st.over = true; api.timeout(() => api.end(st.score, { line: `${st.ok}/10 bottlenecks found`, special: st.ok === 10 ? "flawless" : undefined }), 200) }
    api.interval(() => { if (st.over || !st.cur) return; st.t -= .25; if (st.t <= 0) { const nm = NAMES[st.cur.sts[st.cur.b].n][1]; st.cur = null; st.score = Math.max(0, st.score - 20); msg.textContent = `⏱ Time. It was ${nm}. The line did not wait.`; J.sfx("bad"); draw(); api.timeout(() => { if (st.r >= 10) end(); else round() }, 900) } draw() }, 250);
    round();
  }
});
