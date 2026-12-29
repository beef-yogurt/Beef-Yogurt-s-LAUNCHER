// Everything you hear: the drive, the way into a game, and each game's theme while its case is open.
const Sound = (() => {
  let c = null, out = null, on = true, now = '', cur = null, live = [], low = false; try { on = localStorage.getItem('sound') !== 'off'; } catch { } const kept = {};
  const start = () => { if (!c) { c = new AudioContext(); out = c.createGain(); out.connect(c.destination); } if (c.state === 'suspended' && !document.hidden) c.resume().catch(() => { }); return c; };
  const load = u => kept[u] ||= fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).catch(() => { delete kept[u]; return null; });
  document.addEventListener('visibilitychange', () => { if (c) document.hidden ? c.suspend().catch(() => { }) : c.resume().catch(() => { }); });
  function run(b, vol, loop, fade) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = loop; g.gain.setValueAtTime(fade ? 0 : vol, c.currentTime); if (fade) g.gain.linearRampToValueAtTime(vol, c.currentTime + fade); s.connect(g); g.connect(out); s.start(); const v = { s, g }; live.push(v); s.onended = () => { live = live.filter(x => x !== v); }; return v; }
  const end = (v, t) => { if (!v) return; const n = c.currentTime; v.g.gain.cancelScheduledValues(n); v.g.gain.setValueAtTime(v.g.gain.value, n); v.g.gain.linearRampToValueAtTime(0, n + t); try { v.s.stop(n + t); } catch { } };
  /** the room itself: a soft hiss, so the shelf isn't dead silent. A browser only allows it after the first click or key */
  let still = null, quiet = false; const room = x => {
    const r = x.sampleRate, n = r * 8 | 0, f = r * .6 | 0, b = x.createBuffer(2, n, r);
    for (let ch = 0; ch < 2; ch++) { const w = new Float32Array(n + f); let a = 0, l = 0, m = 0, h = 0, sum = 0; for (let i = 0; i < n + f; i++) { const v = Math.random() * 2 - 1; a = .985 * a + .12 * v; l = .86 * l + .14 * (a + v * .16); m = .9 * m + .1 * l; h += (m - h) * .012; w[i] = m - h; sum += w[i] * w[i]; } const k = 1 / Math.sqrt(sum / (n + f)), d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = w[i] * k * .1; for (let i = 0; i < f; i++) { const t = i / f * Math.PI / 2; d[i] = (w[i] * Math.sin(t) + w[n + i] * Math.cos(t)) * k * .1; } } return b;
  };
  const breathe = () => { if (quiet && on) { if (still || !(navigator.userActivation?.hasBeenActive ?? true)) return; start(); still = run(kept.room ||= room(c), .12, true, 1.4); } else if (still) { end(still, .7); still = null; } };
  /** the player's fan: spins up when it's switched on, then stays only just audible */
  let fan = null, spin = false, lit = false, up = null; const BOOT = .7; const FAN = .0045, blow = x => { const r = x.sampleRate, n = r * 4 | 0, b = x.createBuffer(1, n, r), d = b.getChannelData(0), f = r * .4 | 0, w = new Float32Array(n + f); let a = 0, l = 0, sum = 0; for (let i = 0; i < n + f; i++) { const v = Math.random() * 2 - 1; a += (v - a) * .07; l += (a - l) * .006; w[i] = a - l; sum += w[i] * w[i]; } const k = 1 / Math.sqrt(sum / (n + f)); for (let i = 0; i < n; i++) { const u = i / f * Math.PI / 2, v = i < f ? w[i] * Math.sin(u) + w[n + i] * Math.cos(u) : w[i], t = i / r * Math.PI * 2; d[i] = v * k * (1 + .12 * Math.sin(t * 2.5)) + .5 * Math.sin(t * 118) + .22 * Math.sin(t * 236) + .1 * Math.sin(t * 354); } return b; };
  const whirr = (x, to, t) => { const s = x.createBufferSource(), g = x.createGain(); s.buffer = kept.fan ||= blow(x); s.loop = true; s.playbackRate.setValueAtTime(.4, t); s.playbackRate.linearRampToValueAtTime(1, t + 4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(FAN, t + 5); s.connect(g); g.connect(to); s.start(t); return { s, g }; };
  const cool = () => { const go = spin && on; if (go && !fan && (navigator.userActivation?.hasBeenActive ?? true)) { start(); fan = whirr(c, out, c.currentTime); } else if (!go && fan) { const n = c.currentTime, { s, g } = fan; fan = null; s.playbackRate.cancelScheduledValues(n); s.playbackRate.setValueAtTime(s.playbackRate.value, n); s.playbackRate.linearRampToValueAtTime(.3, n + 1.2); g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + 1.2); s.stop(n + 1.3); } };
  for (const e of ['pointerup', 'click', 'keydown']) addEventListener(e, () => setTimeout(() => { breathe(); cool(); }), true);
  return {
    room, whirr, /** true while the player is on */ fan(power, busy) { if (power !== lit) { lit = power; if (power) this.boot(); else { end(up, .35); up = null; } } spin = power && !busy; cool(); }, /** the owner's own recording of a computer starting */ async boot() { window.__heard?.push([performance.now(), 'boot']); if (!on) return; start(); const b = await load('sounds/boot.mp3'); if (b && on && lit) up = run(b, BOOT, false, 0); }, /** true while nothing else plays: no case open, no game running */ air(v) { quiet = v; breathe(); },
    get on() { return on; }, set(v) { on = v; try { localStorage.setItem('sound', v ? 'on' : 'off'); } catch { } if (!v && c) { now = ''; cur = still = null; live.forEach(x => end(x, .15)); } breathe(); cool(); },
    async play(name, vol = 1) { window.__heard?.push([performance.now(), name]); if (!on) return; start(); const b = await load(`sounds/${name}.mp3`); if (b && on) run(b, vol, false, 0); },
    /** one theme at a time: opening a case starts it, closing it lets it fade */
    async theme(u) { if (!on || u === now) return; now = u; if (cur) { end(cur, .6); cur = null; } if (!u) return; window.__heard?.push([performance.now(), u]); start(); const b = await load(u); if (b && now === u && on && !cur) cur = run(b, low ? .13 : .55, true, .7); },
    /** a voice: done when it has finished, end() to cut it off */
    async speak(u) { if (!on) return null; start(); const b = await load(u); if (!b || !on) return null; const v = run(b, 1, false, 0); let fin; const done = new Promise(r => fin = r); v.s.addEventListener('ended', fin); return { done, end: () => end(v, .12) }; },
    duck(yes) { low = yes; if (cur) cur.g.gain.setTargetAtTime(yes ? .13 : .55, c.currentTime, .25); },
    /** the music stops dead, as if somebody pulled the needle off */
    cut() { now = ''; if (cur) { end(cur, .03); cur = null; } },
    hush() { if (c) live.filter(x => x !== cur && x !== still && x !== up).forEach(x => end(x, .8)); },
  };
})();
