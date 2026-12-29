// Turning the phone, or a controller with a motion sensor, turns the case or the disc on the shelf. Tilt(turn) calls turn(x, y) with how far it turned, in radians: x is tipping it, y is turning it sideways.
window.Tilt = turn => {
  const RAD = Math.PI / 180, still = matchMedia('(prefers-reduced-motion: reduce)'); let last = 0;
  // sensors drift a little while they lie still: learn that while nothing moves, and leave it out
  const sensor = () => { const off = [0, 0]; let quiet = 0; return (x, y, dt) => { if (still.matches || document.hidden) return; const a = x - off[0], b = y - off[1], m = Math.hypot(a, b); if (m < 3) { if (++quiet > 30) { off[0] += a * .02; off[1] += b * .02; } } else quiet = 0; if (m < 1) return; turn(a * RAD * dt, b * RAD * dt); }; };
  // ---- a phone or tablet: the thing on the screen stays where it is while you look round it
  const phone = sensor(), move = e => { const r = e.rotationRate; if (!r || r.beta === null) return; const t = e.timeStamp, dt = Math.min(.05, last ? (t - last) / 1000 : 0); last = t; const a = ((screen.orientation?.angle ?? window.orientation) || 0) * RAD, c = Math.cos(a), s = Math.sin(a), x = r.beta, y = r.gamma; phone(-(x * c + y * s) * 1.6, -(y * c - x * s) * 1.6, dt); };
  if (window.DeviceMotionEvent && matchMedia('(any-pointer: coarse)').matches) {
    addEventListener('devicemotion', move);
    if (DeviceMotionEvent.requestPermission) { let asked = false; document.querySelector('#stage').addEventListener('click', () => { if (asked || last) return; asked = true; DeviceMotionEvent.requestPermission().catch(() => { asked = false; }); }); } // an iPhone stays silent until it's asked, and it may only be asked after a tap
  }
  // ---- controllers: PlayStation 4 and 5, and the Switch Pro Controller. Browsers don't pass their sensors on as a gamepad, so they are read directly
  const SONY = 0x54c, NIN = 0x57e, PADS = [[SONY, 0x5c4], [SONY, 0x9cc], [SONY, 0xba0], [SONY, 0xce6], [SONY, 0xdf2], [NIN, 0x2009]], filters = PADS.map(([vendorId, productId]) => ({ vendorId, productId })), on = new Set(), b = document.querySelector('#pad');
  const known = d => PADS.some(p => p[0] === d.vendorId && p[1] === d.productId), wait = ms => new Promise(r => setTimeout(r, ms));
  /** where the turning speeds sit in a report: [first byte, degrees a second for one step], or nothing */
  const where = (d, id, n) => { if (d.vendorId === NIN) return id === 0x30 && n >= 24 ? [18, .061, true] : null; const five = d.productId === 0xce6 || d.productId === 0xdf2; if (five) return id === 1 && n >= 21 ? [15, .061] : id === 0x31 && n >= 22 ? [16, .061] : null; return id === 1 && n >= 18 ? [12, .061] : id >= 0x11 && id <= 0x19 && n >= 20 ? [14, .061] : null; };
  async function listen(d) {
    if (on.has(d) || !known(d)) return; on.add(d);
    try {
      if (!d.opened) await d.open(); const feed = sensor(); let t0 = 0;
      d.addEventListener('inputreport', e => { const w = where(d, e.reportId, e.data.byteLength); if (!w) return; const dt = Math.min(.05, t0 ? (e.timeStamp - t0) / 1000 : 0); t0 = e.timeStamp; const v = i => e.data.getInt16(w[0] + i * 2, true) * w[1]; if (w[2]) feed(-v(1), v(2), dt); /* Nintendo's x points forward, y to the left, z up */ else feed(v(0), v(1), dt); });
      if (d.vendorId === SONY) await d.receiveFeatureReport(d.productId === 0xce6 || d.productId === 0xdf2 ? 5 : 2).catch(() => { }); // over Bluetooth this makes it send its sensors too
      else { let n = 0; const say = (...a) => d.sendReport(1, new Uint8Array([n++ & 15, 0, 1, 64, 64, 0, 1, 64, 64, ...a])).catch(() => { }); for (const c of [2, 3, 2, 4]) { await d.sendReport(0x80, new Uint8Array([c])).catch(() => { }); await wait(60); } await say(0x40, 1); await wait(60); await say(3, 0x30); }
      if (b) b.hidden = true;
    } catch (e) { on.delete(d); console.log('That controller stayed quiet:', e.message); }
  }
  const hid = navigator.hid; if (!hid) return;
  const look = () => hid.getDevices().then(l => l.forEach(listen)).catch(() => { }); look(); hid.addEventListener('connect', e => listen(e.device)); hid.addEventListener('disconnect', e => on.delete(e.device));
  // the app may read it straight away. A browser wants you to choose it once, so the button comes when such a controller is plugged in
  addEventListener('gamepadconnected', async e => { await look(); await wait(400); if (!on.size && b && /054c|057e|dualsense|dualshock|pro controller|wireless controller/i.test(e.gamepad.id)) b.hidden = false; });
  b?.addEventListener('click', () => hid.requestDevice({ filters }).then(l => l.forEach(listen)).catch(() => { }));
};
