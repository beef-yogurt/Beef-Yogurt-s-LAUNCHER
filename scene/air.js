// The air in the room: a soft beam from the lamp, standing still. No dust: the owner had it taken out (1 January 2027)
import * as THREE from 'three';
export function air(sc) {
  const time = { value: 0 }, power = { value: 0 }, dim = { value: 0 }, g = new THREE.Group(); g.visible = false; sc.add(g);
  const V = 'varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', F = `varying vec2 u; uniform float time, power, dim, seed; float h(float x) { return fract(sin(x * 91.7) * 4375.85); } float n(float x) { float i = floor(x), f = fract(x); f *= f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
    void main() { float x = (u.x - .5) * 2. / mix(.55, 1., 1. - u.y), side = smoothstep(1., .25, abs(x)), rays = .55 + .45 * n(x * 5. + seed + time * .05) + .25 * n(x * 13. - time * .03 + seed); float a = side * rays * smoothstep(0., .45, u.y) * smoothstep(1.02, .6, u.y) * .17 * power; gl_FragColor = vec4(mix(vec3(1.5, 1.22, .86), vec3(1.2, .72, .36), dim), a * mix(1., .55, dim)); }`;
  for (const [x, y, z, w, h, turn, seed] of [[-1.55, .75, -1.35, 1.9, 4.4, -.62, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: F, transparent: true, depthWrite: false, uniforms: { time, power, dim, seed: { value: seed } } })); m.position.set(x, y, z); m.rotation.z = -turn; m.raycast = () => { }; g.add(m); }
  return { set(k, dusk) { g.visible = k > 0; if (!g.visible) return; power.value = k; dim.value = dusk; } };
}
