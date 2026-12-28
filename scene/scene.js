// The shelf: every game is a real 3D disc case. It opens, turns over, holds a manual and a disc, and the disc goes into the drive.
import * as THREE from 'three'; import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'; import qrcode from 'qrcode-generator';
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
const back = (game, pics, logo, brand) => cv(1024, 1441, (g, w, h) => {
  g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.fillStyle = '#0008'; g.fillRect(0, 0, w, h); const b = game.back || { title: '', text: game.about, points: [] }; let y = 0;
  cover(g, pics[0], 0, 0, w, 420, .45); g.fillStyle = game.color; g.fillRect(0, 420, w, 10); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.font = '700 68px Condensed'; y = wrap(g, b.title, 60, 514, w - 120, 70) - 6; g.font = '500 42px Condensed'; y = wrap(g, b.text, 60, y, w - 120, 51) + 2;
  if (pics[1]) { cover(g, pics[1], 60, y, 442, 240, .5); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(60, y, 442, 240); } if (pics[2]) { cover(g, pics[2], 522, y, 442, 240, .5); g.strokeRect(522, y, 442, 240); } if (pics[1]) y += 298;
  g.font = '500 42px Condensed'; for (const p of b.points) { g.fillStyle = '#ffc24a'; g.fillRect(60, y - 24, 16, 16); g.fillStyle = '#fff'; y = wrap(g, p, 96, y, w - 160, 50); }
  { const room = h - 50 - (y - 26), tall = logo ? logo.height / logo.width : .24; name(g, game, logo, 60, h - 50, Math.min(400, room / tall)); } g.fillStyle = '#fff'; g.textAlign = 'right'; if (brand) g.drawImage(brand, w - 60 - 330, h - 100, 330, 330 * brand.height / brand.width); if (game.made) { g.font = '700 40px Condensed'; g.fillText('First made', w - 60, h - 178); g.font = '500 40px Condensed'; g.fillText(game.made, w - 60, h - 130); } if (game.github) { g.fillStyle = '#fff'; g.fillRect(w - 360, h - 312, 300, 68); g.fillStyle = '#111'; g.font = '700 42px Condensed'; g.textAlign = 'center'; g.fillText('GitHub page', w - 210, h - 263); }
});
const spine = (game, logo) => cv(1441, 126, (g, w, h) => { g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.fillStyle = '#0003'; g.fillRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 120, 0); q.addColorStop(0, '#3b0a78'); q.addColorStop(1, '#e0479e'); g.fillStyle = q; g.fillRect(0, 0, 120, h); g.fillStyle = '#fff'; g.font = '400 46px Pixel'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PC', 60, h / 2 + 2); const s = game.type === 'stencil' ? game.name.toUpperCase() : game.name; g.font = FACE[game.type].replace('{}', 92); g.textAlign = 'left'; g.fillText(s, 170, h / 2 + 6); });
const label = (game, art, logo) => cv(1024, 1024, (g, w) => {
  const c = w / 2; g.beginPath(); g.arc(c, c, c, 0, 7); g.clip(); g.fillStyle = game.color; g.fillRect(0, 0, w, w); cover(g, art, 0, 0, w, w, .3); const s = g.createLinearGradient(0, w * .55, 0, w); s.addColorStop(0, '#0000'); s.addColorStop(1, '#000d'); g.fillStyle = s; g.fillRect(0, 0, w, w);
  { const tall = logo ? logo.height / logo.width : .2; name(g, game, logo, c, w * .87, Math.min(w * .56, w * .15 / tall), '#fff', 'center'); } g.fillStyle = '#fff'; g.font = '400 26px Pixel'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Vibe Projects', c, w * .93);
  for (const [r, f] of [[.205, '#fff3'], [.19, '#d9dbe2'], [.135, '#b9bcc6'], [.125, '#e6e8ee']]) { g.beginPath(); g.arc(c, c, w * r, 0, 7); g.fillStyle = f; g.fill(); } g.strokeStyle = '#ffffffb0'; g.lineWidth = 8; g.beginPath(); g.arc(c, c, c - 5, 0, 7); g.stroke();
});
/** the card tucked into the case: scan it, or click it */
const card = game => cv(560, 720, (g, w, h) => { const q = qrcode(0, 'L'); q.addData('https://github.com/' + game.github); q.make(); const n = q.getModuleCount(), s = 500 / n, o = (w - s * n) / 2; g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = game.color; g.fillRect(0, 0, w, 26); g.fillStyle = '#111'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(o + x * s, 52 + y * s, s + .4, s + .4); g.textAlign = 'center'; g.font = '700 66px Condensed'; g.fillText('GitHub page', w / 2, 622); g.font = '500 42px Condensed'; g.fillText('Scan or click', w / 2, 676); });
const booklet = (game, art, logo) => cv(740, 1040, (g, w, h) => { cover(g, art, 0, 0, w, h, .3); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#888'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = game.color; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'screen'; g.globalAlpha = .55; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; name(g, game, logo, 60, h * .5, w - 120); g.fillStyle = '#fff'; g.font = '700 56px Condensed'; g.textAlign = 'center'; g.fillText('Game manual', w / 2, 110); });
/** the shiny side, like a recordable disc with a picture burned into it: dye, a silver ring round the hub, tracks that split white light into rainbow wedges, and the game's own etching */
const under = dye => new THREE.ShaderMaterial({
  uniforms: { art: { value: null }, has: { value: 0 }, dye: { value: new THREE.Color(dye).lerp(new THREE.Color('#2a1c6e'), .62) } },
  vertexShader: 'varying vec3 vL, vW, vN, vT; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * vec3(0., 0., 1.)); vT = normalize(mat3(modelMatrix) * vec3(position.xy / max(length(position.xy), .001), 0.)); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform sampler2D art; uniform float has; uniform vec3 dye; varying vec3 vL, vW, vN, vT;
    vec3 bow(float x) { return clamp(1. - pow(abs(4. * (x - vec3(.76, .5, .25))), vec3(2.)), 0., 1.); }
    void main() {
      float r = length(vL.xy) / ${R}; vec3 V = normalize(cameraPosition - vW), N = normalize(vN), D = normalize(vT), T = cross(N, D); if (dot(N, V) < 0.) N = -N; float sky = pow(1. - max(dot(N, V), 0.), 3.);
      float etch = 0.; if (has > .5) etch = texture2D(art, vL.xy / ${2 * R} + .5).r; float data = smoothstep(.404, .41, r) * (1. - smoothstep(.978, .984, r));
      // light in the room: where the tracks throw it back, and which color each angle gets
      vec3 L[4]; L[0] = normalize(vec3(-.45, .75, .55)); L[1] = normalize(vec3(.8, .35, .5)); L[2] = normalize(vec3(.15, -.7, .6)); L[3] = normalize(vec3(-.75, -.2, .45)); vec3 sum = vec3(0.);
      for (int i = 0; i < 4; i++) { vec3 H = L[i] + V; float along = dot(H, T), across = abs(dot(H, D)), w = exp(-along * along * 46.) * (i < 2 ? 1. : .55), wide = exp(-along * along * 5.) * .2; for (float n = 1.; n < 4.; n++) sum += bow((across * 2.1 / n - .38) / .36) * (w * 1.5 + wide) / n; sum += vec3(1.) * pow(max(dot(N, normalize(H)), 0.), 420.) * 5.; }
      vec3 room = mix(vec3(.05, .06, .11), vec3(.42, .3, .52), smoothstep(-.5, .9, reflect(-V, N).y)); vec3 base = mix(dye * .5 + room * .22, dye * 1.1 + vec3(.32, .2, .2), etch * .85);
      vec3 c = base * (.75 + .5 * data) + sum * mix(.34, .95, has > .5 ? .3 + etch * .7 : .7) + sky * .25; float fine = .97 + .03 * sin(r * 900.); c *= fine;
      vec3 metal = vec3(.62, .64, .7) * (.55 + .6 * pow(abs(sin(atan(vL.y, vL.x) * 2. + V.x * 3.)), 3.)) + sum * .25; float ring = smoothstep(.325, .33, r) * (1. - smoothstep(.37, .376, r)); vec3 clear = vec3(.5, .52, .58) * (.75 + .25 * smoothstep(.2, .24, abs(r - .25) * 3.)) + sum * .12;
      vec3 band = dye * .28 + sum * .3; c = mix(band, c, data); c = mix(c, metal, ring); c = mix(clear, c, smoothstep(.322, .328, r)); c = mix(c, vec3(.75, .8, .9), smoothstep(.984, .99, r) * .6);
      gl_FragColor = vec4(c, 1.); #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`.replace('gl_FragColor = vec4(c, 1.); #include', 'gl_FragColor = vec4(c, 1.);\n#include'),
});

const panel = (() => { let g; return () => { if (g) return g; const r = .035, x = -W / 2, y = -H / 2, s = new THREE.Shape(); s.moveTo(x, y); s.lineTo(x + W - r, y); s.quadraticCurveTo(x + W, y, x + W, y + r); s.lineTo(x + W, y + H - r); s.quadraticCurveTo(x + W, y + H, x + W - r, y + H); s.lineTo(x, y + H); s.closePath(); return g = new THREE.ExtrudeGeometry(s, { depth: .014, bevelEnabled: true, bevelSize: .004, bevelThickness: .003, bevelSegments: 2, curveSegments: 6 }); }; })();
const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b; };

/** matte, faintly grained black plastic, like a real box */
let grain; const grained = () => { if (!grain) { grain = cv(256, 256, (g, w) => { const m = g.createImageData(w, w); for (let i = 0; i < m.data.length; i += 4) { m.data[i] = m.data[i + 1] = m.data[i + 2] = 110 + Math.random() * 90; m.data[i + 3] = 255; } g.putImageData(m, 0, 0); g.globalAlpha = .5; g.filter = 'blur(1px)'; g.drawImage(g.canvas, 0, 0); }); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(3, 3); grain.colorSpace = THREE.NoColorSpace; } return new THREE.MeshPhysicalMaterial({ color: '#0d0c10', roughness: .58, envMapIntensity: .45, bumpMap: grain, bumpScale: .35, clearcoat: .12, clearcoatRoughness: .5, side: THREE.DoubleSide }); };
const once = f => { let g; return () => g ||= f(); };
/** a smooth patch: f gives a point for u and v between 0 and 1 */
const patch = (nu, nv, f) => { const p = [], x = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) p.push(...f(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; x.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(), n = p.length / 3, uv = new Float32Array(n * 2); for (let i = 0; i < n; i++) { uv[i * 2] = p[i * 3]; uv[i * 2 + 1] = p[i * 3 + 1]; } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(x); g.computeVertexNormals(); return g; };
const deck = once(() => { const s = new THREE.Shape(), w = W / 2 - .02, h = H / 2 - .02; s.moveTo(-w, -h); s.lineTo(w, -h); s.lineTo(w, h); s.lineTo(-w, h); s.closePath(); const o = new THREE.Path(); o.absarc(.01, 0, R + .022, 0, Math.PI * 2, true); s.holes.push(o); return new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .005, bevelSegments: 2, curveSegments: 64 }); });
/** the raised lips you get your fingers round to lift the disc */
const scoop = once(() => patch(28, 12, (u, v) => { const e = Math.sin(Math.PI * u) ** .55, r = R + .012 + v * (.03 + .1 * e), a = (u - .5) * .8; return [Math.cos(a) * r, Math.sin(a) * r, .018 + .052 * e * Math.sin(Math.PI * Math.min(1, v * 1.02)) ** .75]; }));
/** a springy tongue that holds the manual */
const tongue = once(() => patch(20, 10, (u, v) => { const w = .062 * (u > .72 ? Math.sqrt(Math.max(0, 1 - ((u - .72) / .28) ** 2)) : 1), k = v * 2 - 1; return [-u * .235, k * w, -.012 - .058 * Math.sin(Math.PI * Math.min(1, u * 1.25)) ** .6 * (u < .8 ? 1 : 1) - (u > .4 ? .024 : .024 * u / .4) - .006 * (1 - k * k)]; }));
function makeCase(game, i) {
  const plastic = grained(), sleeve = map => new THREE.MeshPhysicalMaterial({ map, roughness: .5, clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: .75 });
  const root = new THREE.Group(), tray = new THREE.Group(), sp = new THREE.Group(), lid = new THREE.Group(), tag = (o, act) => { o.userData = { act, i }; return o; };
  const deep = new THREE.Group(), clips = new THREE.Group(); const rim = (o, z) => o.add(box(W, .02, D / 2, plastic, 0, H / 2 - .01, z), box(W, .02, D / 2, plastic, 0, -H / 2 + .01, z), box(.02, H, D / 2, plastic, W / 2 - .01, 0, z));
  // the back half, with the disc seat
  const tp = new THREE.Mesh(panel(), plastic); tp.position.z = -D / 2; tray.add(tp); rim(tray, -D / 4 + .002); const F = -D / 2 + .03; deep.add(box(W - .04, H - .04, .012, plastic, 0, 0, F - .006)); const dk = new THREE.Mesh(deck(), plastic); dk.position.z = F; deep.add(dk); for (const y of [.36, -.36]) deep.add(box(.022, .2, .03, plastic, W / 2 - .03, y, -.006), box(.03, .1, .022, plastic, W / 2 - .034, y * 1.9, -.012));
  for (const a of [.8, 2.34, 3.94, 5.48]) { const m = new THREE.Mesh(scoop(), plastic); m.rotation.z = a; m.position.set(.01, 0, F); deep.add(m); }
  for (const [r, w] of [[R + .026, .012], [.19, .004], [.115, .006]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, 80), plastic); t.position.set(.01, 0, F + (r > .5 ? .02 : .001)); deep.add(t); }
  const hub = new THREE.Group(), post = new THREE.Mesh(new THREE.CylinderGeometry(.05, .062, .034, 28), plastic); post.rotation.x = Math.PI / 2; post.position.z = .017; hub.add(post); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, t = box(.026, .021, .03, plastic, Math.cos(a) * .05, Math.sin(a) * .05, .045); t.rotation.z = a; hub.add(t); } const dot = new THREE.Mesh(new THREE.SphereGeometry(.022, 16, 10), plastic); dot.position.z = .034; hub.add(dot); hub.position.set(.01, 0, F); deep.add(hub);
  tray.add(deep); 
  const bw = tag(new THREE.Mesh(new THREE.PlaneGeometry(W - .02, H - .03), sleeve(null)), 'back'); bw.rotation.y = Math.PI; bw.position.z = -D / 2 - .006; tray.add(bw);
  const at = new THREE.Object3D(); at.position.set(.01, 0, -D / 2 + .062); tray.add(at);
  // spine and front half swing on two hinges, like the real thing
  sp.position.set(-W / 2, 0, -D / 2); const spb = box(.018, H, D, plastic, .009, 0, D / 2), sw = tag(new THREE.Mesh(new THREE.PlaneGeometry(H - .03, D - .012), sleeve(null)), 'front'); sw.rotation.set(0, -Math.PI / 2, 0); sw.rotateZ(-Math.PI / 2); sw.position.set(-.002, 0, D / 2); sp.add(spb, sw); for (const z of [.24, .5, .76]) sp.add(box(.01, H - .06, .012, plastic, .022, 0, D * z)); for (const y of [.62, -.62]) sp.add(box(.018, .11, D * .7, plastic, .024, y, D / 2)); sp.add(box(.014, .3, .02, plastic, .028, 0, D * .5));
  lid.position.set(0, 0, D); const inn = new THREE.Group(); inn.position.set(W / 2, 0, 0); lid.add(inn); const lp = new THREE.Mesh(panel(), plastic); lp.position.z = -.014; inn.add(lp); rim(inn, -D / 4);
  const fw = tag(new THREE.Mesh(new THREE.PlaneGeometry(W - .02, H - .03), sleeve(null)), 'front'); fw.position.z = .005; inn.add(fw);
  const man = tag(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.56, .016), [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: '#f2efe6' })).concat(new THREE.MeshStandardMaterial({ color: '#f2efe6' }), new THREE.MeshPhysicalMaterial({ roughness: .45, clearcoat: .4 }))), 'manual'); const ma = new THREE.Object3D(); ma.position.set(.02, 0, -.03); inn.add(ma);
  for (const y of [.62, -.62]) { const t = new THREE.Mesh(tongue(), plastic); t.position.set(W / 2 - .02, y, 0); clips.add(t); } clips.add(box(.03, .1, .06, plastic, W / 2 - .035, 0, -.03), box(.08, .05, .012, plastic, W / 2 - .06, 0, -.055), box(.02, H - .5, .03, plastic, W / 2 - .028, 0, -.02)); inn.add(clips);
  const qr = tag(new THREE.Mesh(new THREE.BoxGeometry(.6, .771, .006), [0, 1, 2, 3, 4].map(() => new THREE.MeshStandardMaterial({ color: '#f4f0e4' })).concat(new THREE.MeshPhysicalMaterial({ roughness: .55, clearcoat: .15 }))), 'github'); qr.rotation.z = -.012; qr.visible = !!game.github; clips.add(qr);
  sp.add(lid); root.add(tray, sp);
  // the disc, on its own so it can be picked up
  const disc = new THREE.Group(), ring = new THREE.RingGeometry(.075, R, 96, 1), df = tag(new THREE.Mesh(ring, new THREE.MeshPhysicalMaterial({ roughness: .55, clearcoat: .35, clearcoatRoughness: .12, envMapIntensity: .55 })), 'disc'), db = tag(new THREE.Mesh(ring, under(game.color)), 'disc');
  df.position.z = .005; db.position.z = -.005; db.rotation.y = Math.PI; const edge = new THREE.Mesh(new THREE.CylinderGeometry(R, R, .01, 96, 1, true), new THREE.MeshStandardMaterial({ color: '#e8eaf2', metalness: .4, roughness: .2 })); edge.rotation.x = Math.PI / 2; disc.add(df, db, edge);
  const c = { game, root, tray, sp, lid, disc, at, man, ma, qr, inside: [deep, clips], read: 0, lift: 0, mx: 0, ix: i, empty: false, job: false, open: 0, turn: 0, hold: 0, peek: 0, spin: 0, hits: [fw, bw, sw, man, df, db, ...(game.github ? [qr] : [])] };
  c.paint = async () => { const g = game, [art, logo, dp, ink, ...pics] = await Promise.all([g.art, g.logo, g.disc || g.art, g.tattoo, ...(g.back?.pics || [g.art])].map(image)); const put = (m, t) => { m.map?.dispose?.(); m.map = t; m.needsUpdate = true; }; put(fw.material, front(g, art, logo)); put(bw.material, back(g, pics, logo, await image('../logo-wide.svg'))); put(sw.material, spine(g, logo)); put(df.material, label(g, dp, logo)); if (ink) { const u = db.material.uniforms; u.art.value = cv(1024, 1024, q => cover(q, ink, 0, 0, 1024, 1024, .5)); u.art.value.colorSpace = THREE.NoColorSpace; u.has.value = 1; } put(man.material[5], booklet(g, art, logo)); if (g.github) put(qr.material[5], card(g)); };
  return c;
}

