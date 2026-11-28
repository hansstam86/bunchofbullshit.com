/* bunchofbullshit — round 18: Solder-Spider's Night Patrol (#/spider). Idea by u/Pstam 🕷️.
   Parody only: a tiny spider under the reflow oven. No relation to any famous spider. Our lawyers are raccoons. */
R9_LINKS.push(["#/spider","🕷️","Solder-Spider's Night Patrol"]);
function r18Route(k,seg){ if(k==="spider"){ arcShell("spider"); return true } return false }

ARC.reg({
  id: "spider", e: "🕷️", t: "Solder-Spider's Night Patrol", c: "#7b1fa2", sub: "canteen1130",
  tag: "Cold joints appear at night. Your friendly neighbourhood Solder-Spider is on it. Mostly.",
  how: "Cold joints (dull, cracked pads) pop up on the PCB. Tap them before the SPIDER-SENSE meter fills. Tapping a healthy pad is clumsy (+meter). Auntie Mei will shout dinner: tap the 🥟 to eat first. 45 seconds. Idea by u/Pstam 🕷️",
  lesson: "A cold joint looks fine until it doesn't: dull, grainy, no wetting. Most come from a bad thermal profile (not enough time above liquidus, or a pad that never got hot). With great solder comes great responsibility... to check your thermal profile, and inspect before you ship.",
  ranks: [[0, "Dangling Thread"], [150, "Under-The-Oven Intern"], [350, "Night Shift Spider"], [600, "Reflow Whisperer"], [850, "Friendly Neighbourhood Solder-Spider"]],
  special: { dumplings: ["Not My Nephew", "Ate both of Auntie Mei's dumplings. She noticed."] },
  play(api) {
    const J = api.J, N = 30, st = { t: 45, score: 0, meter: 0, fixed: 0, combo: 0, over: false, ate: 0, cold: {}, dinner: false };
    api.stage.innerHTML = `<div class="arc-hud" id="spH"></div><div class="r18wrap" id="spW"><div class="arc-meter" title="spider-sense" style="width:100%"><i id="spM" style="background:#ff4b4b;width:0"></i></div><div class="r18pcb" id="spB">${Array.from({ length: N }, (_, i) => `<button class="r18pad" data-i="${i}" aria-label="solder joint ${i + 1}"><span></span></button>`).join("")}</div><div class="arc-note r18say" id="spS">🕷️ "Spider-sense tingling. Probably the oven."</div><div class="arc-note" style="text-align:center;font-size:11px">idea by u/Pstam 🕷️ · no relation to any famous spider</div></div>`;
    const hud = api.stage.querySelector("#spH"), say = api.stage.querySelector("#spS"), wrap = api.stage.querySelector("#spW");
    const pads = [...api.stage.querySelectorAll(".r18pad")]; wrap.style.position = "relative";
    const draw = () => { hud.innerHTML = `<span>⏱ ${Math.ceil(st.t)}s</span><span>⭐ ${st.score}</span><span>🔧 ${st.fixed}</span><span>🔥 x${Math.max(1, st.combo)}</span>`; api.stage.querySelector("#spM").style.width = Math.min(100, st.meter) + "%" };
    const talk = s => { say.textContent = s };
    function spawn() {
      const free = pads.map((p, i) => i).filter(i => !st.cold[i] && !(st.dumpPad === i)); if (!free.length) return;
      const i = free[Math.floor(Math.random() * free.length)]; const life = Math.max(1.6, 3.4 - (45 - st.t) / 30);
      st.cold[i] = life; pads[i].classList.add("cold");
    }
    function over(line) { if (st.over) return; st.over = true; const sc = Math.min(1800, Math.max(0, Math.round(st.score + st.t * 2))); api.timeout(() => api.end(sc, { line: line + ` ${st.fixed} joints fixed.`, special: st.ate >= 2 ? "dumplings" : undefined }), 350) }
    function tap(i) {
      if (st.over) return; const p = pads[i];
      if (st.dumpPad === i) { st.dumpPad = null; p.classList.remove("dump"); st.ate++; st.score += 50; st.meter = Math.max(0, st.meter - 20); J.sfx("win"); talk(st.ate > 1 ? "Auntie Mei: \"Another one?! He is NOT my nephew.\"" : "Auntie Mei: \"Eat first. Then work. He's not my nephew.\""); draw(); return }
      if (st.cold[i]) { delete st.cold[i]; p.classList.remove("cold"); p.classList.add("fixed"); setTimeout(() => p.classList.remove("fixed"), 500); st.fixed++; st.combo++; const pts = 10 + Math.min(st.combo, 6) * 2; st.score += pts; J.sfx("good"); J.pop(wrap, "+" + pts, p.offsetLeft + 8, p.offsetTop - 4, "#9cff9c"); if (st.combo % 5 === 0) talk(["🕷️ \"Wetting looks great.\"", "🕷️ \"Fillet: concave. Chef's kiss.\"", "🕷️ \"Check your thermal profile!\""][Math.floor(Math.random() * 3)]) }
      else { st.meter += 8; st.combo = 0; J.sfx("bad"); J.shake(api.stage, 3); J.pop(wrap, "oops", p.offsetLeft, p.offsetTop - 4, "#ff8080"); talk("🕷️ \"That one was fine. I was just checking. Totally.\"") }
      draw(); if (st.meter >= 100) over("Spider-sense overload. The board shipped anyway.");
    }
    pads.forEach((p, i) => p.addEventListener("pointerdown", e => { e.preventDefault(); tap(i) }));
    api.key(k => { const n = parseInt(k, 10); if (n >= 1 && n <= 9) tap(n - 1) });
    let acc = 0, dtick = 0;
    api.interval(() => {
      if (st.over) return; const dt = .2; st.t -= dt; acc += dt; dtick += dt;
      for (const i of Object.keys(st.cold)) { st.cold[i] -= dt; if (st.cold[i] <= 0) { delete st.cold[i]; pads[i].classList.remove("cold"); st.meter += 14; st.combo = 0; J.sfx("tick"); talk("🕷️ \"Tingle tingle. A joint cracked.\"") } }
      const rate = .75 + (45 - st.t) / 45 * 1.1; if (acc >= 1 / rate) { acc = 0; spawn() }
      st.meter = Math.max(0, st.meter - .12);
      if (!st.dinner && st.t < 28) { st.dinner = true; const free = pads.map((p, i) => i).filter(i => !st.cold[i]); const i = free[Math.floor(Math.random() * free.length)]; st.dumpPad = i; pads[i].classList.add("dump"); talk("👵 Auntie Mei: \"DINNER! Eat first!\" (tap the 🥟)"); J.sfx("coin") }
      if (st.dinner && !st.dinner2 && st.t < 12) { st.dinner2 = true; const free = pads.map((p, i) => i).filter(i => !st.cold[i] && i !== st.dumpPad); const i = free[Math.floor(Math.random() * free.length)]; if (st.dumpPad != null) { pads[st.dumpPad].classList.remove("dump") } st.dumpPad = i; pads[i].classList.add("dump"); talk("👵 Auntie Mei: \"DINNER AGAIN! Dumplings are not nephew-only!\"") }
      if (st.t <= 0) { st.t = 0; over("Dawn. The board survives. So does the spider.") } draw();
    }, 200);
    draw();
  }
});
