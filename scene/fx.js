// Light, shadow and color of the shelf. The scene is drawn into a picture with real brightness (HDR), and the last step turns that into what the screen shows.
// Switched off (`v.on`), everything is drawn exactly as it was before this file existed.
import * as THREE from 'three'; import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'; import { guess, pace } from './pace.js';

/** the width of the strip the shadows cover, in scene units */
const SPAN = 9.6, C = THREE.ShaderChunk, mix = THREE.MathUtils.lerp;
// softer shadows: more looks at the shadow map, turned differently for every pixel. A bigger map gets more of them
C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/, `int taps = shadowMapSize.x > 4000. ? 18 : shadowMapSize.x > 2000. ? 11 : 6; shadow = 0.; for (int i = 0; i < taps; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, taps, phi) * radius, shadowCoord.z)); shadow /= float(taps);`);
if (!C.shadowmap_pars_fragment.includes('int taps')) console.warn('Shadows: the 3D library changed, using its own softness');

/** the moods: a room all around made of glowing panels, some many times brighter than white, and the two lamps. ground, horizon and sky color, then panels [x, y, z, width, height, color, brightness] */
export const MOODS = {
  Room: { key: ['#fff4e6', 5.2], rim: ['#ff7ac0', 1.2], at: [-3.4, 4.4, 4.3], env: .68 },
  Sunset: { key: ['#ffe0bd', 6.2], rim: ['#ff5fa8', 1.8], at: [-4.4, 3.5, 4.1], env: .72, sky: ['#54463f', '#cdb09c', '#7466a8'], panels: [[-7, 3, 5, 3, 3, '#ffcf94', 20], [6, 2, -5, 5, 2, '#ff8fbe', 5], [0, 9, 2, 7, 3, '#d9ccff', 5], [5, 4, 7, 3.5, 4, '#ffeedd', 7]] },
  Studio: { key: ['#ffffff', 5.4], rim: ['#cfe0ff', 1.6], at: [-2.8, 5, 4.2], env: .66, sky: ['#3a3a40', '#75777f', '#50535c'], panels: [[-6, 4, 5, 2.4, 6, '#ffffff', 13], [6.5, 3, 5, 2.4, 6, '#eef3ff', 11], [0, 9, 1, 8, 3, '#ffffff', 8], [0, 2, -8, 9, .5, '#ffffff', 6]] },
  Neon: { key: ['#dcd2ff', 4.8], rim: ['#ff2fa0', 2.8], at: [-3.4, 4.4, 4.2], env: .8, sky: ['#1c1238', '#4a3a86', '#33307a'], panels: [[-7, 2.5, 4, 1, 7, '#ff5fb4', 18], [7, 2.5, 4, 1, 7, '#3fe8d6', 18], [0, 8, 2, 8, 1.2, '#b79aff', 16], [0, 1, -8, 9, .6, '#ffae60', 8], [0, 3, 9, 6, 2, '#ffffff', 5]] },
};
/** the light as it was before */ const OLD = { key: ['#ffffff', 1.7], rim: ['#ff7ac0', 1.1], at: [-2, 3, 5], env: 1 };
export const TONES = ['ACES', 'AgX', 'Neutral', 'None'];
/** from a strong computer down to a weak phone. The launcher picks one by itself (`pace.js`): people get no graphics options, the owner wants it that way */
export const LEVELS = [
  { ratio: 2, map: 4096, looks: 20, bloom: true, smooth: 4 }, { ratio: 1.5, map: 2048, looks: 12, bloom: true, smooth: 4 }, { ratio: 1.25, map: 2048, looks: 0, bloom: true, smooth: 4 }, { ratio: 1, map: 1024, looks: 0, bloom: false, smooth: 2 },
  /* drawn straight to the screen, same lamps, no shadows */ { ratio: 1, plain: true },
];
export const START = { on: true, level: matchMedia('(pointer: coarse)').matches ? 'Medium' : 'High', mood: 'Room', env: 1, key: 1, rim: 1, shadow: true, shadowDark: .85, shadowSoft: .07, ao: true, aoPower: 1, aoSize: .22, bloom: true, bloomPower: .55, bloomSize: .6, tone: 'ACES', exposure: 1.08, grade: true, contrast: 1.06, color: 1.08, warm: 0, tint: 0, vignette: .28 };

