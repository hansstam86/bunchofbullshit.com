/* Arcade games 1–3: Whack-a-Scope-Creep, Container Tetris, Flappy Drone (CE Edition) */
const rnd = (a, b) => a + Math.random() * (b - a), pickA = a => a[Math.floor(Math.random() * a.length)], clampN = (v, a, b) => Math.max(a, Math.min(b, v));

/* ============ 1. WHACK-A-SCOPE-CREEP ============ */
ARC.reg({
  id: "whack", e: "🔨", t: "Whack-a-Scope-Creep", c: "#ff8a00", sub: "prdsnobodyread",
  tag: "The spec is frozen. The founders disagree.",
  how: "Tap feature requests to whack them. NEVER tap the red dashed REAL requirements (safety, certification). 45 seconds. 3 compliance cuts = recall.",
  lesson: "Freeze the spec, but never cut compliance. Features are negotiable; safety and certification are not. (Write the compliance list into the PRD on day one so nobody has to whack-think it at 2 a.m.)",
  ranks: [[0, "Intern with a Hammer"], [200, "Junior Spec Wrangler"], [500, "Scope Cop"], [900, "Product Owner (Real)"], [1300, "The Spec Freezer"]],
  special: { clean: ["Compliance Guardian", "Finished a round without cutting a single real requirement."] },
  play(api) {
    const J = api.J, st = { score: 0, combo: 0, lives: 3, creep: 0, t: 45, cuts: 0, over: false };
    const FEAT = [["☕", "Can it also make coffee?"], ["📶", "Add Bluetooth"], ["🤖", "Investor wants AI"], ["⛓️", "Make it blockchain"], ["🌙", "Dark mode (no screen)"], ["5️⃣", "Add 5G"], ["🔦", "Cousin: add a flashlight"], ["🌈", "Marketing: more RGB"], ["🗣️", "Voice assistant named Kevin"], ["📏", "2 mm thinner, same battery"], ["🐕", "Founder's dog controls it"], ["☀️", "Solar panel (inside)"], ["💳", "Subscription for the off switch"], ["🧽", "Also washable. By fire."], ["📱", "There's an app. Somehow."]];
    const REAL = [["🇪🇺", "CE marking"], ["🔋", "Battery safety UN 38.3"], ["🔥", "Fire-retardant housing"], ["🧒", "Small parts: child-safe"], ["⚡", "Charger insulation"], ["♻️", "RoHS declaration"], ["🌡️", "Overheat cut-off"], ["📡", "Radio test (RED)"]];
    api.stage.innerHTML = `<div class="arc-hud" id="wh"></div><div class="arc-holes" id="wholes"></div><div class="arc-meter" style="width:min(100%,420px)" title="scope creep"><i id="wcreep" style="background:#ff8a00;width:0"></i></div><div class="meta" style="color:#8478b8;font-size:11px">SCOPE CREEP METER · full = project dead</div>`;
    const grid = api.stage.querySelector("#wholes"), hud = api.stage.querySelector("#wh");
    const holes = [];
    for (let i = 0; i < 9; i++) { const b = document.createElement("button"); b.className = "arc-hole"; b.setAttribute("aria-label", "hole " + (i + 1)); grid.appendChild(b); const h = { el: b, it: null, ttl: 0, i }; b.addEventListener("pointerdown", ev => { ev.preventDefault(); whack(h) }); holes.push(h) }
    const draw = () => { hud.innerHTML = `<span>⏱ ${Math.ceil(st.t)}s</span><span>⭐ ${st.score}</span><span>🔥 x${st.combo}</span><span>❤️ ${"♥".repeat(st.lives)}</span>`; api.stage.querySelector("#wcreep").style.width = st.creep / 8 * 100 + "%" };
    const finish = line => { if (st.over) return; st.over = true; api.timeout(() => api.end(st.score, { line, special: st.cuts === 0 && line.startsWith("Time") ? "clean" : undefined }), 350) };
    function clear(h) { h.it = null; h.el.innerHTML = "" }
    function whack(h) {
      if (!h.it || h.it.dead || st.over) return; const it = h.it; it.dead = true; h.el.firstChild && h.el.firstChild.classList.add("dead");
      const r = h.el.getBoundingClientRect(), s = api.stage.getBoundingClientRect(), x = r.left - s.left + r.width / 2, y = r.top - s.top + r.height * .3;
      if (it.real) { st.lives--; st.cuts++; st.combo = 0; st.score = Math.max(0, st.score - 100); J.sfx("bad"); J.shake(api.stage, 9); J.flash(api.stage, "#ff0000"); J.pop(api.stage, "COMPLIANCE CUT! −100", x, y, "#ff4b4b", true); if (st.lives <= 0) finish("Recall: you cut compliance 3 times.") }
      else { st.combo++; const m = Math.min(4, 1 + Math.floor(st.combo / 5)), p = 10 * m; st.score += p; J.sfx("hit"); J.shake(api.stage, 3); J.pop(api.stage, "+" + p + (m > 1 ? " x" + m : ""), x, y); }
      api.timeout(() => { if (h.it === it) clear(h) }, 160); draw();
    }
    let spawnAcc = 0;
    api.dbg.st = st; api.dbg.holes = holes; api.dbg.whack = whack;
    api.loop(dt => {
      if (st.over) return; st.t -= dt; spawnAcc -= dt;
      const prog = 1 - st.t / 45, life = 1.35 - .5 * prog, every = .8 - .34 * prog;
      if (spawnAcc <= 0) {
        spawnAcc = every; const free = holes.filter(h => !h.it);
        if (free.length) { const h = pickA(free), real = Math.random() < .2, d = real ? pickA(REAL) : pickA(FEAT); h.it = { real, ttl: life, dead: false }; h.el.innerHTML = `<div class="arc-it${real ? " real" : ""}"><span class="em">${d[0]}</span>${real ? "REAL: " : ""}${d[1]}</div>` }
      }
      for (const h of holes) if (h.it && !h.it.dead) { h.it.ttl -= dt; if (h.it.ttl <= 0) { const it = h.it; clear(h); if (it.real) { st.score += 25; st.combo += 0; J.sfx("good") } else { st.creep++; st.combo = 0; J.sfx("tick"); J.shake(api.stage, 2); if (st.creep >= 8) finish("Scope creep killed the project.") } } }
      if (st.t <= 0 && !st.over) { st.t = 0; finish("Time! Spec frozen at " + st.score + " pts.") }
      draw();
    });
    draw();
  }
});

