// Reads the manual aloud, each project in a voice of its own. The recordings are art/say-<project>-<code>.mp3, and the code comes from the words,
// so a page whose words changed is never read out wrongly. Until it's recorded again (tools/voices.py) it stays quiet: another voice in between sounds wrong.
// Only a project that never picked a voice is read by the computer's own.
const Voice = (() => {
  const line = t => /[.!?:]$/.test(t.trim()) ? t.trim() : t.trim() + '.';
  const spoken = p => [line(p.title), ...p.keys.map(k => `${k[0]}: ${line(k[1])}`), ...p.list.map(k => `${k[0]}: ${line(k[1])}`), ...(p.maps.length ? [p.maps.map(m => m[0]).join(', ') + '.'] : []), ...p.text.map(line)].join('\n');
  const code = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
  /* take: raise it in games.json when a project's voice itself changed, so every launcher fetches the new recordings */ const file = (id, p, take) => `say-${id}-${code(spoken(p))}${take ? '-' + take : ''}.mp3`, own = { 'break-cover': [.7, .95], 'trigger-line': [1.15, 1], 'fair-line': [1, .85], 'battle-chess': [.5, .8], civic: [.85, 1], streamsim: [1.5, 1.15] };
  let turn = 0, now = null; const wait = ms => new Promise(r => setTimeout(r, ms));
  const stop = () => { turn++; if (now) { now(); now = null; } if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); if (typeof Sound !== 'undefined') Sound.duck(false); };
  return {
    spoken, file, stop,
    /** the pages you can see, one after the other. Turning the page or closing the manual cuts it short */
    async read(id, pages, take, recorded) {
      stop(); if (!Sound.on || !pages.length) return; const me = turn; await wait(650); if (me !== turn) return; Sound.duck(true);
      for (const p of pages) {
        window.__heard?.push([performance.now(), file(id, p, take)]); const s = await Sound.speak('art/' + file(id, p, take)); if (me !== turn) { s?.end(); return; }
        if (s) { now = s.end; await s.done; } else if (!recorded && typeof speechSynthesis !== 'undefined') await new Promise(r => { const u = new SpeechSynthesisUtterance(spoken(p)); u.lang = 'en-US'; [u.pitch, u.rate] = own[id] || [1, 1]; u.onend = u.onerror = r; speechSynthesis.speak(u); });
        if (me !== turn) return; await wait(350); if (me !== turn) return;
      }
      Sound.duck(false);
    },
  };
})();
