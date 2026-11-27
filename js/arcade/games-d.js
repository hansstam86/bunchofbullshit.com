/* Arcade game 10: Shenzhen North Sprint */
ARC.reg({
  id: "northsprint", e: "🚄", t: "Shenzhen North Sprint", c: "#ef476f", sub: "sznorth",
  tag: "You arrived 40 minutes early. The train leaves in 60 seconds. The platform is 3 km away.",
  how: "Run up the station. ◀ ▶ / A D (or tap the left / right half) to change lanes, ▲ / SPACE to jump a luggage trolley. Pick the gate with the green arrow: red 'wrong side' arrows are traps. Collect ⏱ coffee for time. Reach the platform before the doors close.",
  lesson: "Arriving early doesn't help if you don't know the route. Walk the path before the day it matters: the distance from 'I'm here' to 'I'm done' is the hidden lead time in every project.",
  ranks: [[0, "Missed It By A Mile"], [700, "Missed It By A Platform"], [1700, "Boarded At The Last Second"], [2800, "Knows Which Escalator Works"], [3800, "Lives At Shenzhen North"]],
  special: { calm: ["Never Wrong Side", "Reached the platform without ever taking a wrong-side gate."] },
  play(api) {
    const J = api.J, W = 360, H = 540, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const LN = [90, 180, 270], st = { t: 60, dist: 0, goal: 3000, lane: 1, tx: 180, x: 180, y: 450, vy: 0, jump: 0, over: false, score: 0, spd: 150, wrong: 0, obs: [], nextRow: 380, flash: 0, coffee: 0 };
    const rnd = Math.random;
    function row() {
      const y = -40, kind = rnd();
      if (kind < .38) { const gi = Math.floor(rnd() * 3); for (let i = 0; i < 3; i++) st.obs.push({ y, x: LN[i], k: i === gi ? "good" : "bad", w: 74 }) }
      else if (kind < .6) { const li = Math.floor(rnd() * 3); st.obs.push({ y, x: LN[li], k: "trolley", w: 70 }) }
      else if (kind < .7) st.obs.push({ y, x: LN[Math.floor(rnd() * 3)], k: "coffee", w: 40 });
      else if (kind < .82) { const li = Math.floor(rnd() * 3); st.obs.push({ y, x: LN[li], k: "crowd", w: 70 }) }
    }
    const move = d => { if (!st.over) { st.lane = Math.max(0, Math.min(2, st.lane + d)); st.tx = LN[st.lane]; J.sfx("tick") } };
    const jump = () => { if (!st.over && st.jump <= 0) { st.jump = .55; J.sfx("flap") } };
    api.key(k => { if (k === "ArrowLeft" || k === "a" || k === "A") move(-1); else if (k === "ArrowRight" || k === "d" || k === "D") move(1); else if (k === "ArrowUp" || k === " " || k === "w") jump() });
    cv.c.addEventListener("pointerdown", e => { const p = cv.loc(e); if (p.y < H * .35) jump(); else move(p.x < W / 2 ? -1 : 1) });
    function finish(ok, line) { if (st.over) return; st.over = true; const bonus = ok ? Math.round(st.t * 60) + (st.wrong === 0 ? 400 : 0) : 0; st.score = Math.round(st.dist * .6 + bonus); api.timeout(() => api.end(st.score, { line, special: ok && st.wrong === 0 ? "calm" : undefined }), 700) }
    api.loop(dt => {
      if (!st.over) {
        st.t -= dt; st.spd = 150 + st.dist / st.goal * 140; st.dist += st.spd * dt * .55; st.x += (st.tx - st.x) * Math.min(1, dt * 14); if (st.jump > 0) st.jump -= dt;
        st.nextRow += st.spd * dt; if (st.nextRow >= 150) { st.nextRow = 0; row() }
        for (const o of st.obs) o.y += st.spd * dt;
        for (const o of st.obs) { if (o.done) continue; if (o.y > st.y - 28 && o.y < st.y + 22 && Math.abs(o.x - st.x) < o.w * .5) {
          o.done = true;
          if (o.k === "trolley") { if (st.jump > 0) { st.dist += 30; P.text(st.x, st.y - 40, "HOP!", "#5dff8a") } else { st.spd *= .5; st.dist -= 60; st.t -= 3; J.sfx("bad"); J.shake(api.stage, 5); P.text(st.x, st.y - 40, "TROLLEY −3s", "#ff4b4b") } }
          else if (o.k === "crowd") { st.dist -= 50; st.t -= 2; J.sfx("bad"); P.text(st.x, st.y - 40, "CROWD −2s", "#ff4b4b") }
          else if (o.k === "coffee") { st.t += 4; J.sfx("win"); P.text(st.x, st.y - 40, "☕ +4s", "#ffe14a"); P.burst(st.x, st.y, 10, ["#ffe14a", "#fff"], 120) }
          else if (o.k === "bad") { st.wrong++; st.dist -= 220; st.t -= 5; J.sfx("bad"); J.shake(api.stage, 8); J.flash(api.stage, "#ff0000"); P.text(st.x, st.y - 40, "WRONG SIDE! −220 m", "#ff4b4b", 18) }
          else if (o.k === "good") { st.dist += 40; J.sfx("hit"); P.text(st.x, st.y - 40, "GATE ✔", "#5dff8a") } } }
        st.obs = st.obs.filter(o => o.y < H + 60);
        if (st.dist >= st.goal) finish(true, `Reached the platform with ${Math.ceil(Math.max(0, st.t))} s to spare${st.wrong ? ` · ${st.wrong} wrong-side trap${st.wrong > 1 ? "s" : ""}` : " · no wrong-side gates"}`);
        else if (st.t <= 0) { st.t = 0; finish(false, `The doors closed ${Math.max(0, Math.round(st.goal - st.dist))} m in front of you. The train waved.`) }
      }
      P.update(dt);
      g.fillStyle = "#e9eef3"; g.fillRect(0, 0, W, H); g.fillStyle = "#cfd8e0"; for (let i = 0; i < 16; i++) { const yy = ((i * 60 + st.dist * 2) % (H + 60)) - 30; g.fillRect(0, yy, W, 2) }
      g.fillStyle = "#b5c2cc"; for (const x of [45, 135, 225, 315]) g.fillRect(x - 1, 0, 2, H);
      g.font = "12px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      for (const o of st.obs) {
        if (o.k === "good") { g.fillStyle = "#2a9d8f"; g.fillRect(o.x - 34, o.y - 18, 68, 36); g.fillStyle = "#fff"; g.font = "bold 20px sans-serif"; g.fillText("→ ✔", o.x, o.y) }
        else if (o.k === "bad") { g.fillStyle = "#c1121f"; g.fillRect(o.x - 34, o.y - 18, 68, 36); g.fillStyle = "#fff"; g.font = "bold 20px sans-serif"; g.fillText("← →", o.x, o.y) }
        else { g.font = "34px serif"; g.fillText(o.k === "trolley" ? "🛒" : o.k === "coffee" ? "☕" : "🧍🧍", o.x, o.y) }
      }
      g.font = "34px serif"; const jy = st.jump > 0 ? -22 * Math.sin((.55 - st.jump) / .55 * 3.14) : 0; g.fillText("🏃", st.x, st.y + jy); g.font = "13px sans-serif"; g.fillStyle = "#333"; g.fillText("🧳", st.x + 22, st.y + 8 + jy);
      const pr = Math.min(1, st.dist / st.goal); g.fillStyle = "#adb5bd"; g.fillRect(W - 14, 20, 6, 480); g.fillStyle = "#ef476f"; g.fillRect(W - 14, 500 - 480 * pr, 6, 480 * pr); g.font = "18px serif"; g.fillText("🚄", W - 11, 14);
      P.draw(g);
    });
    api.interval(() => api.hud(`<span>⏱ ${Math.max(0, st.t).toFixed(0)}s</span><span>📏 ${Math.max(0, Math.round(st.goal - st.dist))} m to platform</span><span>⚠️ wrong sides ${st.wrong}</span>`), 150);
    api.hud(`<span>⏱ 60s</span><span>📏 3000 m</span><span>⚠️ 0</span>`);
    api.dbg.st = st;
  }
});
