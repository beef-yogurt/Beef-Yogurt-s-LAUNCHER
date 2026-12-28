// The way into a game: you fly forward through falling code until the game's own window takes over.
const Rain = (() => {
  const c = document.getElementById('rain'), g = c.getContext('2d'); let on = false, t0 = 0, cols = [], atlas, set = '';
  const N = 260, S = 48, rnd = (a, b) => a + Math.random() * (b - a), fresh = (z = rnd(1, 9)) => ({ x: rnd(-7, 7), y: rnd(-5, 5), z, v: rnd(1.4, 3.6), n: 8 + Math.random() * 14 | 0, s: Math.random() * 999 | 0 });
  function draw(now) {
    if (!on) return; const t = (now - t0) / 1000, w = c.width, h = c.height, f = h * .9, go = 1.2 + Math.min(1, t / 1.6) ** 2 * 11, dt = Math.min(.05, (now - draw.last) / 1000); draw.last = now;
    g.globalAlpha = 1; g.fillStyle = `rgba(0,6,2,${Math.min(1, .25 + t * .75)})`; g.fillRect(0, 0, w, h); cols.sort((a, b) => b.z - a.z);
    for (const q of cols) {
      q.z -= go * dt; q.y += q.v * dt; if (q.z < .25) Object.assign(q, fresh(9)); const k = f / q.z, sz = .3 * k; if (sz < 3) continue; const x = w / 2 + q.x * k - sz / 2, fog = Math.min(1, (9.4 - q.z) / 5) * Math.min(1, t * 2.2); if (x < -sz || x > w) continue;
      for (let i = 0; i < q.n; i++) { const y = h / 2 + (q.y - i * .3) * k; if (y < -sz || y > h) continue; g.globalAlpha = fog * (1 - i / q.n); g.drawImage(atlas, ((q.s + i * 7 + (i % 3 ? 0 : now / 90 | 0)) % set.length) * S, i ? 0 : S, S, S, x, y, sz, sz); }
    }
    g.globalAlpha = Math.max(0, 1 - t * 1.8); if (g.globalAlpha > 0) { const r = (.05 + t * 1.6) * w, q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r); q.addColorStop(0, '#eafff0'); q.addColorStop(.4, '#8dffb0aa'); q.addColorStop(1, '#39e36a00'); g.fillStyle = q; g.fillRect(0, 0, w, h); } requestAnimationFrame(draw);
  }
  return {
    start(name) { set = (name.toUpperCase().replace(/[^A-Z]/g, '') + '0123456789<>[]{}#*+=').slice(0, 40); atlas = document.createElement('canvas'); atlas.width = S * set.length; atlas.height = S * 2; const a = atlas.getContext('2d'); a.font = `700 ${S * .92}px Pixel`; a.textAlign = 'center'; a.textBaseline = 'middle'; [...set].forEach((l, i) => { a.fillStyle = '#39e36a'; a.fillText(l, (i + .5) * S, S * .54); a.fillStyle = '#e6ffec'; a.fillText(l, (i + .5) * S, S * 1.54); }); c.width = innerWidth; c.height = innerHeight; cols = Array.from({ length: N }, () => fresh()); c.hidden = false; g.clearRect(0, 0, c.width, c.height); on = true; t0 = draw.last = performance.now(); requestAnimationFrame(draw); },
    stop() { on = false; c.hidden = true; },
  };
})();