const V = 'varying vec2 u; void main() { u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
/** a value that must arrive on the screen just so (the player's window) goes backwards through the film curve first */
const UN = `uniform float fxOn, fxExp; vec3 unfilm(vec3 c) { const mat3 A = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777), B = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); vec3 y = clamp(inverse(B) * min(c, vec3(.95)), 0., .97), a = 1. - .983729 * y, b = .0245786 - .432951 * y, k = 9.0537e-5 + .238081 * y; return max(inverse(A) * ((-b + sqrt(b * b + 4. * a * k)) / (2. * a)), 0.) * .6 / fxExp; }\n`;

export function effects(ren, sc, cam, key, rimL) {
  const v = { ...START }, plain = () => !v.on || LEVELS[v.level].plain, share = { fxOn: { value: 1 }, fxExp: { value: 1 } }, AMBER = new THREE.Color('#ff9a4a'), size = new THREE.Vector2(), glowing = [], fakes = []; let rt = null, half = null, chain = [], dirty = true, slow = 1;
  // ---- the room all around ----
  const pm = new THREE.PMREMGenerator(ren), rooms = {}, room = name => rooms[name] ??= (() => {
    const m = MOODS[name]; if (!m.sky) return pm.fromScene(new RoomEnvironment(), .03).texture; const s = new THREE.Scene(), [a, b, c] = m.sky.map(x => new THREE.Color(x));
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: a }, b: { value: b }, c: { value: c } }, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 a, b, c; varying vec3 p; void main() { float y = normalize(p).y; gl_FragColor = vec4(y < 0. ? mix(b * .6, a, smoothstep(0., .35, -y)) : mix(b, c, smoothstep(0., .7, y)), 1.); }' })));
    for (const [x, y, z, w, h, col, f] of m.panels) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(f), side: THREE.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); } const t = pm.fromScene(s, .02).texture; s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return t;
  })();
  const was = { env: null }, lamp = { key: new THREE.Color('#fff'), rim: new THREE.Color('#ff7ac0'), k: 1.7, r: 1.1, at: new THREE.Vector3(-2, 3, 5) }, goal = new THREE.Color(), goalAt = new THREE.Vector3();
  key.shadow.camera.left = -SPAN / 2; key.shadow.camera.right = SPAN / 2; key.shadow.camera.top = SPAN / 2; key.shadow.camera.bottom = -SPAN / 2; key.shadow.camera.near = .5; key.shadow.camera.far = 14; key.shadow.bias = -.0004; key.shadow.normalBias = .014; ren.shadowMap.type = THREE.PCFShadowMap; sc.add(key.target); key.target.position.set(0, -.35, -.6);
  // ---- the steps after drawing ----
  const tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))), flat = new THREE.Scene(), eye = new THREE.Camera(); tri.frustumCulled = false; flat.add(tri);
  const step = (fragmentShader, uniforms, extra) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, ...extra }), run = (m, to) => { tri.material = m; ren.setRenderTarget(to); ren.render(flat, eye); };
  const U = o => Object.fromEntries(Object.entries(o).map(([k, value]) => [k, { value }])), DEPTH = 'uniform sampler2D dep; uniform vec4 lens; float deep(vec2 p) { float d = textureLod(dep, p, 0.).r; return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); } vec3 at(vec2 p) { float z = deep(p); return vec3((p * 2. - 1.) * z / lens.zw, z); }';
  const ao = step(`varying vec2 u; uniform vec2 px; uniform float size, looks; ${DEPTH}
    void main() { vec3 p = at(u); if (p.z > lens.y * .9) { gl_FragColor = vec4(1.); return; } vec3 l = p - at(u - vec2(px.x, 0.)), r = at(u + vec2(px.x, 0.)) - p, d = p - at(u - vec2(0., px.y)), t = at(u + vec2(0., px.y)) - p, n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(t.z) ? d : t)); if (n.z > 0.) n = -n;
      float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853, sum = 0.; vec2 reach = min(size / p.z * lens.zw * .5, vec2(.25));
      for (float i = 0.; i < looks; i++) { float k = (i + .5) / looks, w = a + i * 2.3999632; vec3 q = at(u + vec2(cos(w), sin(w)) * reach * k) - p; float dd = dot(q, q), f = max(0., 1. - dd / (size * size)); sum += f * f * max(0., dot(q, n) / sqrt(dd + 1e-6) - .12); }
      gl_FragColor = vec4(clamp(1. - 4.6 * sum / looks, 0., 1.), 0., 0., 1.); }`, U({ dep: null, lens: new THREE.Vector4(), px: new THREE.Vector2(), size: .2, looks: 12 }));
  const blur = step(`varying vec2 u; uniform sampler2D tex; uniform vec2 way; ${DEPTH} void main() { float z = deep(u), s = 0., n = 0.; for (float i = -3.; i <= 3.; i++) { vec2 p = u + way * i; float w = exp(-i * i / 7.) * max(.001, 1. - abs(deep(p) - z) * 14.); s += textureLod(tex, p, 0.).r * w; n += w; } gl_FragColor = vec4(s / n, 0., 0., 1.); }`, U({ tex: null, dep: null, lens: new THREE.Vector4(), way: new THREE.Vector2() }));
  const pickM = step(`varying vec2 u; uniform sampler2D tex, own, dep; void main() { vec4 c = textureLod(tex, u, 0.); float hid = step(textureLod(dep, u, 0.).r + .0004, textureLod(own, u, 0.).r); gl_FragColor = vec4(min(c.rgb, vec3(40.)) * (1. - hid), 1.); }`, U({ tex: null, own: null, dep: null }));
  const down = step('varying vec2 u; uniform sampler2D tex; uniform vec2 px; void main() { vec3 c = textureLod(tex, u, 0.).rgb * 4.; for (int i = 0; i < 4; i++) c += textureLod(tex, u + px * vec2(i % 2 * 2 - 1, i / 2 * 2 - 1), 0.).rgb; gl_FragColor = vec4(c / 8., 1.); }', U({ tex: null, px: new THREE.Vector2() }));
  const up = step('varying vec2 u; uniform sampler2D tex; uniform vec2 px; uniform float f; void main() { vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(tex, u + px * vec2(x, y), 0.).rgb * float((2 - abs(x)) * (2 - abs(y))); gl_FragColor = vec4(c / 16. * f, 1.); }', U({ tex: null, px: new THREE.Vector2(), f: 1 }), { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation });
  const last = step(`varying vec2 u; uniform sampler2D pic, shade, glow; uniform float aoF, glowF, contrast, color, vig, wide; uniform vec3 gain; uniform int tone; uniform float exposure;
    ${C.tonemapping_pars_fragment.replace('uniform float toneMappingExposure;', '#define toneMappingExposure exposure')}
    vec3 film(vec3 c) { c = tone == 0 ? ACESFilmicToneMapping(c) : tone == 1 ? AgXToneMapping(c) : tone == 2 ? NeutralToneMapping(c) : clamp(c * exposure, 0., 1.); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c *= gain; c = (c - .5) * contrast + .5; return clamp(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, color), 0., 1.); }
    void main() { vec4 p = textureLod(pic, u, 0.); float a = clamp(p.a, 0., 1.); vec3 c = a > .001 ? max(p.rgb, 0.) / a : vec3(0.), g = textureLod(glow, u, 0.).rgb * glowF; c *= mix(1., textureLod(shade, u, 0.).r, aoF); vec3 black = film(vec3(0.)), o = film(c + g) * a, h = max(film(g) - black, 0.) * (1. - a); o += h; a = max(a, min(1., a + max(h.r, max(h.g, h.b)))); vec2 d = (u - .5) * vec2(min(wide, 1.6), 1.) * 1.05; float k = 1. - vig * smoothstep(.32, 1.15, length(d) * 1.25); o *= k; a = 1. - (1. - a) * k;
      o += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255. * a; gl_FragColor = vec4(clamp(o, 0., 1.), a); }`, U({ pic: null, shade: null, glow: null, aoF: 0, glowF: 0, contrast: 1, color: 1, vig: 0, wide: 1, gain: new THREE.Vector3(1, 1, 1), tone: 0, exposure: 1 }));
  const HDR = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }, none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1), full = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); none.needsUpdate = full.needsUpdate = true; let aoA, aoB, glowT;
  const drop = () => { for (const t of [rt, glowT, aoA, aoB, ...chain]) { t?.depthTexture?.dispose(); t?.dispose(); } rt = glowT = aoA = aoB = null; chain = []; };
  function make() {
    drop(); ren.getDrawingBufferSize(size); const w = Math.max(2, size.x), h = Math.max(2, size.y), L = LEVELS[v.level], hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1), deepT = () => { const t = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); t.minFilter = t.magFilter = THREE.NearestFilter; return t; };
    rt = new THREE.WebGLRenderTarget(w, h, { ...HDR, depthBuffer: true, samples: L.smooth, depthTexture: deepT() }); glowT = new THREE.WebGLRenderTarget(hw, hh, { ...HDR, depthBuffer: true, depthTexture: deepT() }); aoA = new THREE.WebGLRenderTarget(hw, hh, { depthBuffer: false }); aoB = aoA.clone(); let a = hw, b = hh; for (let i = 0; i < 6 && Math.min(a, b) > 6; i++) { chain.push(new THREE.WebGLRenderTarget(a, b, HDR)); a = Math.max(1, a >> 1); b = Math.max(1, b >> 1); }
    if (key.shadow.mapSize.x !== L.map) { key.shadow.map?.dispose(); key.shadow.map = null; key.shadow.mapSize.set(L.map, L.map); } dirty = false;
  }
  const api = {
    v, MOODS, TONES, LEVELS, START, 
    /** how sharp the picture is at most */ ratio: () => v.on ? LEVELS[v.level].ratio : 2, /** how long the last picture took, while things move */ time(ms) { if (!v.on) return; const i = speed.feed(ms); if (i !== null) { api.set({ level: i }); try { localStorage.setItem('fine', JSON.stringify([i, Date.now()])); } catch { } } }, resized() { dirty = true; }, change: () => { },
    set(o) { const l = v.level, on = v.on; Object.assign(v, o); if (v.level !== l || v.on !== on) { dirty = true; if (plain()) drop(); api.change(true); } else api.change(false); },
    /** these shine by themselves, so they get the glow. Values made for the screen are kept as they are */
    glows(...l) { for (const o of l) { o.layers.enable(1); glowing.push(o); } }, exact(...l) { for (const m of l) { m.onBeforeCompile = s => { Object.assign(s.uniforms, share); s.fragmentShader = UN + s.fragmentShader.replace('#include <tonemapping_fragment>', 'if (fxOn > .5) gl_FragColor.rgb = unfilm(gl_FragColor.rgb);\n#include <tonemapping_fragment>'); }; m.customProgramCacheKey = () => 'exact'; m.needsUpdate = true; } },
    /** the painted shadows from before: only a trace of them stays under the real ones */
    fake(m, k = .4) { fakes.push([m, m.opacity, k]); }, unfake(l) { for (let i = fakes.length; i--;) if (l.includes(fakes[i][0])) fakes.splice(i, 1); }, solid(o) { o.traverse(m => { if (!m.isMesh) return; const l = [m.material].flat(); m.castShadow = l.some(q => q.visible && !q.transparent); m.receiveShadow = l.some(q => q.isMeshStandardMaterial); }); },
    compile(s) { if (!plain() && rt) ren.setRenderTarget(rt); ren.compile(s, cam); ren.setRenderTarget(null); },
    draw(dusk, dt) {
      const m = v.on ? MOODS[v.mood] : OLD, ex = (1.18 - .87 * dusk) * (v.on ? v.exposure : 1), k = still.matches ? 1 : 1 - Math.exp(-5 * dt); let moving = false;
      if (was.env !== m) { was.env = m; sc.environment = room(v.on ? v.mood : 'Room'); }
      goal.set(m.key[0]); lamp.key.lerp(goal, k); goal.set(m.rim[0]); lamp.rim.lerp(goal, k); lamp.k = mix(lamp.k, m.key[1], k); lamp.r = mix(lamp.r, m.rim[1], k); lamp.at.lerp(goalAt.set(...m.at), k); if (Math.abs(lamp.k - m.key[1]) + Math.abs(lamp.r - m.rim[1]) + lamp.at.distanceTo(goalAt) > .004) moving = true;
      ren.toneMappingExposure = ex; sc.environmentIntensity = (.62 - .16 * dusk) * m.env * (v.on ? v.env : 1); key.color.copy(lamp.key).lerp(AMBER, dusk * .3); rimL.color.copy(lamp.rim).lerp(AMBER, dusk * .3); key.intensity = lamp.k * (v.on ? v.key : 1); rimL.intensity = lamp.r * (v.on ? v.rim : 1); key.position.copy(lamp.at);
      const pl = plain(), sh = !pl && v.shadow; document.documentElement.classList.toggle('lit', v.on && v.grade); if (ren.shadowMap.enabled !== sh) { ren.shadowMap.enabled = key.castShadow = sh; } key.shadow.intensity = v.shadowDark; for (const f of fakes) f[0].opacity = f[1] * (sh ? 1 - (1 - f[2]) * v.shadowDark : 1); share.fxOn.value = pl ? 0 : 1; share.fxExp.value = ex;
      if (pl) { ren.setRenderTarget(null); ren.render(sc, cam); return moving; }
      if (dirty || !rt) make(); key.shadow.radius = v.shadowSoft * key.shadow.mapSize.x / SPAN; const L = LEVELS[v.level], w = rt.width, h = rt.height, P = cam.projectionMatrix.elements, lens = [cam.near, cam.far, P[0], P[5]], q = last.uniforms;
      ren.setRenderTarget(rt); ren.setClearColor(0, 0); ren.clear(); ren.render(sc, cam); const auto = ren.autoClear; ren.autoClear = false;
      const A = v.ao && L.looks && v.aoPower > 0; if (A) { const a = ao.uniforms, b = blur.uniforms; a.dep.value = b.dep.value = rt.depthTexture; a.lens.value.set(...lens); b.lens.value.set(...lens); a.px.value.set(2 / w, 2 / h); a.size.value = v.aoSize; a.looks.value = L.looks; run(ao, aoA); b.tex.value = aoA.texture; b.way.value.set(2 / w, 0); run(blur, aoB); b.tex.value = aoB.texture; b.way.value.set(0, 2 / h); run(blur, aoA); }
      const B = v.bloom && L.bloom && v.bloomPower > 0; if (B) {
        const e = sc.environmentIntensity; sc.environmentIntensity = 0; const shE = ren.shadowMap.enabled; ren.shadowMap.autoUpdate = false; cam.layers.set(1); ren.setRenderTarget(glowT); ren.clear(); ren.render(sc, cam); cam.layers.set(0); ren.shadowMap.autoUpdate = true; sc.environmentIntensity = e;
        pickM.uniforms.tex.value = glowT.texture; pickM.uniforms.own.value = glowT.depthTexture; pickM.uniforms.dep.value = rt.depthTexture; run(pickM, chain[0]); for (let i = 1; i < chain.length; i++) { down.uniforms.tex.value = chain[i - 1].texture; down.uniforms.px.value.set(1 / chain[i - 1].width, 1 / chain[i - 1].height); run(down, chain[i]); }
        for (let i = chain.length - 1; i > 0; i--) { up.uniforms.tex.value = chain[i].texture; up.uniforms.px.value.set(1 / chain[i].width, 1 / chain[i].height); up.uniforms.f.value = .35 + v.bloomSize * .75; run(up, chain[i - 1]); }
      }
      const G = v.grade; q.pic.value = rt.texture; q.shade.value = A ? aoA.texture : full; q.aoF.value = A ? v.aoPower : 0; q.glow.value = B ? chain[0].texture : none; q.glowF.value = B ? v.bloomPower * .3 : 0; q.contrast.value = G ? v.contrast : 1; q.color.value = G ? v.color : 1; q.vig.value = G ? v.vignette : 0; q.wide.value = w / h; const g = api.gain(); q.gain.value.set(...g); q.tone.value = TONES.indexOf(v.tone); q.exposure.value = ex; run(last, null); ren.autoClear = auto; return moving;
    },
    gain() { return v.on && v.grade ? [1 + v.warm * .16 + v.tint * .05, 1 + v.warm * .02 - v.tint * .10, 1 - v.warm * .20 + v.tint * .05] : [1, 1, 1]; },
  }; const gl = ren.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info'), able = ren.extensions.has('EXT_color_buffer_float') || ren.extensions.has('EXT_color_buffer_half_float'); let first = able ? guess({ touch: matchMedia('(pointer: coarse)').matches, cores: navigator.hardwareConcurrency, memory: navigator.deviceMemory, renderer: String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) }) : 4;
  // what it found here last time. After a week it tries one level finer again
  if (able) try { const [i, t] = JSON.parse(localStorage.getItem('fine')); if (LEVELS[i]) first = Date.now() - t < 6048e5 ? i : Math.max(0, i - 1); } catch { } v.level = first; const speed = pace(first, LEVELS.length); const still = matchMedia('(prefers-reduced-motion: reduce)'); return api;
}
