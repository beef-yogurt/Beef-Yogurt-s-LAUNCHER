// Stands in for the Windows app when the shelf is opened in a browser: same screen, but games open right here instead of being installed.
window.launcher = (() => {
  const info = window.SHELF, S = { games: [], online: true, checked: false, set: { auto: false }, self: '', version: '' }, tell = []; const push = () => tell.forEach(f => f(S));
  const entry = (g, m) => ({ ...g, state: g.play ? 'ready' : 'soon', installed: !!g.play, running: false, version: m?.version || '', next: m?.version || '', build: m?.build || '', date: m?.date || '', size: 0, news: m?.news || [], error: '', job: null });
  S.games = info.games.map(g => entry(g, info.packed[g.id]));
  // games with a server of their own say what's new themselves
  const ask = g => fetch(g.from + '/launcher/game.json', { signal: AbortSignal.timeout(70000) }).then(r => r.ok ? r.json() : null).then(m => { if (m?.id === g.id) S.games[S.games.findIndex(x => x.id === g.id)] = entry(g, { ...m, news: (m.news || []).filter(n => n && Array.isArray(n.notes)).map(n => ({ version: '', title: '', clips: [], ...n })) }); }).catch(() => { });
  Promise.all(info.games.filter(g => g.from && !info.packed[g.id]).map(g => ask(g).then(push))).then(() => { }); S.checked = true;
  return {
    web: true, state: async () => S, on: f => { tell.push(f); }, win() { }, clip: (g, f) => (info.packed[g.id] ? `play/${g.id}/launcher/` : g.from + '/launcher/') + f, app() { location.href = info.app; },
    /** a small free server sleeps when nobody plays, so knock while the disc is still going in */
    warm(g) { if (/^https:/.test(g.play)) fetch(g.play, { mode: 'no-cors' }).catch(() => { }); },
    async do(what, id) { const g = S.games.find(g => g.id === id); if (what === 'fresh') return !!g?.play; if (what === 'play' && g?.play) { await new Promise(r => setTimeout(r, 900)); location.href = g.play; } },
  };
})();
// coming back with the browser's Back button must not land in the middle of the code
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