export function start(canvas, on) {
  const ren = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.18;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .05, 40), pm = new THREE.PMREMGenerator(ren); sc.environment = pm.fromScene(new RoomEnvironment(), .03).texture; sc.environmentIntensity = .62;
  const key = new THREE.DirectionalLight('#fff', 1.7); key.position.set(-2, 3, 5); const rimL = new THREE.DirectionalLight('#ff7ac0', 1.1); rimL.position.set(4, 1, -2); sc.add(key, rimL);
  const grey = new THREE.MeshStandardMaterial({ color: '#e08c04', roughness: .8 }), plank = box(40, 6, 2.6, grey, 0, FLOOR - 3, -.55); sc.add(plank, box(40, .02, .02, new THREE.MeshBasicMaterial({ color: '#fff' }), 0, FLOOR - .005, .75));
  const soft = cv(128, 128, g => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, '#000b'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
  // the drive that comes up when you play
  const drive = new THREE.Group(), face = cv(1400, 260, (g, w, h) => { g.fillStyle = '#d8d2c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff9'; g.fillRect(0, 0, w, 7); g.fillStyle = '#0004'; g.fillRect(0, h - 7, w, 7); g.fillStyle = '#8d8877'; g.fillRect(196, 78, 1008, 34); g.fillStyle = '#08070a'; g.fillRect(202, 84, 996, 22); g.fillStyle = '#4b4639'; g.font = '400 38px Pixel'; g.textBaseline = 'middle'; g.fillText('Vibe-ROM', 204, 178); g.textAlign = 'right'; g.fillText('52x', 1060, 178); g.fillStyle = '#c4bda8'; g.fillRect(1100, 156, 100, 42); g.strokeStyle = '#6d6857'; g.lineWidth = 4; g.strokeRect(1100, 156, 100, 42); });
  const dm = new THREE.MeshStandardMaterial({ color: '#d8d2c0', roughness: .7 }), dbx = new THREE.Mesh(new THREE.BoxGeometry(1.76, .327, 1.5), [dm, dm, dm, dm, new THREE.MeshStandardMaterial({ map: face, roughness: .7 }), dm]); dbx.position.z = -.75; const led = new THREE.Mesh(new THREE.CircleGeometry(.014, 20), new THREE.MeshBasicMaterial({ color: '#2a3a20' })); led.position.set(-.33, -.062, .002); drive.add(dbx, led); drive.visible = false; const tray = new THREE.Group(), dark = new THREE.MeshStandardMaterial({ color: '#26242b', roughness: .6 }), well = new THREE.Mesh(new THREE.RingGeometry(.07, .61, 64), new THREE.MeshStandardMaterial({ color: '#1a181f', roughness: .5 })); well.rotation.x = -Math.PI / 2; well.position.set(0, .0095, -.66); tray.add(box(1.262, .018, 1.3, dark, 0, 0, -.66), well, box(1.275, .05, .02, dm, 0, .003, .004)); tray.position.set(0, .0445, 0); drive.add(tray); sc.add(drive); const SLOT = .0445;
  let cases = [], sel = 0, pos = 0, mode = 'shelf', turned = false, fit = 1, wide = 1, reading = null, go = null, run = false, last = 0, rx = 0, ry = 0, vx = 0, vy = 0, drag = null, shown = false, view = { x: 0, y: .16, z: 6 }, up = 0, fl = 0;
  const wake = () => { if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); } };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setSize(w, h, false); wide = w / h; cam.aspect = wide; cam.updateProjectionMatrix(); wake(); }; new ResizeObserver(size).observe(canvas);
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), eu = new THREE.Euler(), s1 = new THREE.Vector3();
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; let busy = false;
    const to = (v, t, k = 9) => { if (still.matches) return t; const n = v + (t - v) * (1 - Math.exp(-k * dt)); if (Math.abs(t - n) > .0006) { busy = true; return n; } return t; };
    const lin = (v, t, d) => { if (still.matches) return t; const n = v < t ? Math.min(t, v + d) : Math.max(t, v - d); if (n !== v) busy = true; return n; };
    if (drag?.kind === 'move') { busy = true; carry(dt); } else if (drag?.kind === 'shelf') busy = true; else pos = to(pos, sel, 8);
    const T = go ? (now - go.t0) / 1000 : 0; if (go) busy = true;
    cases.forEach((c, i) => {
      c.ix = to(c.ix, i, 10); const o = c.ix - pos, a = Math.min(1, Math.abs(o)), s = Math.sign(o), me = i === sel, opened = me && (mode === 'open' || mode === 'disc' || mode === 'go');
      c.open = to(c.open, opened ? 1 : 0, 6.5); c.turn = to(c.turn, me && turned ? 1 : 0, 7); c.hold = to(c.hold, me && (mode === 'disc' || mode === 'go') ? 1 : 0, 6.5); c.peek = to(c.peek, c.job && mode === 'shelf' ? 1 : 0, 7); c.lift = to(c.lift, drag?.kind === 'move' && drag.c === c ? 1 : 0, 11); c.read = lin(c.read, me && reading ? 1 : 0, dt / .85);
      const e = ease(c.open), out = me && mode !== 'shelf' ? 1 : 0;
      c.root.position.set(s * (a * 1.42 + Math.max(0, Math.abs(o) - 1) * .62) + e * (W + D) / 2, 0, -a * .75 + e * .1); c.root.rotation.y = a * .82 + (1 - a) * .3 * (1 - e) + (c.turn * (Math.PI - .55) + (me ? fl : 0)) * (1 - e); c.sp.rotation.y = -Math.PI / 2 * e; c.lid.rotation.y = -Math.PI / 2 * e;
      if (c.lift > 0) { const l = c.lift; c.root.position.x += (c.mx - c.root.position.x) * l; c.root.position.y = .1 * l; c.root.position.z += (.7 - c.root.position.z) * l; c.root.rotation.y *= 1 - .55 * l; } c.root.rotation.z = c.lift * Math.sin(now / 95) * .012;
      c.root.visible = Math.abs(o) < 6; c.shade.position.set(c.root.position.x - e * (W + D) / 2, FLOOR + .003, c.root.position.z + .02); c.shade.scale.set(1.6 + e * 1.6, .62, 1); c.shade.rotation.z = -c.root.rotation.y * (1 - e);
      for (const g of c.inside) g.visible = c.open > .004; c.man.visible = c.open > .004;
      // where the disc is: on its seat, sticking out while it loads, in your hand, or on its way into the drive
      c.root.updateMatrixWorld(); c.at.matrixWorld.decompose(p1, q1, s1); if (c.peek > 0) { c.spin += dt * 5 * c.peek; p2.set(.52 * ease(c.peek), 0, D * .42).applyQuaternion(q1); p1.add(p2); q1.multiply(q2.setFromAxisAngle(p2.set(0, 0, 1), -c.spin)); }
      if (c.hold > 0) { const h = ease(c.hold); p2.set(0, .1, 1.55); q2.setFromEuler(eu.set(rx, ry, 0, 'XYZ')); p1.lerp(p2, h); p1.z += Math.sin(h * Math.PI) * .5; q1.slerp(q2, h); }
      if (go && me) { const k = part(T, .72, 1.52); p2.set(0, drive.position.y + SLOT + .017, drive.position.z + tray.position.z - .66); p1.lerp(p2, k); p1.y += Math.sin(k * Math.PI) * .2; p1.z += Math.sin(k * Math.PI) * .55; q1.slerp(q2.setFromEuler(eu.set(-Math.PI / 2, 0, 0)), k); }
      c.disc.position.copy(p1); c.disc.quaternion.copy(q1); c.disc.visible = !c.empty && c.root.visible && (c.open > .01 || c.peek > .01 || c.hold > .01) && !(go && T > 2.75);
      // the manual slides out from under its clips, comes to you and turns into the one you can read
      c.ma.matrixWorld.decompose(p1, q1, s1); if (c.read > 0) { const k = part(c.read, 0, .42), m = part(c.read, .34, 1), px = reading || c.last, u = 2 * Math.tan(14 * Math.PI / 180) / canvas.clientHeight; if (px) { c.last = px; const far = 1.56 / (px.h * u); p2.set(-.34 * k, 0, -.1 * k).applyQuaternion(q1); p1.add(p2); q1.multiply(q2.setFromAxisAngle(p2.set(0, 0, 1), -.09 * Math.sin(k * Math.PI))); p2.set(px.x * u * far, .1 - px.y * u * far, view.z - far); p1.lerp(p2, m); q1.slerp(q2.setFromEuler(eu.set(0, Math.PI, 0)), m); } }
      { const k = part(c.read, 0, .4); c.qr.position.set(-.25 + k * .95, -.44, -.062 - k * .02); }
      c.man.position.copy(p1); c.man.quaternion.copy(q1); c.man.visible &&= c.root.visible && !(reading && c.read > .999);
    });
    if (shown && (mode === 'disc' || mode === 'go')) ry = to(ry, -.3, 2.6); else if (mode === 'disc' && !drag) { if (still.matches) vx = vy = 0; ry += vy * dt; rx += vx * dt; const f = Math.exp(-1.6 * dt); vx *= f; vy = vy * f; rx = to(rx, clamp(rx, -1.2, 1.2), 5); if (Math.abs(vx) + Math.abs(vy) > .02) busy = true; }
    if (mode === 'shelf' && cases.some(c => c.job)) busy = true;
    if (fl && drag?.kind !== 'flip') { fl = to(fl, 0, 7); if (Math.abs(fl) < .002) fl = 0; } // a case let go settles on its nearest side
    // the camera
    up = to(up, go ? 1 : 0, 7); drive.visible = up > .004; const need = Math.max(2.35, (mode === 'open' ? 3.15 : mode === 'shelf' ? 2.1 : 2) / wide), z = need / 2 / Math.tan(14 * Math.PI / 180); view.z = to(view.z, z, 6);
    const bottom = view.z - 1.6 > 0 ? -(view.z - 1.6) * Math.tan(14 * Math.PI / 180) : -1; drive.position.set(0, .1 + bottom + .3 - (1 - ease(up)) * .7, 1.6);
    tray.position.z = 1.32 * (part(T, .3, 1.15) - part(T, 1.62, 2.72)) * (go ? 1 : 0);
    let cx = 0, cy = .1, cz = view.z, ly = .02; if (go) { const k = part(T, 2.95, 4.15); led.material.color.set(T > 2.7 && (T * 9 | 0) % 2 ? '#7dff6a' : '#2a3a20'); const sy = drive.position.y + SLOT; cy += (sy - cy) * k; ly += (sy - ly) * k; cz += (1.66 - cz) * k * k; }
    cam.position.set(cx, cy + .12 * (go ? 1 - part(T, 2.95, 3.65) : 1), cz); cam.lookAt(0, ly, go ? Math.min(0, cz - 1) : 0); ren.render(sc, cam);
    if (go?.marks) for (const m of go.marks) if (!m.done && T >= m.at) { m.done = true; m.f(); }
    if (busy) requestAnimationFrame(frame); else run = false;
  }
  const ray = new THREE.Raycaster(), hit = e => { const b = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam); const l = cases.flatMap(c => c.root.visible ? c.hits.filter(m => m.userData.act === 'disc' ? c.disc.visible : m === c.qr || m === c.man ? c.open > .5 : true) : []); const h = ray.intersectObjects(l, false)[0], u = h?.object.userData; return u?.act === 'back' && cases[u.i].game.github && h.uv.x > .64 && h.uv.x < .95 && h.uv.y > .165 && h.uv.y < .222 ? { act: 'github', i: u.i } : u; };
  const tags = () => cases.forEach((c, i) => c.hits.forEach(m => { m.userData.i = i; }));
  /** a lifted case follows the pointer, and the others make room */
  function carry(dt) {
    const c = drag.c, b = canvas.getBoundingClientRect(), x = drag.x - b.left - b.width / 2, u = 2 * view.z * Math.tan(14 * Math.PI / 180) / b.height, w = Math.abs(x) * u, e = Math.abs(x) / b.width > .4 ? Math.sign(x) : 0; if (e) pos = clamp(pos + e * dt * 2.4, 0, cases.length - 1);
    c.mx = x * u * (view.z - .7) / view.z; const to = clamp(Math.round(pos + Math.sign(x) * (w < 1.42 ? w / 1.42 : 1 + (w - 1.42) / .62)), 0, cases.length - 1), at = cases.indexOf(c); if (to === at) return;
    const was = cases[sel]; cases.splice(at, 1); cases.splice(to, 0, c); sel = cases.indexOf(was); tags(); on('swap');
  }
  /** the chosen case turns in your hand. On a phone a swipe browses the shelf, until the case has been flipped */
  const mine = e => { hit(e); const c = cases[sel]; return !!c && Math.abs(pos - sel) < .3 && ray.intersectObjects(c.hits.filter(m => m.userData.act !== 'disc'), false).length > 0; };
  canvas.addEventListener('pointerdown', e => { if (go || e.button) return; drag = { kind: mode === 'disc' ? 'disc' : mode === 'shelf' && (e.pointerType !== 'touch' || turned) && mine(e) ? 'flip' : mode, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, p: pos, t: e.timeStamp, far: 0 }; canvas.setPointerCapture(e.pointerId); wake(); const d = drag, h = mode === 'shelf' && cases.length > 1 ? hit(e) : null; clearTimeout(held); if (h) held = setTimeout(() => { if (drag !== d || d.far > 6 || go || mode !== 'shelf') return; d.kind = 'move'; d.c = cases[h.i]; fl = 0; canvas.style.cursor = 'grabbing'; navigator.vibrate?.(18); on('lift'); wake(); }, 420); });
  let held = 0; canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointermove', e => {
    if (!drag) { const h = go ? null : hit(e); canvas.style.cursor = h && (mode === 'disc' ? h.act === 'disc' : mode !== 'open' || h.act !== 'front') ? mode === 'disc' ? 'grab' : mode === 'shelf' && mine(e) ? 'grab' : 'pointer' : 'default'; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, t = Math.max(.008, (e.timeStamp - drag.t) / 1000); drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp; drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0));
    if (drag.kind === 'move') return wake();
    if (drag.kind === 'disc') { shown = false; ry += dx * .011; rx += dy * .011; vy = dx * .011 / t * .6; vx = dy * .011 / t * .6; canvas.style.cursor = 'grabbing'; } if (drag.kind === 'flip' && drag.far > 6) { fl += dx * .0105; canvas.style.cursor = 'grabbing'; } if (drag.kind === 'shelf') pos = clamp(drag.p - (e.clientX - drag.x0) / (canvas.clientHeight * .5), -.35, cases.length - .65); wake();
  });
  const end = e => { if (!drag) return; const d = drag; drag = null; clearTimeout(held); if (d.kind === 'move') { canvas.style.cursor = 'default'; on('order', { ids: cases.map(c => c.game.id), id: d.c.game.id }); } else if (d.kind === 'flip' && d.far > 6) { const c = cases[sel], B = Math.PI - .55, at = .3 + c.turn * B + fl, back = Math.cos(at) < 0, off = at - .3 - (back ? B : 0); fl = Math.atan2(Math.sin(off), Math.cos(off)); c.turn = back ? 1 : 0; turned = back; on('turn', back); } else if (d.kind === 'shelf' && d.far > 6) on('select', clamp(Math.round(pos + Math.sign(pos - d.p) * .25), 0, cases.length - 1)); else if (d.far <= 6 && e.type === 'pointerup') { const h = hit(e); on('pick', h || null); } if (e.timeStamp - d.t > 90) vx = vy = 0; wake(); };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  let wh = 0; canvas.addEventListener('wheel', e => { e.preventDefault(); if (mode !== 'shelf') return; wh += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(wh) > 50) { on('select', clamp(sel + Math.sign(wh), 0, cases.length - 1)); wh = 0; } }, { passive: false });
  return {
    async games(list) { for (const c of cases) { sc.remove(c.root, c.disc, c.shade, c.man); } cases = list.map(makeCase); for (const c of cases) { c.shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })); c.shade.rotation.x = -Math.PI / 2; sc.add(c.root, c.disc, c.shade, c.man); } await Promise.all(['700 20px Condensed', '500 20px Condensed', '800 20px Stencil', '700 20px Pixel', '500 20px Pixel'].map(f => document.fonts.load(f))); await Promise.all(cases.map(c => c.paint())); wake(); },
    set(o) { if ('sel' in o) sel = o.sel; if ('mode' in o && o.mode !== mode) { mode = o.mode; if (mode === 'disc') { rx = .12; ry = -Math.PI * 2 - .3; vx = vy = 0; shown = true; } } if ('turned' in o) turned = o.turned; if ('reading' in o) reading = o.reading; if (o.is) cases.forEach(c => Object.assign(c, o.is[c.game.id])); wake(); },
    order(ids) { if (drag?.kind === 'move' || ids.every((id, i) => cases[i]?.game.id === id)) return; cases.sort((a, b) => ids.indexOf(a.game.id) - ids.indexOf(b.game.id)); tags(); wake(); },
    /** the disc goes into the drive. Each mark is a time in seconds and something to do then */
    insert(marks) { mode = 'go'; vx = vy = 0; go = { t0: performance.now(), marks }; wake(); }, reset() { go = null; mode = 'shelf'; wake(); }, still: () => still.matches,
  };
}
