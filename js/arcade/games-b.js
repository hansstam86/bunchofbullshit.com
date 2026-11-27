/* Arcade games 4–6: Lead Time Runner, Solder Hero, Boss Wang's Ganbei Gauntlet */

/* ============ 4. LEAD TIME RUNNER ============ */
ARC.reg({
  id: "runner", e: "🏃", t: "Lead Time Runner", c: "#ffb703", sub: "leadtimes",
  tag: "Your PO is running to the port. The calendar is not on your side.",
  how: "Tap / SPACE / ⬆ to jump, hold ⬇ to duck. Dodge typhoons, customs holds and resting moulds. Grab 🗓️ BUFFER (it absorbs one hit) and ⭐ golden samples. Chinese New Year is a wall: you need a buffer.",
  lesson: "Add buffer for Chinese New Year (and typhoons, customs, mould maintenance). Plan the PO 6–8 weeks before the holiday, not the week before, and put the slack in the schedule up front.",
  ranks: [[0, "Stuck at Customs"], [400, "Air Freight Optimist"], [900, "Sea Freight Veteran"], [1600, "Buffer Believer"], [2600, "Lead Time Legend"]],
  special: { cny: ["CNY Survivor", "Survived Chinese New Year (twice) with a buffer."] },
  play(api) {
    const J = api.J, W = 400, H = 300, GR = 240, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const st = { dist: 0, t: 0, stars: 0, buf: 0, vy: 0, y: GR, duck: false, over: false, togo: 300, cnyAt: 2600, nextBuf: 1400, cnyPassed: 0, flash: 0 };
    const obs = [], items = [];
    const GROUND = [["🌀", "TYPHOON", "Typhoon closed the port"], ["🛃", "CUSTOMS HOLD", "Customs held your shipment"], ["😴", "MOULD RESTING", "The mould was resting"], ["📉", "FX SWING", "Currency swing ate the margin"]];
    const FLY = [["🌩️", "STORM", "A storm grounded the flight"], ["📞", "SUPPLIER CALL", "A supplier call 'quick sync' ate the day"]];
    const jump = () => { if (!st.over && st.y >= GR - 1) { st.vy = -520; J.sfx("flap"); P.burst(60, GR, 5, ["#ffb703", "#fff"], 60) } };
    const duck = v => { st.duck = v };
    cv.c.addEventListener("pointerdown", e => { e.preventDefault(); jump() });
    api.key((k) => { if (k === " " || k === "ArrowUp") jump(); else if (k === "ArrowDown") duck(true) }, k => { if (k === "ArrowDown") duck(false) });
    const ctl = document.createElement("div"); ctl.className = "arc-ctl"; ctl.innerHTML = `<button id="rj">⬆ JUMP</button><button id="rd">⬇ DUCK (hold)</button>`; api.stage.appendChild(ctl);
    ctl.querySelector("#rj").addEventListener("pointerdown", e => { e.preventDefault(); jump() });
    const rd = ctl.querySelector("#rd"); rd.addEventListener("pointerdown", e => { e.preventDefault(); duck(true) }); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => rd.addEventListener(ev, () => duck(false)));
    function die(why) { if (st.over) return; st.over = true; J.sfx("boom"); J.shake(api.stage, 10); J.flash(api.stage, "#ff0000"); P.burst(60, st.y - 14, 20, ["#ffb703", "#ff4b4b", "#fff"], 200); const sc = Math.floor(st.dist / 10) + st.stars * 50; api.timeout(() => api.end(sc, { line: why + ` · ${Math.floor(st.dist / 10)} days of lead time, ${st.stars} golden samples`, special: st.cnyPassed >= 2 ? "cny" : undefined }), 650) }
    const bx = () => ({ x: 48, y: st.y - (st.duck && st.y >= GR - 1 ? 16 : 30), w: 24, h: st.duck && st.y >= GR - 1 ? 16 : 30 });
    const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    api.dbg.st = st; api.dbg.obs = obs; api.dbg.jump = jump;
    api.loop(dt => {
      if (!st.over) {
        st.t += dt; const sp = 190 + Math.min(220, st.t * 2.4); st.dist += sp * dt;
        st.vy += 1500 * dt; st.y += st.vy * dt; if (st.y > GR) { st.y = GR; st.vy = 0 }
        st.togo -= sp * dt;
        if (st.togo <= 0) {
          if (st.dist >= st.cnyAt - 520) { obs.push({ cny: true, x: W + 20, y: GR - 170, w: 40, h: 170, label: "CNY" }); st.cnyAt += 4200; st.togo = 380 + sp * .5 }
          else { const fly = Math.random() < .28; if (fly) { const d = pickA(FLY); obs.push({ x: W + 20, y: GR - 52, w: 30, h: 30, e: d[0], label: d[1], why: d[2] }) } else { const d = pickA(GROUND); obs.push({ x: W + 20, y: GR - 30, w: 30, h: 30, e: d[0], label: d[1], why: d[2] }) } st.togo = rnd(1, 1.5) * (sp * .85 + 70) }
        }
        if (st.dist >= st.nextBuf) { items.push({ x: W + 30, y: GR - rnd(50, 80), buf: true }); st.nextBuf += 2100; }
        if (Math.random() < dt * .9) items.push({ x: W + 30, y: GR - rnd(20, 90), star: true });
        if (st.dist >= st.cnyAt - 1800 && !st.b1) { st.b1 = true; items.push({ x: W + 30, y: GR - 60, buf: true }) } if (st.dist >= st.cnyAt - 1100 && !st.b2) { st.b2 = true; items.push({ x: W + 30, y: GR - 40, buf: true }) } if (st.dist > st.cnyAt - 300) { st.b1 = st.b2 = false }
        for (const o of obs) o.x -= sp * dt; for (const it of items) it.x -= sp * dt;
        const me = bx();
        for (const o of obs) if (!o.gone && hit({ x: me.x + 3, y: me.y + 2, w: me.w - 6, h: me.h - 4 }, { x: o.x + 3, y: o.y + 2, w: o.w - 6, h: o.h - 3 })) {
          if (st.buf > 0) { st.buf--; o.gone = true; J.sfx("good"); J.shake(api.stage, 5); J.flash(api.stage, "#ffb703"); P.text(o.x, o.y - 10, "BUFFER ABSORBED IT", "#ffb703", 12); P.burst(o.x, o.y + 10, 12, ["#ffb703", "#fff"], 140); if (o.cny) { st.cnyPassed++; P.text(200, 120, "CNY SURVIVED 🧧", "#ff4b4b", 22) } }
          else die(o.cny ? "Hit Chinese New Year with no buffer: nothing ships for 3 weeks" : o.why);
        }
        for (const it of items) if (!it.gone && Math.abs(it.x - 60) < 22 && Math.abs(it.y - (st.y - 16)) < 28) { it.gone = true; if (it.buf) { st.buf = Math.min(3, st.buf + 1); J.sfx("coin"); P.text(it.x, it.y - 12, "+BUFFER 🗓️", "#26f0ff", 13); P.burst(it.x, it.y, 10, ["#26f0ff", "#fff"], 120) } else { st.stars++; J.sfx("coin"); P.text(it.x, it.y - 12, "+50", "#ffe14a", 13); P.burst(it.x, it.y, 8, ["#ffe14a"], 100) } }
        while (obs.length && obs[0].x < -60) obs.shift(); while (items.length && items[0].x < -40) items.shift();
      }
      P.update(dt);
      g.fillStyle = "#14102e"; g.fillRect(0, 0, W, H); g.fillStyle = "#2a1f5e"; for (let i = 0; i < 6; i++) { const x = ((i * 90 - st.dist * .25) % 540 + 540) % 540 - 60; g.fillRect(x, GR - 110 - (i % 3) * 20, 50, 110 + (i % 3) * 20) }
      g.fillStyle = "#3b2f78"; g.fillRect(0, GR, W, H - GR); g.strokeStyle = "#ffb703"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, GR); g.lineTo(W, GR); g.stroke();
      g.fillStyle = "#ffb70355"; for (let i = 0; i < 12; i++) { const x = ((i * 50 - st.dist) % 600 + 600) % 600 - 40; g.fillRect(x, GR + 14, 24, 3) }
      g.textAlign = "center"; g.textBaseline = "middle";
      for (const o of obs) { if (o.gone) continue; if (o.cny) { g.fillStyle = "#b3001b"; g.fillRect(o.x, o.y, o.w, o.h); g.strokeStyle = "#ffd400"; g.lineWidth = 3; g.strokeRect(o.x, o.y, o.w, o.h); g.font = "24px serif"; g.fillText("🧧", o.x + 20, o.y + 24); g.fillText("🏮", o.x + 20, o.y + 70); g.font = "bold 11px monospace"; g.fillStyle = "#ffd400"; g.fillText("CLOSED", o.x + 20, o.y + 110); g.fillText("3 WKS", o.x + 20, o.y + 124) } else { g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.arc(o.x + 15, o.y + 16, 18, 0, 6.28); g.fill(); g.font = "28px serif"; g.fillText(o.e, o.x + 15, o.y + 16); g.font = "bold 8px monospace"; g.fillStyle = "#cbbfff"; g.fillText(o.label, o.x + 15, o.y - 5) } }
      for (const it of items) { if (it.gone) continue; g.font = "22px serif"; g.fillText(it.buf ? "🗓️" : "⭐", it.x, it.y + Math.sin(st.t * 6 + it.x) * 3) }
      if (!st.over) { g.fillStyle = "rgba(255,183,3,.2)"; g.beginPath(); g.arc(60, st.y - 15, 19, 0, 6.28); g.fill(); g.save(); g.translate(60, st.y - (st.duck && st.y >= GR - 1 ? 8 : 15)); if (st.duck && st.y >= GR - 1) g.scale(1.25, .6); g.font = "30px serif"; g.fillText("📦", 0, 0); g.restore() }
      const nextCny = st.cnyAt - st.dist; if (nextCny < 900 && nextCny > 0) { g.fillStyle = st.buf ? "#5dff8a" : "#ff4b4b"; g.font = "bold 13px monospace"; g.textAlign = "center"; g.fillText(st.buf ? "🧧 CNY in " + Math.ceil(nextCny / 10) + " days — buffer OK" : "⚠ CNY in " + Math.ceil(nextCny / 10) + " days — NEED 🗓️ BUFFER", W / 2, 40) }
      P.draw(g); g.textAlign = "left"; g.fillStyle = "#fff"; g.font = "bold 14px monospace"; g.fillText("DAY " + Math.floor(st.dist / 10), 10, 18); g.fillText("⭐" + st.stars + "  BUFFER " + "🗓️".repeat(st.buf) + (st.buf ? "" : "none"), 10, 36); g.textAlign = "right"; g.fillText("SCORE " + (Math.floor(st.dist / 10) + st.stars * 50), W - 10, 18);
    });
  }
});

