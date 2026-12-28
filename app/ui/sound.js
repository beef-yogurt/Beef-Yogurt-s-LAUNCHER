// Everything you hear: the drive, the way into a game, and each game's theme while its case is open.
const Sound = (() => {
  let c = null, out = null, on = true, now = '', cur = null, live = [], low = false; try { on = localStorage.getItem('sound') !== 'off'; } catch { } const kept = {};
  const start = () => { if (!c) { c = new AudioContext(); out = c.createGain(); out.connect(c.destination); } if (c.state === 'suspended' && !document.hidden) c.resume().catch(() => { }); return c; };
  const load = u => kept[u] ||= fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).catch(() => { delete kept[u]; return null; });
  document.addEventListener('visibilitychange', () => { if (c) document.hidden ? c.suspend().catch(() => { }) : c.resume().catch(() => { }); });
  function run(b, vol, loop, fade) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = loop; g.gain.setValueAtTime(fade ? 0 : vol, c.currentTime); if (fade) g.gain.linearRampToValueAtTime(vol, c.currentTime + fade); s.connect(g); g.connect(out); s.start(); const v = { s, g }; live.push(v); s.onended = () => { live = live.filter(x => x !== v); }; return v; }
  const end = (v, t) => { if (!v) return; const n = c.currentTime; v.g.gain.cancelScheduledValues(n); v.g.gain.setValueAtTime(v.g.gain.value, n); v.g.gain.linearRampToValueAtTime(0, n + t); try { v.s.stop(n + t); } catch { } };
  return {
    get on() { return on; }, set(v) { on = v; try { localStorage.setItem('sound', v ? 'on' : 'off'); } catch { } if (!v && c) { now = ''; cur = null; live.forEach(x => end(x, .15)); } },
    async play(name, vol = 1) { window.__heard?.push([performance.now(), name]); if (!on) return; start(); const b = await load(`sounds/${name}.mp3`); if (b && on) run(b, vol, false, 0); },
    /** one theme at a time: opening a case starts it, closing it lets it fade */
    async theme(u) { if (!on || u === now) return; now = u; if (cur) { end(cur, .6); cur = null; } if (!u) return; window.__heard?.push([performance.now(), u]); start(); const b = await load(u); if (b && now === u && on && !cur) cur = run(b, low ? .13 : .55, true, .7); },
    /** a voice: done when it has finished, end() to cut it off */
    async speak(u) { if (!on) return null; start(); const b = await load(u); if (!b || !on) return null; const v = run(b, 1, false, 0); let fin; const done = new Promise(r => fin = r); v.s.addEventListener('ended', fin); return { done, end: () => end(v, .12) }; },
    duck(yes) { low = yes; if (cur) cur.g.gain.setTargetAtTime(yes ? .13 : .55, c.currentTime, .25); },
    /** the music stops dead, as if somebody pulled the needle off */
    cut() { now = ''; if (cur) { end(cur, .03); cur = null; } },
    hush() { if (c) live.filter(x => x !== cur).forEach(x => end(x, .8)); },
  };
})();
