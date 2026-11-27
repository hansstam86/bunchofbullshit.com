/* Arcade games 7–9: Egg Drop Test, BOM Cost-Down Speedrun, Auntie Says (bonus) */

/* ============ 7. EGG DROP TEST ============ */
ARC.reg({
  id: "egg", e: "🥚", t: "Egg Drop Test", c: "#f4a261", sub: "samplesarrivedbroken",
  tag: "The product is an egg. The courier is a gravity enthusiast.",
  how: "Design the retail packaging within €1.20 per unit (box + cushion + extras), then watch five ISTA-style drops from rising heights. One crack = 完蛋了.",
  lesson: "Drop test the retail box, not just the product. 'The product survived 60 cm bare' says nothing about the box, the insert and the window cut-out that couriers actually throw around. Test the finished pack-out, every orientation, corners included.",
  ranks: [[0, "Omelette"], [350, "Soft-Boiled"], [900, "Hard-Boiled"], [1700, "Fort Knox of Foam"], [2400, "ISTA Certified Egg Whisperer"]],
  special: { cheap: ["Cheap & Intact", "Passed all five drops and still had €0.20 or more left."] },
  play(api) {
    const J = api.J, BUDGET = 1.2;
    const BOX = [{ n: "No box (YOLO)", c: 0, p: 0 }, { n: "Thin sleeve", c: .1, p: 4 }, { n: "3-ply carton", c: .25, p: 12 }, { n: "5-ply carton", c: .4, p: 20 }, { n: "Premium window box 😍", c: .35, p: 9, win: true }];
    const CUS = [{ n: "No cushion", c: 0, p: 0, f: [0, 0, 0] }, { n: "Paper-pulp tray", c: .25, p: 14, f: [1.1, 1, .8] }, { n: "EPE foam insert", c: .5, p: 24, f: [1, 1.1, 1.3] }, { n: "Air pillows", c: .3, p: 12, f: [1.2, .9, .6] }];
    const EXT = [{ n: "Bubble wrap on product", c: .15, p: 8 }, { n: "Corner protectors", c: .12, p: 0, corner: 10 }];
    const ORI = ["face", "edge", "corner"], OF = [1, 1.25, 1.6];
    const drops = [[30, 0], [46, 1], [61, 0], [76, 2], [91, 2]];
    const st = { box: 2, cus: 0, ext: [false, false], over: false, phase: "design" };
    const cost = () => BOX[st.box].c + CUS[st.cus].c + EXT.reduce((s, x, i) => s + (st.ext[i] ? x.c : 0), 0);
    const prot = o => { const b = BOX[st.box], c = CUS[st.cus]; let p = b.p + c.p * c.f[o]; if (st.ext[0]) p += EXT[0].p; if (st.ext[1] && o === 2) p += EXT[1].corner; if (b.win && o === 1) p -= 6; return p };
    const stars = o => { const v = prot(o) / (OF[o] * 91 * .45); return v >= 1 ? "▮▮▮▮" : v >= .75 ? "▮▮▮▯" : v >= .5 ? "▮▮▯▯" : v >= .25 ? "▮▯▯▯" : "▯▯▯▯" };
    function design() {
      st.phase = "design";
      const grp = (title, arr, key) => `<div style="text-align:left;margin:8px 0 2px;color:#ffe14a;font-weight:800;font-size:12px">${title}</div><div class="arc-opts">${arr.map((x, i) => `<button class="arc-opt" data-k="${key}" data-i="${i}" style="${st[key] === i ? "background:#ff2bd6;color:#16032b" : ""}">${x.n} <span style="float:right">€${x.c.toFixed(2)}</span></button>`).join("")}</div>`;
      api.stage.innerHTML = `<div class="arc-card"><div class="big">🥚📦</div><div class="arc-say" style="font-size:13px;min-height:0">Engineering: “The product survived 60 cm bare. Packaging is the marketing team's problem.” 🙃<br>Budget €${BUDGET.toFixed(2)} per unit.</div>
      ${grp("1 · RETAIL BOX", BOX, "box")}${grp("2 · CUSHION", CUS, "cus")}
      <div style="text-align:left;margin:8px 0 2px;color:#ffe14a;font-weight:800;font-size:12px">3 · EXTRAS</div><div class="arc-opts">${EXT.map((x, i) => `<button class="arc-opt" data-e="${i}" style="${st.ext[i] ? "background:#ff2bd6;color:#16032b" : ""}">${st.ext[i] ? "☑" : "☐"} ${x.n} <span style="float:right">€${x.c.toFixed(2)}</span></button>`).join("")}</div>
      <div style="margin:10px 0;font-weight:800;color:${cost() > BUDGET + 1e-9 ? "#ff4b4b" : "#5dff8a"}">COST €${cost().toFixed(2)} / €${BUDGET.toFixed(2)}</div>
      <div class="meta" style="color:#b9aef0;font-size:12px">Protection (rough guide): face ${stars(0)} · edge ${stars(1)} · corner ${stars(2)}</div>
      <div class="arc-btns"><button class="arc-btn" id="edrop" ${cost() > BUDGET + 1e-9 ? "disabled" : ""}>⬇ START DROP TEST</button></div></div>`;
      api.stage.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { st[b.dataset.k] = +b.dataset.i; J.sfx("tick"); design() }));
      api.stage.querySelectorAll("[data-e]").forEach(b => b.addEventListener("click", () => { st.ext[+b.dataset.e] = !st.ext[+b.dataset.e]; J.sfx("tick"); design() }));
      api.stage.querySelector("#edrop").addEventListener("click", test);
    }
    function test() {
      st.phase = "test"; let i = 0, passed = 0;
      api.stage.innerHTML = `<div class="arc-card"><div class="arc-hud" id="eh"></div><div style="position:relative;height:300px;border-left:3px dashed #5a3fc0;margin:6px auto;width:200px" id="erig"><div id="egg" style="position:absolute;left:84px;top:0;font-size:38px;transition:top .55s cubic-bezier(.5,0,1,.6)">🥚</div><div style="position:absolute;left:0;right:0;bottom:0;height:8px;background:#777"></div><div id="ehl" style="position:absolute;left:8px;top:0;font-size:12px;color:#ffe14a"></div></div><div class="arc-say" id="eres" style="min-height:44px"></div></div>`;
      const egg = api.stage.querySelector("#egg"), res = api.stage.querySelector("#eres"), hd = api.stage.querySelector("#eh"), rig = api.stage.querySelector("#erig");
      function fin(all, h, o) { const left = BUDGET - cost(); const sc = passed * 350 + (all ? 500 + Math.round(left * 1000) : 0); api.end(sc, { line: all ? `All 5 drops passed · pack-out €${cost().toFixed(2)} (€${left.toFixed(2)} under budget)` : `Cracked on drop ${passed + 1} (${h} cm, ${ORI[o]}) · pack-out €${cost().toFixed(2)}`, special: all && left >= .2 ? "cheap" : undefined }) }
      const next = () => {
        if (i >= drops.length) return fin(true);
        const [h, o] = drops[i], P = prot(o), S = h * OF[o] * .45 * (.92 + Math.random() * .16);
        hd.innerHTML = `<span>DROP ${i + 1}/5</span><span>${h} cm</span><span>${ORI[o].toUpperCase()}</span>`; api.stage.querySelector("#ehl").textContent = h + " cm · " + ORI[o];
        egg.style.transition = "none"; egg.textContent = "🥚"; egg.style.top = (300 - 38 - (h / 91) * 240) + "px"; void egg.offsetWidth; res.textContent = "Dropping…";
        api.timeout(() => {
          egg.style.transition = "top .55s cubic-bezier(.5,0,1,.6)"; egg.style.top = "252px";
          api.timeout(() => {
            const ok = P >= S; J.shake(rig, 6);
            if (ok) { passed++; egg.textContent = "🥚"; J.sfx("good"); res.innerHTML = `✅ Survived. Impact ${S.toFixed(0)} vs protection ${P.toFixed(0)}.`; J.pop(rig, "✅ +350", "50%", "40%", "#5dff8a", true); i++; api.timeout(next, 1100) }
            else { egg.textContent = "🍳"; J.sfx("boom"); J.flash(api.stage, "#ff0000"); res.innerHTML = `<b style="color:#ff4b4b">完蛋了!</b> Cracked on the ${ORI[o]} drop. Impact ${S.toFixed(0)} vs protection ${P.toFixed(0)}.${BOX[st.box].win && o === 1 ? " (The window cut-out was the weak spot.)" : ""}`; J.pop(rig, "完蛋了!", "50%", "40%", "#ff4b4b", true); api.timeout(() => fin(false, h, o), 1700) }
          }, 620);
        }, 450);
      };
      next();
    }
    api.dbg.st = st; api.dbg.design = design; design();
  }
});

/* ============ 8. BOM COST-DOWN SPEEDRUN ============ */
ARC.reg({
  id: "bom", e: "✂️", t: "BOM Cost-Down Speedrun", c: "#2ecc71", sub: "bomcostdown",
  tag: "Finance wants −€0.40 per unit. By lunch.",
  how: "Cut or swap BOM lines to hit the target before the 45 s timer ends (or ship early). Some cuts are free. Some are time bombs you only find at FIELD RETURNS. A test plan costs money but defuses most of them.",
  lesson: "Cost-down without a test plan equals returns. Every removed or swapped part needs a hypothesis, a test that would catch the failure, and a pilot batch before the whole run switches.",
  ranks: [[0, "Return Pile Architect"], [900, "Penny Wise"], [1800, "Margin Mechanic"], [2200, "Boring Hero"], [2500, "Cost-Down Samurai"]],
  special: { safe: ["Boring Hero", "Cost-down with zero field returns."] },
  play(api) {
    const J = api.J, UNITS = 20000, REPL = 12, TARGET = .4, T = 45;
    const ROWS = [
      { n: "Sticker + 2nd manual leaflet", c: .12, s: .08, ret: 0, txt: "Nobody read it. Nobody missed it." },
      { n: "Unused status LED (not in the PRD)", c: .06, s: .05, ret: 0, txt: "Nobody noticed. It did not do anything." },
      { n: "1% resistors → 5% (non-critical)", c: .03, s: .02, ret: 0, txt: "Pull-ups don't care. Honest." },
      { n: "2nd silk-screen colour on case", c: .05, s: .03, ret: 0, txt: "The case looks the same from 1 m." },
      { n: "ESD protection diodes (USB)", c: .06, s: .06, ret: 4, m: 2, txt: "Users plug in with static hands. 4% of USB ports died." },
      { n: "Conformal coating on PCB", c: .1, s: .1, ret: 3, m: 4, txt: "Humid markets: corrosion. 3% returned." },
      { n: "Thermal pad under charger IC", c: .05, s: .05, ret: 3, m: 3, txt: "Overheats while charging in cars. 3% returned." },
      { n: "Electrolytic cap → cheaper 85 °C part", c: .09, s: .04, ret: 5, m: 6, txt: "Fails at 60 °C inside the case. 5% returned." },
      { n: "Test pads / programming header", c: .03, s: .03, ret: 6, m: 1, txt: "No test points, no screening: 6% shipped with assembly faults." },
      { n: "Battery protection IC → no over-temp", c: .22, s: .12, ret: 2, m: 3, recall: true, txt: "Swelling cells + safety incident → RECALL." },
      { n: "Foam insert in the gift box", c: .15, s: .15, ret: 5, m: 1, txt: "Courier drop damage: 5% arrived broken." },
      { n: "Antenna matching network", c: .06, s: .04, ret: 3, m: 2, txt: "Range halved. 3% 'doesn't connect' returns." },
      { n: "Gold plating on contacts → tin", c: .09, s: .06, ret: 3, m: 5, txt: "Intermittent contact after 5 months. 3% returned." },
      { n: "Fuse on the battery line", c: .07, s: .07, ret: 1, m: 4, recall: true, txt: "One short circuit in a pocket. RECALL." },
    ];
    const FIX = [["MCU (STM32-class)", 1.2], ["Battery cell", 1.5], ["PCB + SMT", 1.1], ["Housing (2 shots)", .9]];
    const st = { cut: new Set(), plan: false, t: T, over: false, phase: "cut" };
    const rowsOrd = ROWS.map((r, i) => i).sort(() => Math.random() - .5);
    const base = FIX.reduce((s, x) => s + x[1], 0) + ROWS.reduce((s, r) => s + r.c, 0);
    const saved = () => ROWS.reduce((s, r, i) => s + (st.cut.has(i) ? r.s : 0), 0) - (st.plan ? .1 : 0);
    api.stage.innerHTML = `<div class="arc-card"><div class="arc-hud" id="bh"></div><div class="arc-meter" style="width:100%;margin:4px 0"><i id="bbar"></i></div><div id="brows" class="arc-opts" style="gap:5px"></div><div class="arc-row" style="margin-top:6px;border-color:#2ecc71"><span>📋 Add end-of-line test plan (−€0.10 savings)</span><button id="bplan" style="background:#2ecc71;color:#06260f">ADD</button></div><div class="arc-btns"><button class="arc-btn" id="bship">🚚 SHIP IT</button></div></div>`;
    const hd = api.stage.querySelector("#bh"), bar = api.stage.querySelector("#bbar"), list = api.stage.querySelector("#brows");
    const draw = () => { const sv = saved(); hd.innerHTML = `<span>⏱ ${Math.ceil(st.t)}s</span><span>COST €${(base - sv).toFixed(2)}</span><span>SAVED €${sv.toFixed(2)} / €${TARGET.toFixed(2)}</span>${sv >= TARGET ? "<span style='color:#5dff8a'>TARGET ✓</span>" : ""}`; bar.style.width = clampN(sv / TARGET * 100, 0, 100) + "%"; bar.style.background = sv >= TARGET ? "#5dff8a" : "#ffe14a" };
    list.innerHTML = rowsOrd.map(i => { const r = ROWS[i]; return `<div class="arc-row" data-i="${i}"><span>${r.n} <small style="color:#8478b8">€${r.c.toFixed(2)}</small></span><button>✂ save €${r.s.toFixed(2)}</button></div>` }).join("") + FIX.map(f => `<div class="arc-row" style="opacity:.35"><span>${f[0]} <small>€${f[1].toFixed(2)}</small></span><span>🔒 can't touch</span></div>`).join("");
    list.querySelectorAll(".arc-row[data-i]").forEach(row => row.querySelector("button").addEventListener("click", () => { const i = +row.dataset.i; if (st.over) return; if (st.cut.has(i)) { st.cut.delete(i); row.classList.remove("off"); row.querySelector("button").textContent = "✂ save €" + ROWS[i].s.toFixed(2); J.sfx("tick") } else { st.cut.add(i); row.classList.add("off"); row.querySelector("button").textContent = "↩ undo"; J.sfx("hit"); J.pop(api.stage, "−€" + ROWS[i].s.toFixed(2), "50%", "20%", "#5dff8a") } draw() }));
    api.stage.querySelector("#bplan").addEventListener("click", e => { st.plan = !st.plan; e.target.textContent = st.plan ? "ADDED ✓" : "ADD"; J.sfx("good"); draw() });
    function ship() {
      if (st.over) return; st.over = true; const tb = Math.round(clampN(st.t, 0, T) / T * 300), sv = saved();
      const ev = [...st.cut].map(i => ROWS[i]).filter(r => r.ret > 0 || r.recall);
      let ret = 0, rec = 0; const lines = [];
      for (const r of ev.sort((a, b) => (a.m || 0) - (b.m || 0))) {
        const pct = r.ret * (st.plan ? .3 : 1), cost = Math.round(pct / 100 * UNITS * REPL); ret += cost; if (r.recall) rec += 30000;
        lines.push(`<div class="arc-row" style="border-color:#ff4b4b"><span>Month ${r.m}: <b>${r.n.split("(")[0].trim()}</b> — ${r.txt}${st.plan ? " <i>(test plan caught most)</i>" : ""}</span><b style="color:#ff4b4b">−€${(cost + (r.recall ? 30000 : 0)).toLocaleString()}</b></div>`);
      }
      const gain = Math.round(sv * UNITS), net = gain - ret - rec, sc = clampN(Math.round(2000 + net / 5 + tb), 0, 5000);
      api.stage.innerHTML = `<div class="arc-card"><div class="big">📉</div><div class="arc-say">FIELD RETURNS — 6 months, ${UNITS.toLocaleString()} units sold</div><div id="blog" class="arc-opts" style="gap:5px"></div><div id="bsum" class="arc-say" style="min-height:60px"></div></div>`;
      const log = api.stage.querySelector("#blog"), sum = api.stage.querySelector("#bsum");
      log.innerHTML = `<div class="arc-row" style="border-color:#2ecc71"><span>Month 0: BOM savings (${st.cut.size} cuts${st.plan ? ", incl. test plan" : ""})</span><b style="color:#5dff8a">+€${gain.toLocaleString()}</b></div>`;
      let k = 0; const items = lines.length ? lines : [`<div class="arc-row"><span>Months 1–6: no returns from your cuts. Dull. Perfect.</span><b style="color:#5dff8a">€0</b></div>`];
      const iv = api.interval(() => {
        if (k < items.length) { log.insertAdjacentHTML("beforeend", items[k]); J.sfx(items[k].includes("−€") ? "bad" : "good"); if (items[k].includes("−€")) J.shake(api.stage, 4); k++ }
        else { clearInterval(iv); sum.innerHTML = `NET <b style="color:${net >= 0 ? "#5dff8a" : "#ff4b4b"}">${net >= 0 ? "+" : "−"}€${Math.abs(net).toLocaleString()}</b>${rec ? " (incl. recall)" : ""}`; api.timeout(() => api.end(sc, { line: `Saved €${sv.toFixed(2)}/unit (target €${TARGET.toFixed(2)}) · returns −€${(ret + rec).toLocaleString()} · net ${net >= 0 ? "+" : "−"}€${Math.abs(net).toLocaleString()}`, special: net > 0 && !ev.length && st.cut.size ? "safe" : undefined }), 1800) }
      }, 750);
    }
    api.stage.querySelector("#bship").addEventListener("click", () => { if (!st.cut.size && !st.plan) { J.pop(api.stage, "Cut something first", "50%", "30%", "#ff4b4b"); return } ship() });
    api.dbg.st = st; api.dbg.ship = ship; api.dbg.ROWS = ROWS;
    api.loop(dt => { if (st.over) return; st.t -= dt; if (st.t <= 0) { st.t = 0; ship() } draw() }); draw();
  }
});

/* ============ 9. AUNTIE SAYS (bonus) ============ */
ARC.reg({
  id: "auntie", e: "👵", t: "Auntie Says", c: "#ff8fab", sub: "havetoeatfirst",
  tag: "Simon says, but she is much more worried about you.",
  how: "Only obey when AUNTIE says. If Uncle (or anyone else) says it, do nothing and wait. Three mistakes and she calls your mother. Keys 1–6 work too.",
  lesson: "Requirements come from the person who decides, not from the loudest voice in the corridor. Write down who is allowed to change the spec, and ignore advice that arrives without authority.",
  ranks: [[0, "Disobedient Niece"], [8, "Eats When Told"], [16, "Wears the Jacket"], [26, "Drinks Hot Water Unprompted"], [38, "Auntie's Golden Child"]],
  special: {},
  play(api) {
    const J = api.J, ACT = [["🧥", "wear a jacket"], ["🍚", "eat something"], ["♨️", "drink hot water"], ["😴", "go to sleep early"], ["💍", "get married (some day)"], ["📵", "put the phone down"]];
    const WHO = ["Auntie", "Auntie", "Auntie", "Uncle", "Cousin", "The neighbour"];
    const st = { score: 0, lives: 3, over: false, cmd: null, t: 0, tmax: 2.4, locked: false };
    api.stage.innerHTML = `<div class="arc-card"><div class="arc-hud" id="ah"></div><div class="big" id="ae">👵</div><div class="arc-say" id="asay" style="font-size:17px"></div><div class="arc-timer"><i id="atm"></i></div><div class="arc-grid2" id="abtn"></div><div class="meta" id="ares" style="color:#b9aef0;min-height:20px"></div></div>`;
    const say = api.stage.querySelector("#asay"), hd = api.stage.querySelector("#ah"), em = api.stage.querySelector("#ae"), tm = api.stage.querySelector("#atm"), res = api.stage.querySelector("#ares"), bt = api.stage.querySelector("#abtn");
    bt.innerHTML = ACT.map((a, i) => `<button class="arc-opt" data-i="${i}" style="text-align:center;font-size:20px">${a[0]}<br><small style="font-size:11px">${a[1]}</small></button>`).join("");
    const draw = () => hd.innerHTML = `<span>STREAK ${st.score}</span><span>${"♥".repeat(st.lives)}</span>`;
    function next() { if (st.over) return; const who = WHO[Math.floor(Math.random() * WHO.length)], a = Math.floor(Math.random() * ACT.length); st.cmd = { who, a, real: who === "Auntie" }; st.t = st.tmax = Math.max(1.0, 2.4 - st.score * .04); st.locked = false; em.textContent = who === "Auntie" ? "👵" : who === "Uncle" ? "👴" : who === "Cousin" ? "🧑" : "🧓"; say.innerHTML = `<b>${who} says:</b> ${ACT[a][1]}!`; res.textContent = ""; draw() }
    function wrong(why) { st.lives--; st.locked = true; J.sfx("bad"); J.shake(api.stage, 7); J.flash(api.stage, "#ff0000"); res.textContent = why; draw(); if (st.lives <= 0) { st.over = true; api.timeout(() => api.end(st.score, { line: "Auntie called your mother. Streak " + st.score }), 800) } else api.timeout(next, 900) }
    function right() { st.score++; st.locked = true; J.sfx("good"); J.pop(api.stage, "+1", "50%", "30%", "#5dff8a", true); api.timeout(next, 280) }
    function tap(i) { if (st.over || st.locked || !st.cmd) return; if (!st.cmd.real) return wrong(st.cmd.who + " is not Auntie. You obeyed anyway."); if (i === st.cmd.a) right(); else wrong("Wrong thing. Auntie sighs.") }
    bt.querySelectorAll("button").forEach(b => b.addEventListener("pointerdown", e => { e.preventDefault(); tap(+b.dataset.i) }));
    api.key(k => { const n = parseInt(k, 10); if (n >= 1 && n <= 6) tap(n - 1) });
    api.dbg.st = st; api.dbg.tap = tap;
    api.loop(dt => { if (st.over || st.locked || !st.cmd) return; st.t -= dt; tm.style.width = clampN(st.t / st.tmax * 100, 0, 100) + "%"; if (st.t <= 0) { if (st.cmd.real) wrong("Too slow. She asked twice already."); else { st.locked = true; st.score++; J.sfx("good"); J.pop(api.stage, "+1 (ignored " + st.cmd.who + ")", "50%", "30%", "#5dff8a", true); api.timeout(next, 500) } } });
    next();
  }
});