/* ============ 5. SOLDER HERO ============ */
ARC.reg({
  id: "solder", e: "🔥", t: "Solder Hero", c: "#ff4b4b", sub: "coldsolder",
  tag: "A power ballad for the reflow oven.",
  how: "Tap the lane (or A / S / D) as each joint hits the line. Too early = cold joint, too late = burnt pad. Red BRIDGE blobs: do NOT tap. Auntie QC is watching.",
  lesson: "The thermal profile matters. Too little heat and you get cold joints, too much and you lift pads — time above liquidus, peak temperature and ramp rate are specs, not vibes. Check the profile with a thermocouple on a real board.",
  ranks: [[0, "Cold-Joint Cadet"], [1500, "Wave-Solder Wanderer"], [3000, "Hand-Solder Hero"], [4500, "Reflow Rockstar"], [5800, "Auntie's Favourite"]],
  special: { yield: ["First-Pass Yield", "No cold joint, no bridge, no miss. Auntie cried."] },
  play(api) {
    const J = api.J, W = 360, H = 540, HIT = 440, SPD = 260, BEAT = .625, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const LANES = [60, 180, 300], LW = 110;
    const LYR = ["♪ lead-free forever, my love is lead-free ♪", "♪ oh reflow, reflow, carry me home ♪", "♪ the pad is cold but my heart is hot ♪", "♪ I tinned the tip for you ♪", "♪ no bridge between us, no bridge ♪", "♪ flux in my eyes, I cannot see ♪", "♪ one more ramp and I'm yours ♪", "♪ peak at two-forty, hold me close ♪"];
    const STAGES = [["PREHEAT", 0, 16], ["SOAK", 16, 28], ["REFLOW", 28, 52], ["COOL", 52, 64]];
    const notes = [];
    for (let b = 4; b < 64; b++) {
      const stage = b < 16 ? 0 : b < 28 ? 1 : b < 52 ? 2 : 3, dens = [.55, .6, .85, .5][stage];
      if (Math.random() < dens) { const l = Math.floor(Math.random() * 3), bridge = b > 8 && Math.random() < .16; notes.push({ time: b * BEAT, lane: l, bridge, done: false }); if (!bridge && stage === 2 && Math.random() < .25) { const l2 = (l + 1 + Math.floor(Math.random() * 2)) % 3; notes.push({ time: b * BEAT, lane: l2, bridge: false, done: false }) } }
      else if (stage === 2 && Math.random() < .5) { const l = Math.floor(Math.random() * 3); notes.push({ time: (b + .5) * BEAT, lane: l, bridge: false, done: false }) }
    }
    const END = 66 * BEAT, st = { t: -2, score: 0, combo: 0, best: 0, perfect: 0, good: 0, cold: 0, burnt: 0, bridges: 0, miss: 0, boos: 0, over: false, total: notes.filter(n => !n.bridge).length, msg: "", msgT: 0, aunt: "👵", auntT: 0, press: [0, 0, 0] };
    const mult = () => Math.min(3, 1 + Math.floor(st.combo / 12));
    const say = (txt, col, lane) => { st.msg = txt; st.msgT = .6; st.col = col; P.text(LANES[lane == null ? 1 : lane], HIT - 40, txt, col, 15) };
    const boo = why => { st.boos++; st.aunt = "👵💢"; st.auntT = .6; J.sfx("bad"); J.shake(api.stage, 4) };
    function press(lane) {
      if (st.over || st.t < -1.2) return; st.press[lane] = .12;
      /* bridge in range → short */
      const br = notes.find(n => !n.done && n.bridge && n.lane === lane && Math.abs(n.time - st.t) < .13);
      if (br) { br.done = true; st.bridges++; st.score = Math.max(0, st.score - 50); st.combo = 0; say("BRIDGE! SHORT", "#ff4b4b", lane); P.burst(LANES[lane], HIT, 14, ["#ff4b4b", "#fff"], 180); boo(); return }
      let best = null; for (const n of notes) if (!n.done && !n.bridge && n.lane === lane && Math.abs(n.time - st.t) <= .24 && (!best || Math.abs(n.time - st.t) < Math.abs(best.time - st.t))) best = n;
      if (!best) { st.combo = 0; say("blob (no pad)", "#ff9d4b", lane); boo(); return }
      best.done = true; const d = st.t - best.time, a = Math.abs(d);
      if (a <= .085) { st.perfect++; st.combo++; st.score += 50 * mult(); say("SHINY ✓ PERFECT", "#5dff8a", lane); J.sfx("coin"); P.burst(LANES[lane], HIT, 14, ["#ffe14a", "#fff", "#5dff8a"], 200); J.shake(api.stage, 2); if (st.combo % 10 === 0) { st.aunt = "👵👍"; st.auntT = .8 } }
      else if (a <= .16) { st.good++; st.combo++; st.score += 25 * mult(); say("ok joint", "#26f0ff", lane); J.sfx("hit"); P.burst(LANES[lane], HIT, 6, ["#26f0ff"], 120) }
      else { if (d < 0) { st.cold++; say("COLD JOINT (early)", "#7aa7ff", lane) } else { st.burnt++; say("BURNT PAD (late)", "#ff9d4b", lane) } st.combo = 0; boo() }
      st.best = Math.max(st.best, st.combo);
    }
    const KM = { a: 0, A: 0, ArrowLeft: 0, s: 1, S: 1, ArrowDown: 1, d: 2, D: 2, ArrowRight: 2, 1: 0, 2: 1, 3: 2 };
    api.key(k => { if (k in KM) press(KM[k]) });
    cv.c.addEventListener("pointerdown", e => { e.preventDefault(); const p = cv.loc(e), l = p.x < 120 ? 0 : p.x < 240 ? 1 : 2; press(l) });
    api.dbg.st = st; api.dbg.notes = notes; api.dbg.press = press;
    api.loop(dt => {
      if (!st.over) {
        st.t += dt; if (st.msgT > 0) st.msgT -= dt; if (st.auntT > 0) { st.auntT -= dt; if (st.auntT <= 0) st.aunt = "👵" }
        for (let i = 0; i < 3; i++) if (st.press[i] > 0) st.press[i] -= dt;
        for (const n of notes) if (!n.done && st.t - n.time > .24) { n.done = true; if (n.bridge) { st.score += 20; P.text(LANES[n.lane], HIT + 20, "clean +20", "#5dff8a", 11) } else { st.miss++; st.combo = 0; say("DRY JOINT (miss)", "#ff4b4b", n.lane); boo() } }
        if (st.t > END) { st.over = true; const ok = st.perfect + st.good, yld = Math.round(ok / Math.max(1, st.total) * 100); api.timeout(() => api.end(st.score, { line: `First-pass yield ${yld}% · ${st.perfect} shiny · ${st.cold} cold · ${st.burnt} burnt · ${st.bridges} bridges · best combo ${st.best}`, special: (st.cold + st.burnt + st.bridges + st.miss === 0 && ok === st.total) ? "yield" : undefined }), 500) }
      }
      P.update(dt);
      g.fillStyle = "#12040a"; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? "#1d0a12" : "#220c16"; g.fillRect(LANES[i] - LW / 2 + 5, 0, LW - 10, H) }
      /* stage + lyric */
      const bt = Math.max(0, st.t / BEAT), stg = STAGES.find(s => bt >= s[1] && bt < s[2]) || STAGES[3];
      g.fillStyle = "#ffb703"; g.font = "bold 12px monospace"; g.textAlign = "center"; g.fillText("PROFILE: " + stg[0], W / 2, 18);
      g.fillStyle = "#a99ad8"; g.font = "11px monospace"; g.fillText(LYR[Math.floor(Math.max(0, bt) / 8) % LYR.length], W / 2, 36);
      /* thermal curve */
      g.strokeStyle = "#ff4b4b66"; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= 100; x++) { const u = x / 100, y = u < .25 ? .8 - u * 1.2 : u < .43 ? .5 - (u - .25) * .1 : u < .8 ? .48 - Math.sin((u - .43) / .37 * Math.PI) * .38 : .5 + (u - .8) * 1.5; g.lineTo(W - 120 + x, 70 + y * 26) } g.stroke(); const u = clampN(bt / 64, 0, 1); g.fillStyle = "#ffe14a"; g.fillRect(W - 120 + u * 100 - 2, 62, 4, 40);
      for (const n of notes) { if (n.done) continue; const y = HIT - (n.time - st.t) * SPD; if (y < -20 || y > H + 20) continue; g.font = "26px serif"; g.textAlign = "center"; g.textBaseline = "middle"; if (n.bridge) { g.fillStyle = "#ff4b4b"; g.beginPath(); g.ellipse(LANES[n.lane], y, 36, 14, 0, 0, 6.28); g.fill(); g.fillStyle = "#fff"; g.font = "bold 11px monospace"; g.fillText("BRIDGE", LANES[n.lane], y) } else { g.fillStyle = "#c9c9d6"; g.beginPath(); g.arc(LANES[n.lane], y, 20, 0, 6.28); g.fill(); g.fillStyle = "#ffe14a"; g.beginPath(); g.arc(LANES[n.lane], y, 11, 0, 6.28); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(LANES[n.lane], y, 20, 0, 6.28); g.stroke() } }
      for (let i = 0; i < 3; i++) { g.strokeStyle = st.press[i] > 0 ? "#fff" : "#ff4b4b"; g.lineWidth = st.press[i] > 0 ? 5 : 3; g.beginPath(); g.arc(LANES[i], HIT, 24, 0, 6.28); g.stroke(); g.fillStyle = "#ffffff55"; g.font = "bold 12px monospace"; g.textAlign = "center"; g.fillText(["A", "S", "D"][i], LANES[i], HIT + 46) }
      g.font = "30px serif"; g.textAlign = "left"; g.fillText(st.aunt, 8, 500); g.font = "bold 10px monospace"; g.fillStyle = "#cbbfff"; g.fillText("AUNTIE QC: " + st.boos + " boos", 8, 526);
      g.textAlign = "right"; g.fillStyle = "#fff"; g.font = "bold 20px monospace"; g.fillText(String(st.score), W - 10, 500); g.font = "bold 12px monospace"; g.fillStyle = "#ffe14a"; g.fillText("COMBO " + st.combo + " (x" + mult() + ")", W - 10, 520);
      if (st.t < -.3) { g.textAlign = "center"; g.fillStyle = "#fff"; g.font = "bold 22px monospace"; g.fillText("GET READY — HEAT UP THE IRON", W / 2, 260) }
      P.draw(g);
    });
  }
});