/* ============ 2. CONTAINER TETRIS ============ */
ARC.reg({
  id: "container", e: "🚢", t: "Container Tetris", c: "#26c6da", sub: "shippingcontainers",
  tag: "The ship leaves in 80 seconds. With or without your cartons.",
  how: "Stack cartons into the 40ft HQ container. ←/→ move, ↑ rotate, ↓ soft drop, SPACE hard drop (or the buttons). Don't stack on fragile 🥚 cartons. Score = fill %.",
  lesson: "Carton dimensions decide freight cost. A few millimetres on a master carton can drop a whole pallet layer — design the box to the pallet and the container, not the other way round.",
  ranks: [[0, "Air Freight Addict"], [40, "Half-Empty Boat"], [58, "Dock Worker"], [72, "Container Whisperer"], [84, "Cubic Metre God"]],
  special: { cube: ["Freight Wizard", "Reached 90% container fill."] },
  play(api) {
    const J = api.J, C = 10, R = 14, S = 30, ox = 15, oy = 15, cv = api.canvas(330, 450), g = cv.g, P = new J.Parts();
    const SHAPES = [
      { n: "Carton 2×2", c: "#c8935a", cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },
      { n: "Long box 3×1", c: "#b57f48", cells: [[0, 0], [1, 0], [2, 0]] },
      { n: "Carton 2×1", c: "#d6a366", cells: [[0, 0], [1, 0]] },
      { n: "Small box", c: "#e0b27a", cells: [[0, 0]] },
      { n: "Odd sample (L)", c: "#9c6b3c", cells: [[0, 0], [0, 1], [0, 2], [1, 2]] },
      { n: "Odd sample (T)", c: "#a8743f", cells: [[0, 0], [1, 0], [2, 0], [1, 1]] },
      { n: "Big carton 3×2", c: "#bf8a50", cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
      { n: "Banana crate 🍌", c: "#f5d033", cells: [[0, 0], [1, 0]], banana: true },
    ];
    const grid = Array.from({ length: R }, () => Array(C).fill(null));
    const st = { t: 80, fill: 0, over: false, pid: 0, acc: 0, crushed: 0 };
    const norm = cells => { const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])); return cells.map(c => [c[0] - mx, c[1] - my]) };
    const rot = cells => norm(cells.map(([x, y]) => [-y, x]));
    const newPiece = () => { const s = pickA(SHAPES); return { s, cells: s.cells.map(c => c.slice()), x: 3, y: 0, frag: !s.banana && Math.random() < .22, id: ++st.pid } };
    let cur = newPiece(), nxt = newPiece();
    const fits = (cells, x, y) => cells.every(([cx, cy]) => { const gx = x + cx, gy = y + cy; return gx >= 0 && gx < C && gy < R && (gy < 0 || !grid[gy][gx]) });
    const calcFill = () => { let n = 0; for (const r of grid) for (const c of r) if (c && !c.crushed) n++; st.fill = Math.round(n / (C * R) * 100); return st.fill };
    function lock() {
      for (const [cx, cy] of cur.cells) { const gx = cur.x + cx, gy = cur.y + cy; if (gy >= 0) grid[gy][gx] = { c: cur.s.c, frag: cur.frag, id: cur.id, banana: cur.s.banana } }
      /* crush check: did we land on a fragile piece? */
      const crushedIds = new Set();
      for (const [cx, cy] of cur.cells) { const bx = cur.x + cx, by = cur.y + cy + 1; if (by < R) { const b = grid[by][bx]; if (b && b.id !== cur.id && b.frag && !b.crushed) crushedIds.add(b.id) } }
      if (crushedIds.size) { for (const r of grid) for (const c of r) if (c && crushedIds.has(c.id)) c.crushed = true; st.crushed += crushedIds.size; J.sfx("bad"); J.shake(api.stage, 8); P.text(165, 200, "CRUSHED! FRAGILE!", "#ff4b4b", 18) }
      else { J.sfx("hit"); J.shake(api.stage, 2) }
      if (cur.s.banana) P.text(165, 120, "🍌 Lee approves", "#ffe14a", 16);
      P.burst(ox + (cur.x + 1) * S, oy + (cur.y + 1) * S, 8, ["#d6a366", "#fff"], 100);
      calcFill();
      cur = nxt; nxt = newPiece(); cur.x = Math.floor((C - 3) / 2);
      if (!fits(cur.cells, cur.x, cur.y)) over("Container full to the roof: " + st.fill + "%");
    }
    function over(line) { if (st.over) return; st.over = true; api.timeout(() => api.end(st.fill, { line: line + (st.crushed ? ` · ${st.crushed} fragile carton(s) crushed` : ""), special: st.fill >= 90 ? "cube" : undefined }), 500) }
    const move = dx => { if (!st.over && fits(cur.cells, cur.x + dx, cur.y)) { cur.x += dx; J.sfx("tick") } };
    const rotate = () => { if (st.over) return; const r = rot(cur.cells); for (const k of [0, -1, 1, -2, 2]) if (fits(r, cur.x + k, cur.y)) { cur.cells = r; cur.x += k; J.sfx("flap"); return } };
    const down = () => { if (st.over) return false; if (fits(cur.cells, cur.x, cur.y + 1)) { cur.y++; return true } lock(); return false };
    const hard = () => { if (st.over) return; while (fits(cur.cells, cur.x, cur.y + 1)) cur.y++; lock() };
    api.repeat = true;
    api.key(k => { if (k === "ArrowLeft") move(-1); else if (k === "ArrowRight") move(1); else if (k === "ArrowUp" || k === "z" || k === "Z") rotate(); else if (k === "ArrowDown") down(); else if (k === " ") hard() });
    const ctl = document.createElement("div"); ctl.className = "arc-ctl";
    ctl.innerHTML = `<button data-a="l">◀</button><button data-a="r2">⟳</button><button data-a="r">▶</button><button data-a="d">▼</button><button data-a="h">⤓ DROP</button>`;
    api.stage.appendChild(ctl);
    ctl.querySelectorAll("button").forEach(b => b.addEventListener("pointerdown", e => { e.preventDefault(); const a = b.dataset.a; if (a === "l") move(-1); else if (a === "r") move(1); else if (a === "r2") rotate(); else if (a === "d") down(); else hard() }));
    api.dbg.st = st; api.dbg.grid = grid; api.dbg.cur = () => cur; api.dbg.hard = hard;
    function drawCell(x, y, c, frag, crushed, banana) {
      const px = ox + x * S, py = oy + y * S; g.fillStyle = crushed ? "#555" : c; g.fillRect(px + 1, py + 1, S - 2, S - 2);
      g.strokeStyle = crushed ? "#333" : "rgba(60,30,0,.7)"; g.lineWidth = 1.5; g.strokeRect(px + 1.5, py + 1.5, S - 3, S - 3);
      g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(px + S / 2 - 2, py + 2, 4, S - 4);
      if (frag && !crushed) { g.strokeStyle = "#ff4b4b"; g.lineWidth = 2; g.strokeRect(px + 3, py + 3, S - 6, S - 6); g.font = "13px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText("🥚", px + S / 2, py + S / 2) }
      if (banana) { g.font = "14px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("🍌", px + S / 2, py + S / 2) }
    }
    api.loop(dt => {
      if (!st.over) { st.t -= dt; st.acc += dt; const spd = Math.max(.28, .65 - (80 - st.t) / 80 * .35); if (st.acc >= spd) { st.acc = 0; down() } if (st.t <= 0) { st.t = 0; over("The ship left with " + st.fill + "% fill") } }
      P.update(dt);
      g.clearRect(0, 0, 330, 450); g.fillStyle = "#07151a"; g.fillRect(0, 0, 330, 450);
      g.fillStyle = "#0e2a33"; g.fillRect(ox, oy, C * S, R * S); g.strokeStyle = "#26c6da"; g.lineWidth = 3; g.strokeRect(ox - 2, oy - 2, C * S + 4, R * S + 4);
      g.strokeStyle = "rgba(38,198,218,.12)"; g.lineWidth = 1; for (let i = 1; i < C; i++) { g.beginPath(); g.moveTo(ox + i * S, oy); g.lineTo(ox + i * S, oy + R * S); g.stroke() } for (let j = 1; j < R; j++) { g.beginPath(); g.moveTo(ox, oy + j * S); g.lineTo(ox + C * S, oy + j * S); g.stroke() }
      for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const c = grid[y][x]; if (c) drawCell(x, y, c.c, c.frag, c.crushed, c.banana) }
      if (!st.over) { let gy = cur.y; while (fits(cur.cells, cur.x, gy + 1)) gy++; g.globalAlpha = .25; for (const [cx, cy] of cur.cells) drawCell(cur.x + cx, gy + cy, cur.s.c, false); g.globalAlpha = 1; for (const [cx, cy] of cur.cells) drawCell(cur.x + cx, cur.y + cy, cur.s.c, cur.frag, false, cur.s.banana) }
      P.draw(g);
    });
    const hudT = api.interval(() => api.hud(`<span>⏱ ${Math.ceil(st.t)}s</span><span>📦 FILL ${st.fill}%</span><span>NEXT: ${nxt.s.n}${nxt.frag ? " 🥚 FRAGILE" : ""}</span>`), 150);
    api.hud(`<span>⏱ 80s</span><span>📦 FILL 0%</span><span>NEXT: ${nxt.s.n}</span>`);
  }
});

