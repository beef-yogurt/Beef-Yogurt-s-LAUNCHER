// The light's pull chain. It hangs from under the last tab, swings when you move it, and has to be pulled down until it clicks.
const Cord = onPull => {
  const c = document.getElementById('chain'), b = document.getElementById('cord'), g = c.getContext('2d'), N = 15, calm = matchMedia('(prefers-reduced-motion: reduce)');
  let P = [], W = 0, H = 0, ax = 0, ay = 0, len = 0, give = 0, dx = 0, dy = 1, hold = null, fired = false, run = false, last = 0, rest = 0, bead = null;
  function layout() {
    if (document.documentElement.classList.contains('dive')) return; // the tabs are on their way up
    const m = c.parentElement.getBoundingClientRect(), t = document.querySelector('#tabs button:last-child').getBoundingClientRect(), box = c.parentElement, left = m.left + box.clientLeft, top = m.top + box.clientTop; if (!m.width || !t.width) return;
    const small = box.clientWidth < 720 || box.clientHeight < 420, w0 = Math.min(box.clientWidth, 480), x = t.left + t.width / 2 - left - (box.clientWidth - w0), y = t.bottom - top - 5, l = small ? Math.min(78, box.clientHeight * .17) : Math.min(135, box.clientHeight * .23), h = Math.min(box.clientHeight, y + l + 150);
    if (w0 === W && Math.abs(h - H) < 1 && Math.abs(x - ax) < .5 && Math.abs(l - len) < .5) return; W = w0; H = h; const r = Math.min(devicePixelRatio || 1, 2); c.width = W * r; c.height = H * r; c.style.width = W + 'px'; c.style.height = H + 'px'; g.setTransform(r, 0, 0, r, 0, 0); ax = x; ay = y; len = l;
    P = Array.from({ length: N }, (_, i) => ({ x: ax, y: ay + len * i / (N - 1), px: ax, py: ay + len * i / (N - 1) }));
    bead = document.createElement('canvas'); bead.width = bead.height = 24; const q = bead.getContext('2d'), s = q.createRadialGradient(9, 8, 1, 12, 12, 11); s.addColorStop(0, '#fff6cf'); s.addColorStop(.35, '#e6b548'); s.addColorStop(1, '#6f480c'); q.fillStyle = s; q.arc(12, 12, 10.5, 0, 7); q.fill(); draw(); wake();
  }
  const wake = () => { rest = 0; if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); } };
  function step(dt) {
    const seg = len / (N - 1), end = P[N - 1];
    if (hold) {
      // the chain doesn't stretch. Pull past its length and the switch in the ceiling gives a little, then clicks
      let x = hold.x - ax, y = hold.y - ay, d = Math.hypot(x, y) || 1; dx = x / d; dy = y / d; const over = Math.max(0, d - len), want = 17 * (1 - Math.exp(-over / 20)); give += (want - give) * Math.min(1, dt * 40); const m = Math.min(d, len + give); end.x = ax + dx * m; end.y = ay + dy * m;
      if (!fired && give > 10.5 && dy > .82) { fired = true; onPull('down'); } if (fired && give < 4) { fired = false; onPull('up'); }
    } else { give *= Math.exp(-dt * 30); if (fired && give < 4) { fired = false; onPull('up'); } }
    const damp = Math.exp(-dt * 1.15); for (let i = 1; i < N; i++) { const p = P[i]; if (hold && i === N - 1) { p.px = p.x; p.py = p.y; continue; } const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 2300 * dt * dt; }
    P[0].x = ax + dx * give; P[0].y = ay + dy * give;
    for (let k = 0; k < 22; k++) for (let i = 1; i < N; i++) { const a = P[i - 1], q = P[i], x = q.x - a.x, y = q.y - a.y, d = Math.hypot(x, y); if (d <= seg) continue; const wa = i === 1 ? 0 : 1, wq = i === N - 1 ? hold ? 0 : .12 : 1, f = (d - seg) / d / (wa + wq || 1); a.x += x * f * wa; a.y += y * f * wa; q.x -= x * f * wq; q.y -= y * f * wq; } // the brass end is heavy
    if (!hold) { if (end.x > W - 9) { end.x = W - 9; end.px = end.x + (end.x - end.px) * -.4; } if (end.x < 9) end.x = 9; }
  }
  function frame(now) {
    let t = Math.min(.05, (now - last) / 1000); last = now; if (calm.matches && !hold) { give = 0; P.forEach((p, i) => { p.x = p.px = ax; p.y = p.py = ay + len * i / (N - 1); }); } else for (const h = 1 / 240; t > 0; t -= h) step(Math.min(h, t));
    const e = P[N - 1]; rest = !hold && Math.hypot(e.x - e.px, e.y - e.py) < .012 && Math.abs(e.x - ax) < .7 && give < .1 ? rest + 1 : 0; draw(); if (rest > 25) run = false; else requestAnimationFrame(frame);
  }
  function draw() {
    if (!bead) return; g.clearRect(0, 0, W, H); const e = P[N - 1], f = P[N - 3]; let left = 0;
    for (let i = 1; i < N; i++) { const a = P[i - 1], q = P[i], d = Math.hypot(q.x - a.x, q.y - a.y); g.strokeStyle = '#7a5210'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(q.x, q.y); g.stroke(); while (left <= d) { const k = d ? left / d : 0; g.drawImage(bead, a.x + (q.x - a.x) * k - 2.8, a.y + (q.y - a.y) * k - 2.8, 5.6, 5.6); left += 6; } left -= d; }
    g.save(); g.translate(e.x, e.y); g.rotate(Math.atan2(e.y - f.y, e.x - f.x) - Math.PI / 2); const s = g.createLinearGradient(-8, 0, 8, 0); s.addColorStop(0, '#6b3f0d'); s.addColorStop(.36, '#f6cd70'); s.addColorStop(.62, '#c98a28'); s.addColorStop(1, '#5d360a'); g.fillStyle = s; g.strokeStyle = '#3d2406'; g.lineWidth = 1; g.beginPath(); g.moveTo(-3, -3); g.quadraticCurveTo(-4, 5, -7, 15); g.quadraticCurveTo(-9.500, 30, 0, 31); g.quadraticCurveTo(9.500, 30, 7, 15); g.quadraticCurveTo(4, 5, 3, -3); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#0003'; g.fillRect(-7.500, 17, 15, 2); g.restore();
    b.style.transform = `translate(${c.offsetLeft + e.x - 24}px, ${e.y - 14}px)`;
  }
  const at = e => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  b.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e), k = P[N - 1]; hold = { ox: p.x - k.x, oy: p.y - k.y, x: k.x, y: k.y, far: 0, x0: p.x, y0: p.y }; b.setPointerCapture(e.pointerId); wake(); });
  b.addEventListener('pointermove', e => { if (!hold) return; const p = at(e); hold.x = p.x - hold.ox; hold.y = p.y - hold.oy; hold.far = Math.max(hold.far, Math.hypot(p.x - hold.x0, p.y - hold.y0)); wake(); });
  const drop = () => { if (!hold) return; const tap = hold.far < 4; hold = null; if (tap) P[N - 1].px = P[N - 1].x - 1.6; /* a tap only sets it swinging */ wake(); }; b.addEventListener('pointerup', drop); b.addEventListener('pointercancel', drop);
  b.addEventListener('click', e => { if (e.detail) return; onPull('down'); setTimeout(() => onPull('up'), 130); give = 14; dx = 0; dy = 1; fired = false; wake(); }); // from the keyboard
  new ResizeObserver(layout).observe(c.parentElement); new ResizeObserver(layout).observe(document.getElementById('tabs')); document.fonts?.ready.then(layout); layout(); return { wake, /** something landed on the counter: the chain shivers */ knock(k) { if (calm.matches || hold) return; for (let i = 1; i < N; i++) P[i].px += Math.min(1.5, k) * .32 * i / N; wake(); } };
};