/* ============ 6. BOSS WANG'S GANBEI GAUNTLET ============ */
ARC.reg({
  id: "ganbei", e: "🍶", t: "Boss Wang's Ganbei Gauntlet", c: "#e63946", sub: "bosswang",
  tag: "Twelve toasts. One lazy Susan. Zero napkin contracts.",
  how: "Pick a response before the toast timer runs out. Keep RELATIONSHIP and SOBRIETY up and the MOQ down. Every careless ganbei can raise the MOQ.",
  lesson: "Never commit numbers at dinner. Be warm, eat, toast the friendship, then take volumes, prices and deposits back to a written quote and PO the next morning.",
  ranks: [[0, "Napkin Signer"], [900, "Dinner Casualty"], [1500, "Polite Sipper"], [2100, "Banquet Diplomat"], [2600, "Boss Wang's Favourite (Still Sober)"]],
  special: { napkin: ["Napkin-Proof", "Finished the banquet without committing to a single number."] },
  play(api) {
    const J = api.J;
    /* option: [label, [rel, sob, moq], reaction] */
    const SC = [
      ["Ganbei! To our friendship!", [["🍶 Ganbei! Bottoms up", [12, -12, 0], "Wang beams. Glass empty, head fuzzier."], ["🍵 Small sip", [5, -3, 0], "Polite. He nods, slightly unconvinced."], ["🥂 Toast back, praise his factory", [11, -5, 0], "He loves it. Sip and a compliment."], ["🙅 'I don't drink.'", [-15, 0, 0], "The table goes quiet. Ouch."]]],
      ["Ganbei! You are family. Family orders 20,000 pieces, yes?", [["🍶 Ganbei! 'Yes!'", [15, -12, 4000], "Everyone cheers. Someone writes '20k' on a napkin."], ["🍵 Sip and smile", [3, -3, 1000], "He heard 'maybe'. Writes 'maybe' as 'yes'."], ["📝 'Family reads quotes with breakfast. PO draft tomorrow.'", [7, -2, 0], "He laughs, tops up your tea. Respect."], ["🤝 'Maybe 5k to start!'", [8, -3, 2500], "He writes '5k, first order'. First."]]],
      ["Baijiu round three! 53 degrees!", [["🍶 Ganbei!", [14, -30, 0], "The room tilts."], ["🍵 Sip and put it down", [4, -8, 0], "Acceptable. He pours himself more."], ["🥢 Eat first, then toast", [6, 8, 0], "Auntie Mei would approve."], ["🤒 'Doctor says no.'", [-8, 0, 0], "Not buying that, he says."]]],
      ["Let's sign this napkin: 10,000 at friend price!", [["✍️ Sign the napkin", [10, -5, 9000], "He frames it. It is legally a disaster."], ["🥂 Toast the napkin, sign nothing", [6, -3, 0], "'We'll formalise tomorrow', he says. Fine."], ["📝 'Beautiful napkin. Put it in a PO tomorrow.'", [5, 0, 0], "He nods. Napkin framed, not signed."], ["🫣 Pocket the napkin 'for later'", [-4, 0, 1500], "You now hold a napkin with numbers on it."]]],
      ["You must finish the glass, or we have no trust.", [["🍶 Finish it", [10, -15, 0], "He pats your back too hard."], ["🍵 Sip now, finish with the next dish", [4, -3, 0], "'Smart', says the nephew."], ["🥢 Take food, say 'trust is in the work'", [3, 6, 0], "Fair. He eyes you."], ["😬 'No pressure please'", [-10, 0, 0], "Wrong table."]]],
      ["Our golden sample is perfect! Skip the pilot run, ganbei!", [["🍶 Ganbei, skip it", [8, -10, 3000], "Sample perfect. Mass production: unknown."], ["🥂 Toast, then ask for a 300-pc pilot", [8, -4, 0], "He grumbles, accepts. Pilot first."], ["📝 'Pilot run first, then volume.'", [6, -2, 0], "Clean. A little dry."], ["🍵 Sip and say nothing", [0, -3, 1000], "Silence is consent, apparently."]]],
      ["Chinese New Year is coming! Order six months of stock now!", [["🍶 Ganbei!", [10, -10, 6000], "Your warehouse just got bigger."], ["📝 'Let's put a CNY buffer in the forecast.'", [7, -3, 0], "He nods. Seen it before."], ["🍵 Sip + 'send me a plan'", [5, -3, 500], "Plan arrives, with a number in it."], ["🥢 Compliment the fish, change topic", [4, 4, 0], "The fish was great, to be fair."]]],
      ["A shy young engineer raises a glass to you.", [["🍶 Gracious ganbei", [10, -8, 0], "He glows."], ["🥂 Sip + ask him about his design", [11, -3, 0], "He talks for ten minutes. Gold."], ["📱 Nod, check your phone", [-12, 0, 0], "He sits down quietly."], ["🥢 'Cheers!' mouthful of rice", [3, 5, 0], "Cute. Not great."]]],
      ["Wang's phone buzzes: 'Resin price up! 50% deposit tonight, ganbei!'", [["🍶 Ganbei, deposit tonight", [6, -8, 3500], "Money moves faster than the resin."], ["📝 'Deposit stays 30% against inspection.'", [3, -2, 0], "He sighs. Writes it down."], ["🥂 Toast + 'send the invoice'", [6, -4, 800], "Invoice arrives at 02:13."], ["🍵 Sip and hold", [1, -3, 0], "Noted. He will bring it back."]]],
      ["Dessert: watermelon! 'One more ganbei and we call it a night.'", [["🍶 Ganbei", [10, -15, 0], "The night is not called."], ["🍉 Eat watermelon + tea toast", [8, 3, 0], "Perfect ending."], ["🙌 'Great night, see you at 9.'", [5, 0, 0], "Safe, a bit abrupt."], ["🤝 'Let's also fix the price!'", [-2, -4, 3000], "He loves this idea too much."]]],
      ["'Last chance price: 0.80! Only if 30,000 now. Ganbei means yes!'", [["🍶 Ganbei", [8, -12, 9000], "Thirty thousand. He has a witness."], ["📝 'Price valid until PO. PO draft for 3,000 first.'", [4, -2, 0], "He sulks, then pours tea."], ["🍵 Sip + 'send it in writing'", [3, -3, 0], "He will. He always does, at midnight."], ["🥂 Toast the price, no numbers", [6, -5, 700], "'Friends', he says, and the price becomes 0.78 for 28k."]]],
      ["Auntie from the canteen puts a bowl of soup in front of you.", [["🍲 Drink the soup", [6, 15, 0], "Warm. Auntie nods."], ["🍶 Ganbei over the soup", [-5, -10, 0], "She takes the soup away."], ["🥢 Compliment the soup, then drink", [9, 12, 0], "Auntie smiles. This is rare."], ["📱 Ignore it", [-9, 0, 0], "Auntie remembers."]]],
      ["The factory cat sits on your lap. 'The cat approves! Ganbei!'", [["🍶 Ganbei", [9, -9, 0], "The cat is not impressed."], ["🐈 Pet the cat, sip", [8, -2, 0], "Cat purrs. Wang purrs."], ["🍵 Sip", [6, -3, 0], "Fine."], ["🤧 'I'm allergic'", [-6, 0, 0], "To the cat? To the toast?"]]],
      ["'Your competitor drinks more than you!'", [["🍶 Ganbei to prove it", [5, -15, 0], "Competition is not the point."], ["🥂 Laugh, sip, toast the friendship", [8, -3, 0], "He laughs louder."], ["🍵 'I buy quality, not drinks.'", [-3, 0, 0], "Honest. A bit cold."], ["📝 'Then let them have the 5,000 order.'", [-6, 0, 0], "Oof."]]],
    ];
    const order = SC.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 12);
    const st = { rel: 50, sob: 100, moq: 1000, round: 0, over: false, locked: false, t: 0, tmax: 6, cur: null };
    api.stage.innerHTML = `<div class="arc-card"><div class="arc-hud" id="gh" style="margin-bottom:6px"></div><div class="big">👴🍶</div><div class="arc-say" id="gsay"></div><div class="arc-timer"><i id="gtm"></i></div><div class="arc-opts" id="gopts"></div><div id="gres" class="meta" style="color:#b9aef0;min-height:34px;margin-top:6px;font-size:12px"></div></div>`;
    const say = api.stage.querySelector("#gsay"), opts = api.stage.querySelector("#gopts"), tm = api.stage.querySelector("#gtm"), res = api.stage.querySelector("#gres"), hd = api.stage.querySelector("#gh");
    const bar = (v, c) => `<span style="display:inline-flex;align-items:center;gap:4px"><span class="arc-meter" style="width:70px;flex:none"><i style="width:${clampN(v, 0, 100)}%;background:${c}"></i></span>${Math.round(clampN(v, 0, 100))}</span>`;
    const draw = () => { hd.innerHTML = `<span>❤️ REL ${bar(st.rel, "#ff5d8f")}</span><span>🧠 SOBER ${bar(st.sob, "#5dff8a")}</span><span>📦 MOQ <b style="color:${st.moq > 3000 ? "#ff4b4b" : "#ffe14a"}">${st.moq}</b></span><span>${Math.min(st.round + 1, 12)}/12</span>` };
    const score = () => { const moqPart = clampN(1500 - (st.moq - 1000) / 6, 0, 1500); return Math.round(clampN(st.rel, 0, 100) * 10 + clampN(st.sob, 0, 100) * 5 + moqPart) };
    function finish(line) { if (st.over) return; st.over = true; st.locked = true; api.timeout(() => api.end(score(), { line: line + ` · REL ${Math.round(st.rel)} · SOBER ${Math.round(st.sob)} · MOQ ${st.moq}`, special: st.moq <= 1000 && line.startsWith("Dinner") ? "napkin" : undefined }), 900) }
    function next() {
      if (st.over) return; if (st.round >= 12) return finish("Dinner survived.");
      const sc = SC[order[st.round]]; const o = sc[1].map(x => x).sort(() => Math.random() - .5);
      st.cur = { sc, o }; st.locked = false; st.tmax = 6.5 - st.round * .22; st.t = st.tmax; res.textContent = ""; draw();
      say.innerHTML = `👴 <i>“${sc[0]}”</i>`; opts.innerHTML = o.map((x, i) => `<button class="arc-opt" data-i="${i}">${x[0]}</button>`).join("");
      opts.querySelectorAll("button").forEach(b => b.addEventListener("pointerdown", e => { e.preventDefault(); choose(+b.dataset.i) }));
    }
    function apply(d, reaction, tag) {
      st.rel = clampN(st.rel + d[0], 0, 100); st.sob = clampN(st.sob + d[1], 0, 100); st.moq += d[2]; draw();
      res.innerHTML = reaction + (d[2] > 0 ? ` <b style="color:#ff4b4b">MOQ +${d[2]}</b>` : "");
      if (d[2] >= 3000) { J.sfx("bad"); J.shake(api.stage, 8); J.flash(api.stage, "#ff0000") } else if (d[0] < 0) { J.sfx("bad"); J.shake(api.stage, 4) } else J.sfx(d[0] >= 8 ? "good" : "hit");
      J.pop(api.stage, (d[0] >= 0 ? "❤️+" : "❤️") + d[0] + "  🧠" + (d[1] >= 0 ? "+" : "") + d[1], "50%", "22%", d[0] < 0 ? "#ff4b4b" : "#5dff8a", true);
      if (st.sob <= 0) return finish("Blackout: you woke up with 'MOQ 50,000' written on your hand"), (st.moq += 20000);
      if (st.rel <= 0) return finish("Boss Wang stopped answering WeChat");
      st.round++; api.timeout(next, 1250);
    }
    function choose(i) { if (st.locked || st.over) return; st.locked = true; const x = st.cur.o[i]; opts.querySelectorAll("button").forEach((b, k) => { b.disabled = true; if (k !== i) b.style.opacity = .4 }); apply(x[1], x[2]) }
    api.dbg.st = st; api.dbg.choose = choose; api.dbg.cur = () => st.cur;
    api.loop(dt => { if (st.over || st.locked) return; st.t -= dt; tm.style.width = clampN(st.t / st.tmax * 100, 0, 100) + "%"; tm.style.background = st.t < 2 ? "#ff4b4b" : "#ffe14a"; if (st.t <= 0) { st.locked = true; opts.querySelectorAll("button").forEach(b => b.disabled = true); apply([-8, -3, 0], "You froze and stared at the lazy Susan. It kept spinning.") } });
    next();
  }
});
