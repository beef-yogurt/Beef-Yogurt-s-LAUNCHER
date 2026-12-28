// The shelf: every game is a real 3D disc case. It opens, turns over, holds a manual and a disc, and the disc goes into the drive.
import * as THREE from 'three'; import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
const W = 1.3, H = 1.83, D = .16, R = .585, FLOOR = -H / 2, still = matchMedia('(prefers-reduced-motion: reduce)');
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), part = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));
const FACE = { condensed: '700 {}px Condensed', stencil: '800 {}px Stencil', '': '400 {}px Pixel' };
const image = src => new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'art/' + src; });
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function cover(g, i, x, y, w, h, fy = .3) { if (!i) return; const k = Math.max(w / i.width, h / i.height), iw = w / k, ih = h / k; g.drawImage(i, (i.width - iw) / 2, (i.height - ih) * fy, iw, ih, x, y, w, h); }
/** the game's name: its logo if it has one, otherwise set in its own lettering. Fits the width given */
function name(g, game, logo, x, y, w, col = '#fff', align = 'left') {
  if (logo) { const h = w * logo.height / logo.width; g.save(); g.shadowColor = '#000a'; g.shadowBlur = w * .03; g.drawImage(logo, align === 'center' ? x - w / 2 : x, y - h, w, h); g.restore(); return h; }
  const s = game.type === 'stencil' ? game.name.toUpperCase() : game.name; g.font = FACE[game.type].replace('{}', 100); const px = 100 * w / g.measureText(s).width; g.font = FACE[game.type].replace('{}', px); g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillStyle = '#000'; g.fillText(s, x + px * .035, y + px * .035); g.fillStyle = col; g.fillText(s, x, y); return px * .75;
}
function wrap(g, s, x, y, w, lh) { let l = ''; for (const q of s.split(' ')) { if (l && g.measureText(l + ' ' + q).width > w) { g.fillText(l, x, y); y += lh; l = q; } else l = l ? l + ' ' + q : q; } g.fillText(l, x, y); return y + lh; }
const strip = (g, w, h) => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, '#3b0a78'); q.addColorStop(1, '#e0479e'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = `400 ${h * .5}px Pixel`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Vibe Projects', h * .45, h * .54); g.textAlign = 'right'; g.fillText('PC', w - h * .45, h * .54); };

const front = (game, art, logo) => cv(1024, 1441, (g, w, h) => { g.fillStyle = game.color; g.fillRect(0, 0, w, h); cover(g, art, 0, 92, w, h - 92, .25); const s = g.createLinearGradient(0, h * .62, 0, h); s.addColorStop(0, '#0000'); s.addColorStop(1, '#000c'); g.fillStyle = s; g.fillRect(0, h * .6, w, h * .4); name(g, game, logo, 64, h - 74, w - 128); strip(g, w, 92); });
const back = (game, pics, logo) => cv(1024, 1441, (g, w, h) => {
  g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.fillStyle = '#0008'; g.fillRect(0, 0, w, h); const b = game.back || { title: '', text: game.about, points: [] }; let y = 0;
  cover(g, pics[0], 0, 0, w, 420, .45); g.fillStyle = game.color; g.fillRect(0, 420, w, 10); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.font = '700 68px Condensed'; y = wrap(g, b.title, 60, 514, w - 120, 70) - 6; g.font = '500 42px Condensed'; y = wrap(g, b.text, 60, y, w - 120, 51) + 2;
  if (pics[1]) { cover(g, pics[1], 60, y, 442, 240, .5); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(60, y, 442, 240); } if (pics[2]) { cover(g, pics[2], 522, y, 442, 240, .5); g.strokeRect(522, y, 442, 240); } if (pics[1]) y += 298;
  g.font = '500 42px Condensed'; for (const p of b.points) { g.fillStyle = '#ffc24a'; g.fillRect(60, y - 24, 16, 16); g.fillStyle = '#fff'; y = wrap(g, p, 96, y, w - 160, 50); }
  { const room = h - 50 - (y - 26), tall = logo ? logo.height / logo.width : .24; name(g, game, logo, 60, h - 50, Math.min(400, room / tall)); } g.fillStyle = '#fff'; g.font = '500 30px Pixel'; g.textAlign = 'right'; g.fillText('Beef Yogurt', w - 60, h - 62); if (game.made) { g.font = '700 40px Condensed'; g.fillText('First made', w - 60, h - 160); g.font = '500 40px Condensed'; g.fillText(game.made, w - 60, h - 112); }
});
const spine = (game, logo) => cv(1441, 126, (g, w, h) => { g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.fillStyle = '#0003'; g.fillRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 120, 0); q.addColorStop(0, '#3b0a78'); q.addColorStop(1, '#e0479e'); g.fillStyle = q; g.fillRect(0, 0, 120, h); g.fillStyle = '#fff'; g.font = '400 46px Pixel'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PC', 60, h / 2 + 2); const s = game.type === 'stencil' ? game.name.toUpperCase() : game.name; g.font = FACE[game.type].replace('{}', 92); g.textAlign = 'left'; g.fillText(s, 170, h / 2 + 6); });
const label = (game, art, logo) => cv(1024, 1024, (g, w) => {
  const c = w / 2; g.beginPath(); g.arc(c, c, c, 0, 7); g.clip(); g.fillStyle = game.color; g.fillRect(0, 0, w, w); cover(g, art, 0, 0, w, w, .3); const s = g.createLinearGradient(0, w * .55, 0, w); s.addColorStop(0, '#0000'); s.addColorStop(1, '#000d'); g.fillStyle = s; g.fillRect(0, 0, w, w);
  { const tall = logo ? logo.height / logo.width : .2; name(g, game, logo, c, w * .87, Math.min(w * .56, w * .15 / tall), '#fff', 'center'); } g.fillStyle = '#fff'; g.font = '400 26px Pixel'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Vibe Projects', c, w * .93);
  for (const [r, f] of [[.205, '#fff3'], [.19, '#d9dbe2'], [.135, '#b9bcc6'], [.125, '#e6e8ee']]) { g.beginPath(); g.arc(c, c, w * r, 0, 7); g.fillStyle = f; g.fill(); } g.strokeStyle = '#ffffffb0'; g.lineWidth = 8; g.beginPath(); g.arc(c, c, c - 5, 0, 7); g.stroke();
});
const booklet = (game, art, logo) => cv(740, 1040, (g, w, h) => { cover(g, art, 0, 0, w, h, .3); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#888'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'screen'; g.globalAlpha = .55; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; name(g, game, logo, 60, h * .5, w - 120); g.fillStyle = '#fff'; g.font = '700 56px Condensed'; g.textAlign = 'left'; g.fillText('Game manual', 60, h - 70); });
let foil; const shiny = () => foil ||= cv(1024, 1024, (g, w) => { const c = w / 2, q = g.createConicGradient(0, c, c), n = 24; for (let i = 0; i <= n; i++) { const a = i / n, d = Math.cos(a * Math.PI * 4) * .5 + .5; q.addColorStop(a, `hsl(${(a * 1440) % 360} ${20 + 70 * d}% ${70 - 14 * d}%)`); } g.fillStyle = '#c9ccd6'; g.fillRect(0, 0, w, w); g.globalAlpha = .75; g.fillStyle = q; g.fillRect(0, 0, w, w); g.globalAlpha = .1; g.strokeStyle = '#fff'; for (let r = 220; r < c; r += 7) { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); } g.globalAlpha = 1; g.fillStyle = '#d4d7e0'; g.beginPath(); g.arc(c, c, w * .19, 0, 7); g.fill(); g.strokeStyle = '#8b8fa0'; g.lineWidth = 6; g.stroke(); });

const panel = (() => { let g; return () => { if (g) return g; const r = .035, x = -W / 2, y = -H / 2, s = new THREE.Shape(); s.moveTo(x, y); s.lineTo(x + W - r, y); s.quadraticCurveTo(x + W, y, x + W, y + r); s.lineTo(x + W, y + H - r); s.quadraticCurveTo(x + W, y + H, x + W - r, y + H); s.lineTo(x, y + H); s.closePath(); return g = new THREE.ExtrudeGeometry(s, { depth: .014, bevelEnabled: true, bevelSize: .004, bevelThickness: .003, bevelSegments: 2, curveSegments: 6 }); }; })();
const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b; };

function makeCase(game, i) {
  const plastic = new THREE.MeshPhysicalMaterial({ color: '#14121a', roughness: .38, clearcoat: .5, clearcoatRoughness: .25 }), sleeve = map => new THREE.MeshPhysicalMaterial({ map, roughness: .5, clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: .75 });
  const root = new THREE.Group(), tray = new THREE.Group(), sp = new THREE.Group(), lid = new THREE.Group(), tag = (o, act) => { o.userData = { act, i }; return o; };
  const rim = (o, z) => o.add(box(W, .02, D / 2, plastic, 0, H / 2 - .01, z), box(W, .02, D / 2, plastic, 0, -H / 2 + .01, z), box(.02, H, D / 2, plastic, W / 2 - .01, 0, z));
  // the back half, with the disc seat
  const tp = new THREE.Mesh(panel(), plastic); tp.position.z = -D / 2; tray.add(tp); rim(tray, -D / 4 + .002); tray.add(box(W - .05, H - .05, .012, plastic, 0, 0, -D / 2 + .024));
  const seat = new THREE.Mesh(new THREE.TorusGeometry(R + .025, .012, 8, 64), plastic); seat.position.set(.01, 0, -D / 2 + .032); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, .05, 24), plastic); hub.rotation.x = Math.PI / 2; hub.position.set(.01, 0, -D / 2 + .05); tray.add(seat, hub);
  const bw = tag(new THREE.Mesh(new THREE.PlaneGeometry(W - .02, H - .03), sleeve(null)), 'back'); bw.rotation.y = Math.PI; bw.position.z = -D / 2 - .006; tray.add(bw);
  const at = new THREE.Object3D(); at.position.set(.01, 0, -D / 2 + .062); tray.add(at);
  // spine and front half swing on two hinges, like the real thing
  sp.position.set(-W / 2, 0, -D / 2); const spb = box(.018, H, D, plastic, .009, 0, D / 2), sw = tag(new THREE.Mesh(new THREE.PlaneGeometry(H - .03, D - .012), sleeve(null)), 'front'); sw.rotation.set(0, -Math.PI / 2, 0); sw.rotateZ(-Math.PI / 2); sw.position.set(-.002, 0, D / 2); sp.add(spb, sw);
  lid.position.set(0, 0, D); const inn = new THREE.Group(); inn.position.set(W / 2, 0, 0); lid.add(inn); const lp = new THREE.Mesh(panel(), plastic); lp.position.z = -.014; inn.add(lp); rim(inn, -D / 4);
  const fw = tag(new THREE.Mesh(new THREE.PlaneGeometry(W - .02, H - .03), sleeve(null)), 'front'); fw.position.z = .005; inn.add(fw);
  const man = tag(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.56, .016), [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: '#f2efe6' })).concat(new THREE.MeshStandardMaterial({ color: '#f2efe6' }), new THREE.MeshPhysicalMaterial({ roughness: .45, clearcoat: .4 }))), 'manual'); man.position.set(.02, 0, -.034); inn.add(man);
  for (const y of [.5, -.5]) inn.add(box(.13, .07, .02, plastic, -.52, y, -.05));
  sp.add(lid); root.add(tray, sp);
  // the disc, on its own so it can be picked up
  const disc = new THREE.Group(), ring = new THREE.RingGeometry(.075, R, 96, 1), df = tag(new THREE.Mesh(ring, new THREE.MeshPhysicalMaterial({ roughness: .55, clearcoat: .35, clearcoatRoughness: .12, envMapIntensity: .55 })), 'disc'), db = tag(new THREE.Mesh(ring, new THREE.MeshPhysicalMaterial({ map: shiny(), metalness: .85, roughness: .16, iridescence: 1, iridescenceIOR: 1.8, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 620, envMapIntensity: 1.5 })), 'disc');
  df.position.z = .005; db.position.z = -.005; db.rotation.y = Math.PI; const edge = new THREE.Mesh(new THREE.CylinderGeometry(R, R, .01, 96, 1, true), new THREE.MeshStandardMaterial({ color: '#e8eaf2', metalness: .4, roughness: .2 })); edge.rotation.x = Math.PI / 2; disc.add(df, db, edge);
  const c = { game, root, tray, sp, lid, disc, at, man, open: 0, turn: 0, hold: 0, peek: 0, spin: 0, hits: [fw, bw, sw, man, df, db] };
  c.paint = async () => { const g = game, [art, logo, dp, ...pics] = await Promise.all([g.art, g.logo, g.disc || g.art, ...(g.back?.pics || [g.art])].map(image)); const put = (m, t) => { m.map?.dispose?.(); m.map = t; m.needsUpdate = true; }; put(fw.material, front(g, art, logo)); put(bw.material, back(g, pics, logo)); put(sw.material, spine(g, logo)); put(df.material, label(g, dp, logo)); put(man.material[5], booklet(g, art, logo)); };
  return c;
}

