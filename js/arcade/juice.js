/* bunchofbullshit arcade — juice: screen shake, particles, popups, WebAudio blips (muted by default).
   Own implementation. Respects prefers-reduced-motion. No external libs. */
const JUICE = (() => {
  const reduced = () => { try { return matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) { return false; } };
  let ac = null;
  const J = {
    on: false,
    reduced,
    init() { try { J.on = JSON.parse(localStorage.getItem("arc_snd") || "false") === true; } catch (e) { J.on = false; } },
    toggle() { J.on = !J.on; try { localStorage.setItem("arc_snd", JSON.stringify(J.on)); } catch (e) { } if (J.on) J.beep(660, .08, "square", .06); return J.on; },
    beep(f, d, type, vol, slide) {
      if (!J.on) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === "suspended") ac.resume();
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
        o.type = type || "square"; o.frequency.setValueAtTime(f, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t + d);
        g.gain.setValueAtTime(vol == null ? .07 : vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02);
      } catch (e) { }
    },
    sfx(n) {
      const m = { hit: [520, .07, "square", .07, 900], good: [740, .1, "triangle", .08, 1200], bad: [180, .18, "sawtooth", .07, 70], coin: [988, .06, "square", .06, 1318], boom: [110, .3, "sawtooth", .09, 40], tick: [880, .03, "square", .04], win: [523, .25, "triangle", .08, 1046], flap: [420, .06, "square", .05, 640], laugh: [300, .12, "square", .05, 200] };
      const a = m[n]; if (a) J.beep(...a);
    },
    shake(el, mag) {
      if (!el || reduced()) return;
      mag = mag || 6; el.style.setProperty("--shk", mag + "px");
      el.classList.remove("arc-shake"); void el.offsetWidth; el.classList.add("arc-shake");
      clearTimeout(el._shk); el._shk = setTimeout(() => el.classList.remove("arc-shake"), 380);
    },
    flash(el, color) {
      if (!el || reduced()) return;
      const f = document.createElement("div"); f.className = "arc-flash"; f.style.background = color || "#fff"; el.appendChild(f);
      setTimeout(() => f.remove(), 260);
    },
    /* DOM popup inside a position:relative container; x,y in px (or % strings) */
    pop(host, text, x, y, color, big) {
      if (!host) return;
      const p = document.createElement("div"); p.className = "arc-pop" + (big ? " big" : "");
      p.textContent = text; p.style.left = typeof x === "number" ? x + "px" : x; p.style.top = typeof y === "number" ? y + "px" : y;
      if (color) p.style.color = color; if (reduced()) p.style.animation = "none";
      host.appendChild(p); setTimeout(() => p.remove(), reduced() ? 700 : 950);
    },
  };
  /* canvas particle + floating text system */
  J.Parts = class {
    constructor() { this.p = []; this.t = []; }
    burst(x, y, n, colors, spd) {
      if (reduced()) n = Math.min(n, 4); colors = colors || ["#ff4500", "#ffd400", "#fff"]; spd = spd || 160;
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = (.3 + Math.random()) * spd; this.p.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: .5 + Math.random() * .5, max: 1, c: colors[i % colors.length], r: 2 + Math.random() * 3 }); }
    }
    text(x, y, s, c, size) { this.t.push({ x, y, s, c: c || "#fff", life: .9, size: size || 16 }); }
    update(dt) {
      for (const q of this.p) { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 380 * dt; }
      for (const q of this.t) { q.life -= dt; q.y -= 38 * dt; }
      this.p = this.p.filter(q => q.life > 0); this.t = this.t.filter(q => q.life > 0);
    }
    draw(g) {
      for (const q of this.p) { g.globalAlpha = Math.max(0, Math.min(1, q.life * 2)); g.fillStyle = q.c; g.fillRect(q.x - q.r / 2, q.y - q.r / 2, q.r, q.r); }
      g.textAlign = "center";
      for (const q of this.t) { g.globalAlpha = Math.max(0, Math.min(1, q.life * 1.6)); g.font = "bold " + q.size + "px monospace"; g.lineWidth = 3; g.strokeStyle = "#000"; g.strokeText(q.s, q.x, q.y); g.fillStyle = q.c; g.fillText(q.s, q.x, q.y); }
      g.globalAlpha = 1;
    }
  };
  J.init();
  return J;
})();