/* ============ 3. FLAPPY DRONE (CE EDITION) ============ */
ARC.reg({
  id: "drone", e: "🚁", t: "Flappy Drone (CE Edition)", c: "#7cff6b", sub: "ceeverything",
  tag: "Every gap is a test. The Notified Body is hungry.",
  how: "Tap / click / SPACE to flap. Fly through the gaps (each is a compliance test). Grab 📡 pre-scans to push the Notified Body pigeon back. If it catches you: certification delayed.",
  lesson: "Pre-scan early. A cheap pre-compliance scan in the lab on a breadboard-stage prototype costs hours, a failed formal test late costs weeks and a redesign.",
  ranks: [[0, "Breadboard Pilot"], [6, "Pre-Compliance Rookie"], [14, "Lab Regular"], [26, "CE Sorcerer"], [40, "Notified Body's Nightmare"]],
  special: { scan: ["Pre-Scan Pro", "Collected 5 pre-scans in one flight."] },
  play(api) {
    const J = api.J, W = 360, H = 540, cv = api.canvas(W, H), g = cv.g, P = new J.Parts();
    const TESTS = ["EMC", "DROP", "IP67", "RED", "UN38.3", "ESD", "SAR", "BURN-IN", "RoHS", "CE"];
    const st = { y: 270, vy: 0, started: false, over: false, scroll: 0, gaps: 0, scans: 0, dist: 100, t: 0, next: 0 };
    const pipes = [], pickups = [];
    const spawn = x => { const cy = rnd(150, H - 150), n = TESTS[st.next++ % TESTS.length]; pipes.push({ x, cy, gap: 150, w: 54, n, passed: false }); if (st.next % 3 === 0) pickups.push({ x: x + 130, y: rnd(120, H - 120), got: false }) };
    for (let i = 0; i < 4; i++) spawn(420 + i * 200);
    const flap = () => { if (st.over) return; st.started = true; st.vy = -300; J.sfx("flap"); P.burst(90, st.y + 10, 3, ["#7cff6b", "#fff"], 40) };
    cv.c.addEventListener("pointerdown", e => { e.preventDefault(); flap() }); api.key(k => { if (k === " " || k === "ArrowUp") flap() });
    const die = why => { if (st.over) return; st.over = true; J.sfx("boom"); J.shake(api.stage, 10); J.flash(api.stage, "#ff0000"); P.burst(90, st.y, 24, ["#ff4b4b", "#ffd400", "#fff"], 220); api.timeout(() => api.end(st.gaps + st.scans * 2, { line: why + ` · ${st.gaps} tests passed, ${st.scans} pre-scans`, special: st.scans >= 5 ? "scan" : undefined }), 700) };
    api.dbg.st = st; api.dbg.flap = flap; api.dbg.pipes = pipes;
    const DX = 90;
    api.loop(dt => {
      st.t += dt; P.update(dt);
      if (!st.over && st.started) {
        const sp = 125 + Math.min(70, st.gaps * 2.2);
        st.vy += 900 * dt; st.y += st.vy * dt; st.scroll += sp * dt;
        for (const p of pipes) p.x -= sp * dt; for (const k of pickups) k.x -= sp * dt;
        while (pipes.length && pipes[0].x < -80) pipes.shift(); while (pickups.length && pickups[0].x < -40) pickups.shift();
        if (pipes[pipes.length - 1].x < W - 40) spawn(pipes[pipes.length - 1].x + 205);
        st.dist -= (5 + st.gaps * .12) * dt;
        for (const p of pipes) {
          if (!p.passed && p.x + p.w < DX - 12) { p.passed = true; st.gaps++; J.sfx("good"); P.text(DX + 30, st.y - 24, "✔ " + p.n, "#7cff6b", 14) }
          if (DX + 12 > p.x && DX - 12 < p.x + p.w && (st.y - 10 < p.cy - p.gap / 2 || st.y + 10 > p.cy + p.gap / 2)) die("Failed the " + p.n + " test")
        }
        for (const k of pickups) if (!k.got && Math.abs(k.x - DX) < 22 && Math.abs(k.y - st.y) < 24) { k.got = true; st.scans++; st.dist = Math.min(100, st.dist + 30); J.sfx("coin"); P.burst(k.x, k.y, 12, ["#26f0ff", "#fff"], 120); P.text(k.x, k.y - 16, "PRE-SCAN +30", "#26f0ff", 13) }
        if (st.y < 8 || st.y > H - 8) die("Hit the ceiling/floor of the test chamber");
        if (st.dist <= 0) die("The Notified Body caught you: certification delayed");
      }
      g.fillStyle = "#04121a"; g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(124,255,107,.06)"; for (let i = 0; i < 14; i++) { const x = ((i * 77 - st.scroll * .3) % 400 + 400) % 400 - 20; g.fillRect(x, 0, 2, H) }
      for (const p of pipes) {
        g.fillStyle = "#1c3b2c"; g.strokeStyle = "#7cff6b"; g.lineWidth = 2;
        g.fillRect(p.x, 0, p.w, p.cy - p.gap / 2); g.strokeRect(p.x, -2, p.w, p.cy - p.gap / 2 + 2);
        g.fillRect(p.x, p.cy + p.gap / 2, p.w, H); g.strokeRect(p.x, p.cy + p.gap / 2, p.w, H);
        g.fillStyle = "#7cff6b"; g.font = "bold 11px monospace"; g.textAlign = "center"; g.fillText("TEST", p.x + p.w / 2, p.cy - p.gap / 2 - 18); g.fillText(p.n, p.x + p.w / 2, p.cy - p.gap / 2 - 6);
        g.fillStyle = "rgba(124,255,107,.12)"; g.fillRect(p.x, p.cy - p.gap / 2, p.w, p.gap);
      }
      g.font = "24px serif"; g.textAlign = "center"; g.textBaseline = "middle"; for (const k of pickups) if (!k.got) g.fillText("📡", k.x, k.y + Math.sin(st.t * 5) * 3);
      /* pigeon */
      const px = -30 + (1 - st.dist / 100) * (DX - 10 + 30), py = st.over ? st.y : st.y + Math.sin(st.t * 6) * 14 * (st.dist / 100) + 10;
      g.font = (28 + (1 - st.dist / 100) * 20) + "px serif"; g.fillText("🐦", px, py);
      if (st.dist < 45) { g.font = "bold 10px monospace"; g.fillStyle = "#ff4b4b"; g.fillText("NOTIFIED BODY", px + 20, py - 30) }
      if (!st.over) { g.fillStyle = "rgba(124,255,107,.22)"; g.beginPath(); g.arc(DX, st.y, 20, 0, 6.28); g.fill(); g.save(); g.translate(DX, st.y); g.rotate(clampN(st.vy / 700, -.5, .7)); g.font = "30px serif"; g.fillText("🚁", 0, 0); g.restore() }
      g.fillStyle = "#26f0ff"; g.textAlign = "left"; g.font = "bold 11px monospace"; g.fillText("NOTIFIED BODY DISTANCE", 10, 18); g.fillStyle = "#000"; g.fillRect(10, 24, 120, 8); g.fillStyle = st.dist < 30 ? "#ff4b4b" : "#26f0ff"; g.fillRect(10, 24, 120 * Math.max(0, st.dist) / 100, 8);
      g.fillStyle = "#fff"; g.textAlign = "right"; g.font = "bold 22px monospace"; g.fillText(String(st.gaps + st.scans * 2), W - 12, 28);
      if (!st.started) { g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 20px monospace"; g.fillText("TAP TO FLAP", W / 2, H / 2 + 70) }
      P.draw(g);
    });
  }
});