export function start(canvas, on) {
  const ren = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.18;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .05, 40), pm = new THREE.PMREMGenerator(ren); sc.environment = pm.fromScene(new RoomEnvironment(), .03).texture; sc.environmentIntensity = .62;
  const key = new THREE.DirectionalLight('#fff', 1.7); key.position.set(-2, 3, 5); const rimL = new THREE.DirectionalLight('#ff7ac0', 1.1); rimL.position.set(4, 1, -2); sc.add(key, rimL);
  const grey = new THREE.MeshStandardMaterial({ color: '#77757f', roughness: .8 }), plank = box(40, 6, 2.6, grey, 0, FLOOR - 3, -.55); sc.add(plank, box(40, .02, .02, new THREE.MeshBasicMaterial({ color: '#fff' }), 0, FLOOR - .005, .75));
  const soft = cv(128, 128, g => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, '#000b'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
  // the drive that comes up when you play
  const drive = new THREE.Group(), face = cv(1400, 260, (g, w, h) => { g.fillStyle = '#d8d2c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff9'; g.fillRect(0, 0, w, 7); g.fillStyle = '#0004'; g.fillRect(0, h - 7, w, 7); g.fillStyle = '#8d8877'; g.fillRect(196, 78, 1008, 34); g.fillStyle = '#08070a'; g.fillRect(202, 84, 996, 22); g.fillStyle = '#4b4639'; g.font = '400 38px Pixel'; g.textBaseline = 'middle'; g.fillText('Vibe-ROM', 204, 178); g.textAlign = 'right'; g.fillText('52x', 1060, 178); g.fillStyle = '#c4bda8'; g.fillRect(1100, 156, 100, 42); g.strokeStyle = '#6d6857'; g.lineWidth = 4; g.strokeRect(1100, 156, 100, 42); });
  const dm = new THREE.MeshStandardMaterial({ color: '#d8d2c0', roughness: .7 }), dbx = new THREE.Mesh(new THREE.BoxGeometry(1.76, .327, 1.5), [dm, dm, dm, dm, new THREE.MeshStandardMaterial({ map: face, roughness: .7 }), dm]); dbx.position.z = -.75; const led = new THREE.Mesh(new THREE.CircleGeometry(.014, 20), new THREE.MeshBasicMaterial({ color: '#2a3a20' })); led.position.set(-.33, -.062, .002); drive.add(dbx, led); drive.visible = false; sc.add(drive); const SLOT = .0445;
  let cases = [], sel = 0, pos = 0, mode = 'shelf', turned = false, fit = 1, wide = 1, job = -1, go = null, run = false, last = 0, rx = 0, ry = 0, vx = 0, vy = 0, drag = null, shown = false, view = { x: 0, y: .16, z: 6 }, up = 0, empty = [], fl = 0;
  const wake = () => { if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); } };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setSize(w, h, false); wide = w / h; cam.aspect = wide; cam.updateProjectionMatrix(); wake(); }; new ResizeObserver(size).observe(canvas);
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), eu = new THREE.Euler(), s1 = new THREE.Vector3();
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; let busy = false;
    const to = (v, t, k = 9) => { if (still.matches) return t; const n = v + (t - v) * (1 - Math.exp(-k * dt)); if (Math.abs(t - n) > .0006) { busy = true; return n; } return t; };
    if (drag?.kind === 'shelf') busy = true; else pos = to(pos, sel, 8);
    const T = go ? (now - go.t0) / 1000 : 0; if (go) busy = true;
    cases.forEach((c, i) => {
      const o = i - pos, a = Math.min(1, Math.abs(o)), s = Math.sign(o), me = i === sel, opened = me && (mode === 'open' || mode === 'disc' || mode === 'go');
      c.open = to(c.open, opened ? 1 : 0, 6.5); c.turn = to(c.turn, me && turned ? 1 : 0, 7); c.hold = to(c.hold, me && (mode === 'disc' || mode === 'go') ? 1 : 0, 6.5); c.peek = to(c.peek, i === job && mode === 'shelf' ? 1 : 0, 7);
      const e = ease(c.open), out = me && mode !== 'shelf' ? 1 : 0;
      c.root.position.set(s * (a * 1.42 + Math.max(0, Math.abs(o) - 1) * .62) + e * (W + D) / 2, 0, -a * .75 + e * .1); c.root.rotation.y = a * .82 + (1 - a) * .3 * (1 - e) + (c.turn * (Math.PI - .55) + (me ? fl : 0)) * (1 - e); c.sp.rotation.y = -Math.PI / 2 * e; c.lid.rotation.y = -Math.PI / 2 * e;
      c.root.visible = Math.abs(o) < 6; c.shade.position.set(c.root.position.x - e * (W + D) / 2, FLOOR + .003, c.root.position.z + .02); c.shade.scale.set(1.6 + e * 1.6, .62, 1); c.shade.rotation.z = -c.root.rotation.y * (1 - e);
      // where the disc is: on its seat, sticking out while it loads, in your hand, or on its way into the drive
      c.root.updateMatrixWorld(); c.at.matrixWorld.decompose(p1, q1, s1); if (c.peek > 0) { c.spin += dt * 5 * c.peek; p2.set(.52 * ease(c.peek), 0, D * .42).applyQuaternion(q1); p1.add(p2); q1.multiply(q2.setFromAxisAngle(p2.set(0, 0, 1), -c.spin)); }
      if (c.hold > 0) { const h = ease(c.hold); p2.set(0, .1, 1.55); q2.setFromEuler(eu.set(rx, ry, 0, 'XYZ')); p1.lerp(p2, h); p1.z += Math.sin(h * Math.PI) * .5; q1.slerp(q2, h); }
      if (go && me) { const k = part(T, .25, .85), m = part(T, .85, 1.45); p2.set(0, drive.position.y + SLOT, 2.35); p1.lerp(p2, k); q1.slerp(q2.setFromEuler(eu.set(-Math.PI / 2, 0, 0)), k); p1.z -= m * 1.55; }
      c.disc.position.copy(p1); c.disc.quaternion.copy(q1); c.disc.visible = !empty[i] && c.root.visible && (c.open > .01 || c.peek > .01 || c.hold > .01) && !(go && T > 1.5);
    });
    if (shown && (mode === 'disc' || mode === 'go')) ry = to(ry, -.3, 2.6); else if (mode === 'disc' && !drag) { if (still.matches) vx = vy = 0; ry += vy * dt; rx += vx * dt; const f = Math.exp(-1.6 * dt); vx *= f; vy = vy * f; rx = to(rx, clamp(rx, -1.2, 1.2), 5); if (Math.abs(vx) + Math.abs(vy) > .02) busy = true; }
    if (job >= 0 && mode === 'shelf') busy = true;
    if (fl && drag?.kind !== 'flip') { fl = to(fl, 0, 7); if (Math.abs(fl) < .002) fl = 0; } // a case let go settles on its nearest side
    // the camera
    up = to(up, go ? 1 : 0, 7); drive.visible = up > .004; const need = Math.max(2.35, (mode === 'open' ? 3.15 : mode === 'shelf' ? 2.1 : 2) / wide), z = need / 2 / Math.tan(14 * Math.PI / 180); view.z = to(view.z, z, 6);
    const bottom = view.z - 1.6 > 0 ? -(view.z - 1.6) * Math.tan(14 * Math.PI / 180) : -1; drive.position.set(0, .1 + bottom + .3 - (1 - ease(up)) * .7, 1.6);
    let cx = 0, cy = .1, cz = view.z, ly = .02; if (go) { const k = part(T, 1.5, 2.6); led.material.color.set(T > 1.45 && (T * 9 | 0) % 2 ? '#7dff6a' : '#2a3a20'); const sy = drive.position.y + SLOT; cy += (sy - cy) * k; ly += (sy - ly) * k; cz += (1.66 - cz) * k * k; }
    cam.position.set(cx, cy + .12 * (go ? 1 - part(T, 1.5, 2.2) : 1), cz); cam.lookAt(0, ly, go ? Math.min(0, cz - 1) : 0); ren.render(sc, cam);
    if (go?.marks) for (const m of go.marks) if (!m.done && T >= m.at) { m.done = true; m.f(); }
    if (busy) requestAnimationFrame(frame); else run = false;
  }
  const ray = new THREE.Raycaster(), hit = e => { const b = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam); const l = cases.flatMap(c => c.root.visible ? c.hits.filter(m => !['disc'].includes(m.userData.act) || c.disc.visible) : []); return ray.intersectObjects(l, false)[0]?.object.userData; };
  /** the chosen case turns in your hand. On a phone a swipe browses the shelf, until the case has been flipped */
  const mine = e => { hit(e); const c = cases[sel]; return !!c && Math.abs(pos - sel) < .3 && ray.intersectObjects(c.hits.filter(m => m.userData.act !== 'disc'), false).length > 0; };
  canvas.addEventListener('pointerdown', e => { if (go || e.button) return; drag = { kind: mode === 'disc' ? 'disc' : mode === 'shelf' && (e.pointerType !== 'touch' || turned) && mine(e) ? 'flip' : mode, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, p: pos, t: e.timeStamp, far: 0 }; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener('pointermove', e => {
    if (!drag) { const h = go ? null : hit(e); canvas.style.cursor = h && (mode === 'disc' ? h.act === 'disc' : mode !== 'open' || h.act !== 'front') ? mode === 'disc' ? 'grab' : mode === 'shelf' && mine(e) ? 'grab' : 'pointer' : 'default'; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, t = Math.max(.008, (e.timeStamp - drag.t) / 1000); drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp; drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0));
    if (drag.kind === 'disc') { shown = false; ry += dx * .011; rx += dy * .011; vy = dx * .011 / t * .6; vx = dy * .011 / t * .6; canvas.style.cursor = 'grabbing'; } if (drag.kind === 'flip' && drag.far > 6) { fl += dx * .0105; canvas.style.cursor = 'grabbing'; } if (drag.kind === 'shelf') pos = clamp(drag.p - (e.clientX - drag.x0) / (canvas.clientHeight * .5), -.35, cases.length - .65); wake();
  });
  const end = e => { if (!drag) return; const d = drag; drag = null; if (d.kind === 'flip' && d.far > 6) { const c = cases[sel], B = Math.PI - .55, at = .3 + c.turn * B + fl, back = Math.cos(at) < 0, off = at - .3 - (back ? B : 0); fl = Math.atan2(Math.sin(off), Math.cos(off)); c.turn = back ? 1 : 0; turned = back; on('turn', back); } else if (d.kind === 'shelf' && d.far > 6) on('select', clamp(Math.round(pos + Math.sign(pos - d.p) * .25), 0, cases.length - 1)); else if (d.far <= 6 && e.type === 'pointerup') { const h = hit(e); on('pick', h || null); } if (e.timeStamp - d.t > 90) vx = vy = 0; wake(); };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  let wh = 0; canvas.addEventListener('wheel', e => { e.preventDefault(); if (mode !== 'shelf') return; wh += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(wh) > 50) { on('select', clamp(sel + Math.sign(wh), 0, cases.length - 1)); wh = 0; } }, { passive: false });
  return {
    async games(list) { for (const c of cases) { sc.remove(c.root, c.disc, c.shade); } cases = list.map(makeCase); for (const c of cases) { c.shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })); c.shade.rotation.x = -Math.PI / 2; sc.add(c.root, c.disc, c.shade); } await Promise.all(['700 20px Condensed', '500 20px Condensed', '800 20px Stencil', '700 20px Pixel', '500 20px Pixel'].map(f => document.fonts.load(f))); await Promise.all(cases.map(c => c.paint())); wake(); },
    set(o) { if ('sel' in o) sel = o.sel; if ('mode' in o && o.mode !== mode) { mode = o.mode; if (mode === 'disc') { rx = .12; ry = -Math.PI * 2 - .3; vx = vy = 0; shown = true; } } if ('turned' in o) turned = o.turned; if ('job' in o) job = o.job; if ('empty' in o) empty = o.empty; wake(); },
    /** the disc goes into the drive. Each mark is a time in seconds and something to do then */
    insert(marks) { mode = 'go'; vx = vy = 0; go = { t0: performance.now(), marks }; wake(); }, reset() { go = null; mode = 'shelf'; wake(); }, still: () => still.matches,
  };
}
