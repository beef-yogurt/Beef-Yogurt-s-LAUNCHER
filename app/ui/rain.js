// The way into a game: the code starts in the player's little window, the window grows until it fills the screen, and you fly on through it until the game takes over.
const Rain = (() => {
  const c = document.getElementById('rain'), g = c.getContext('2d'); let on = false, t0 = 0, cols = [], atlas, set = '', gate = null, word = '', full = 0, bits = null;
  const N = 260, S = 48, rnd = (a, b) => a + Math.random() * (b - a), fresh = (z = rnd(1, 9)) => ({ x: rnd(-7, 7), y: rnd(-5, 5), z, v: rnd(1.4, 3.6), n: 8 + Math.random() * 14 | 0, s: Math.random() * 999 | 0 });
  function draw(now) {
    if (!on) return; const t = (now - t0) / 1000, w = c.width, h = c.height, cx = gate ? gate.x : w / 2, cy = gate ? gate.y : h / 2, kk = gate ? gate.k : 1, f = h * .9 * kk, go = 1.2 + Math.min(1, t / 1.6) ** 2 * 11, dt = Math.min(.05, (now - draw.last) / 1000); draw.last = now;
    g.globalAlpha = 1; g.fillStyle = `rgba(0,6,2,${Math.min(1, .25 + t * .75)})`; g.fillRect(0, 0, w, h); cols.sort((a, b) => b.z - a.z);
    for (const q of cols) {
      q.z -= go * dt; q.y += q.v * dt; if (q.z < .25) Object.assign(q, fresh(9)); const k = f / q.z, sz = .3 * k; if (sz < 1.6) continue; const x = cx + q.x * k - sz / 2, fog = Math.min(1, (9.4 - q.z) / 5) * Math.min(1, t * 2.2); if (x < -sz || x > w) continue;
      for (let i = 0; i < q.n; i++) { const y = cy + (q.y - i * .3) * k; if (y < -sz || y > h) continue; g.globalAlpha = fog * (1 - i / q.n); g.drawImage(atlas, ((q.s + i * 7 + (i % 3 ? 0 : now / 90 | 0)) % set.length) * S, i ? 0 : S, S, S, x, y, sz, sz); }
    }
    if (word) spell(now, w, h, cx, cy);
    g.globalAlpha = Math.max(0, 1 - t * 1.8); if (g.globalAlpha > 0) { const r = (.05 + t * 1.6) * w * Math.max(.15, kk), q = g.createRadialGradient(cx, cy, 0, cx, cy, r); q.addColorStop(0, '#eafff0'); q.addColorStop(.4, '#8dffb0aa'); q.addColorStop(1, '#39e36a00'); g.fillStyle = q; g.fillRect(0, 0, w, h); } requestAnimationFrame(draw);
  }
  /** the word on the player's window. It grows with the window, and once it fills the screen it comes apart into code and falls away */
  function spell(now, w, h, cx, cy) {
    const big = Math.min(w * .19, h * .5), px = gate ? Math.min(big, gate.tall * .6) : big; if (gate || !full) full = now; const t = (now - full) / 1000 - .12; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (t < .4) { const a = 1 - Math.max(0, t) / .4; g.save(); g.translate(cx, cy + px * .04); if (gate) g.rotate(gate.turn); g.font = `400 ${px}px Pixel`; g.globalAlpha = .72 * a; g.fillStyle = '#000602'; const tw = g.measureText(word).width; g.fillRect(-tw * .56, -px * .56, tw * 1.12, px * 1.12); g.globalAlpha = a; g.shadowColor = '#4dffc3'; g.shadowBlur = px * .25; g.fillStyle = '#8dffdc'; g.fillText(word, 0, 0); g.restore(); }
    if (gate || t < 0) return;
    if (!bits) {
      const s = Math.max(5, big / 15), o = document.createElement('canvas'); o.width = Math.ceil(w / s); o.height = Math.ceil(h / s); const p = o.getContext('2d'); p.font = `400 ${big / s}px Pixel`; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillStyle = '#fff'; p.fillText(word, o.width / 2, o.height / 2 + big / s * .04); const d = p.getImageData(0, 0, o.width, o.height).data; bits = [];
      for (let y = 0; y < o.height; y++) for (let x = 0; x < o.width; x++) if (d[(y * o.width + x) * 4 + 3] > 110) bits.push({ x: x * s, y: y * s, s: s * 1.35, c: Math.random() * 999 | 0, w: .25 + Math.random() * .75 + (1 - y / o.height) * .25, v: rnd(.5, 1.5) });
    }
    if (t > 3) { word = ''; bits = null; return; }
    for (const b of bits) { const u = Math.max(0, t - b.w), y = b.y + u * u * h * .9 * b.v, a = Math.min(1, t / .3) * Math.max(0, 1 - u / 1.1); if (a <= 0 || y > h) continue; g.globalAlpha = a; g.drawImage(atlas, ((b.c + (now / 110 | 0)) % set.length) * S, u > 0 ? 0 : S, S, S, b.x, y, b.s, b.s); }
  }
  return {
    start(name, says = '') { word = says; bits = null; full = 0; set = (name.toUpperCase().replace(/[^A-Z]/g, '') + '0123456789<>[]{}#*+=').slice(0, 40); atlas = document.createElement('canvas'); atlas.width = S * set.length; atlas.height = S * 2; const a = atlas.getContext('2d'); a.font = `700 ${S * .92}px Pixel`; a.textAlign = 'center'; a.textBaseline = 'middle'; [...set].forEach((l, i) => { a.fillStyle = '#39e36a'; a.fillText(l, (i + .5) * S, S * .54); a.fillStyle = '#e6ffec'; a.fillText(l, (i + .5) * S, S * 1.54); }); c.width = innerWidth; c.height = innerHeight; cols = Array.from({ length: N }, () => fresh()); c.hidden = false; g.clearRect(0, 0, c.width, c.height); on = true; t0 = draw.last = performance.now(); requestAnimationFrame(draw); },
    /** where the player's window is on the screen right now, corner by corner. Nothing: it fills the screen */
    port(q) { if (!q) { gate = null; c.style.clipPath = ''; return; } const x = q.map(p => p[0]), y = q.map(p => p[1]), tall = Math.max(...y) - Math.min(...y); gate = { x: (Math.min(...x) + Math.max(...x)) / 2, y: (Math.min(...y) + Math.max(...y)) / 2, k: Math.min(1, Math.max(.075, tall * 1.5 / innerHeight)), tall: Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]), turn: Math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]) }; c.style.clipPath = `polygon(${q.map(p => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`; },
    stop() { on = false; c.hidden = true; gate = bits = null; word = ''; c.style.clipPath = ''; },
  };
})();
