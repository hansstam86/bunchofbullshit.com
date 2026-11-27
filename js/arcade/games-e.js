/* Arcade game 11: Ruggedness Test (the pocket guide survives the market) */
ARC.reg({
  id: "rugged", e: "📕", t: "Ruggedness Test", c: "#c1121f", sub: "dogearedguide",
  tag: "Your pocket guide. 45 seconds in the market. 20 pages. Don't lose them.",
  how: "Move ◀ ▶ / A D (or drag on the screen) to dodge: ☕ coffee, 💧 rain, 👍 auntie thumb, 🍜 noodles, 🛵 scooter. Catch 🧴 laminate (4 s shield) and 📌 tape (+2 pages). Survive 45 seconds.",
  lesson: "Make it rugged for the real use case: a market guide faces coffee, rain and thumbs. Test the product (and the PRD) against the actual environment, not the clean desk.",
  ranks: [[0, "Soggy Pamphlet"], [250, "Dog-eared Leaflet"], [550, "Coffee-Stained Regular"], [850, "Laminated Veteran"], [1150, "14 Trips, Still Readable"]],
  special: { pristine: ["Pristine Spine", "Finished with all 20 pages. A miracle. A laminated miracle."] },
  play(api) {
    const J = api.J, W = 360, H = 540, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const st = { t: 45, pages: 20, x: 180, tx: 180, shield: 0, pick: 0, hit: 0, over: false, score: 0, obs: [], acc: 0 };
    const HZ = [["☕", 3, "COFFEE −3"], ["💧", 1, "RAIN −1"], ["💧", 1, "RAIN −1"], ["👍", 2, "THUMB −2"], ["🍜", 2, "NOODLES −2"], ["🛵", 4, "SCOOTER −4"]];
    api.key(k => { if (k === "ArrowLeft" || k === "a" || k === "A") st.tx = Math.max(30, st.tx - 70); else if (k === "ArrowRight" || k === "d" || k === "D") st.tx = Math.min(W - 30, st.tx + 70) });
    const mv = e => { const p = cv.loc(e); st.tx = Math.max(30, Math.min(W - 30, p.x)) };
    cv.c.addEventListener("pointerdown", mv); cv.c.addEventListener("pointermove", e => { if (e.buttons || e.pointerType === "touch") mv(e) });
    function finish(line) { if (st.over) return; st.over = true; const el = 45 - Math.max(0, st.t); st.score = Math.round(el * 12 + st.pages * 25 + st.pick * 30); api.timeout(() => api.end(st.score, { line, special: st.pages >= 20 && st.t <= 0 ? "pristine" : undefined }), 600) }
    api.loop(dt => {
      if (!st.over) {
        st.t -= dt; st.shield = Math.max(0, st.shield - dt); st.acc -= dt; st.x += (st.tx - st.x) * Math.min(1, dt * 12);
        const prog = 1 - st.t / 45;
        if (st.acc <= 0) { st.acc = .55 - .25 * prog; const r = Math.random(); if (r < .1) st.obs.push({ x: 30 + Math.random() * 300, y: -20, k: "lam", v: 170 }); else if (r < .2) st.obs.push({ x: 30 + Math.random() * 300, y: -20, k: "tape", v: 160 }); else { const h = HZ[Math.floor(Math.random() * HZ.length)]; st.obs.push({ x: 30 + Math.random() * 300, y: -20, k: "hz", e: h[0], d: h[1], tx: h[2], v: 150 + prog * 120 + Math.random() * 40 }) } }
        for (const o of st.obs) { o.y += o.v * dt; if (o.done) continue;
          if (o.y > 450 && o.y < 505 && Math.abs(o.x - st.x) < 36) { o.done = true;
            if (o.k === "lam") { st.shield = 4; st.pick++; J.sfx("win"); P.text(st.x, 440, "🧴 LAMINATED!", "#5dff8a", 16) }
            else if (o.k === "tape") { st.pages = Math.min(20, st.pages + 2); st.pick++; J.sfx("good"); P.text(st.x, 440, "📌 +2 pages", "#ffe14a") }
            else if (st.shield > 0) { J.sfx("hit"); P.text(st.x, 440, "BLOCKED", "#5dff8a") }
            else { st.pages -= o.d; st.hit++; J.sfx("bad"); J.shake(api.stage, 5); P.text(st.x, 440, o.tx, "#ff4b4b", 16); P.burst(st.x, 470, 8, ["#6f4e37", "#fff"], 90) } } }
        st.obs = st.obs.filter(o => o.y < H + 30 && !o.done);
        if (st.pages <= 0) { st.pages = 0; finish("Pages gone after " + Math.round(45 - st.t) + " s. The auntie borrowed the cover.") }
        else if (st.t <= 0) { st.t = 0; finish(`Survived the market with ${st.pages} pages${st.pages >= 20 ? " (pristine!)" : ""}.`) }
      }
      P.update(dt);
      g.fillStyle = "#f1e9d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#e0d4ba"; for (let i = 0; i < 12; i++) g.fillRect(0, i * 46 + 6, W, 2);
      g.textAlign = "center"; g.textBaseline = "middle"; g.font = "30px serif";
      for (const o of st.obs) g.fillText(o.k === "lam" ? "🧴" : o.k === "tape" ? "📌" : o.e, o.x, o.y);
      if (st.shield > 0) { g.strokeStyle = "rgba(93,255,138,.8)"; g.lineWidth = 4; g.beginPath(); g.arc(st.x, 480, 40, 0, 6.3); g.stroke() }
      g.font = "46px serif"; g.fillText("📕", st.x, 480);
      g.fillStyle = "#c1121f"; g.fillRect(14, 520, 332 * (st.pages / 20), 8); g.strokeStyle = "#333"; g.lineWidth = 1; g.strokeRect(14, 520, 332, 8);
      P.draw(g);
    });
    api.interval(() => api.hud(`<span>⏱ ${Math.max(0, st.t).toFixed(0)}s</span><span>📄 ${st.pages}/20</span><span>🧴 ${st.shield > 0 ? st.shield.toFixed(1) + "s" : "–"}</span>`), 150);
    api.hud(`<span>⏱ 45s</span><span>📄 20/20</span><span>🧴 –</span>`);
    api.dbg.st = st;
  }
});
