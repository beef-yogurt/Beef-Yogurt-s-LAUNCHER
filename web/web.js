// Stands in for the app when the shelf is opened in a browser: same screen, but games open right here instead of being installed.
window.launcher = (() => {
  // which download fits this device. An iPhone has none, and the Android app is this same page
  // A phone or tablet set to "desktop site" says it is Linux (Android) or a Mac (iPad), so what it is touched with decides
  const ua = navigator.userAgent, touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches && !matchMedia('(any-hover: hover)').matches, droid = navigator.userAgentData?.platform === 'Android' || /X11; Linux/.test(ua) && (touch || /^Linux (arm|aarch)/.test(navigator.platform) && navigator.maxTouchPoints > 0);
  const os = /VibeProjects|iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? '' : /Android/.test(ua) || droid ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : /Linux/.test(ua) && !/CrOS/.test(ua) ? 'Linux' : '';
  const info = window.SHELF, S = { games: [], online: true, checked: false, set: { auto: false }, self: '', version: '' }, tell = []; const push = () => tell.forEach(f => f(S));
  const entry = (g, m) => ({ ...g, state: g.play ? 'ready' : 'soon', installed: !!g.play, running: false, version: m?.version || '', next: m?.version || '', build: m?.build || '', date: m?.date || '', size: 0, news: m?.news || [], error: '', job: null });
  const warmed = {}, ahead = u => fetch(u).then(r => r.text()).then(t => Promise.all([...t.matchAll(/(?:src|href)="([^"#]+\.(?:m?js|css|wasm|json))(?:\?[^"]*)?"/g)].map(m => fetch(new URL(m[1], u)).then(r => r.blob()).catch(() => { })))).catch(() => { });
  S.games = info.games.map(g => entry(g, info.packed[g.id]));
  // games with a server of their own say what's new themselves
  const ask = g => fetch(g.from + '/launcher/game.json', { signal: AbortSignal.timeout(70000) }).then(r => r.ok ? r.json() : null).then(m => { if (m?.id === g.id) S.games[S.games.findIndex(x => x.id === g.id)] = entry(g, { ...m, news: (m.news || []).filter(n => n && Array.isArray(n.notes)).map(n => ({ version: '', title: '', clips: [], ...n })) }); }).catch(() => { });
  Promise.all(info.games.filter(g => g.from && !info.packed[g.id]).map(g => ask(g).then(push))).then(() => { }); S.checked = true;
  return {
    web: true, os, state: async () => S, on: f => { tell.push(f); }, win() { }, clip: (g, f) => (info.packed[g.id] ? `play/${g.id}/launcher/` : g.from + '/launcher/') + f, file: (g, os) => g ? info.files?.[g.id] ? info.files[g.id][os] || [] : [] : [[info.app[os], '']], fetch(u) { location.href = u; },
    /** a small free server sleeps when nobody plays, so knock while the disc is still going in */
    warm(g) { if (/^https:/.test(g.play)) warmed[g.id] = fetch(g.play, { mode: 'no-cors' }).catch(() => { }); },
    async do(what, id) { const g = S.games.find(g => g.id === id); if (what === 'fresh') return !!g?.play; 
      // while the code falls: a project on this same site is made ready in the background, and a sleeping server gets time to wake up
      if (what === 'load' && g?.play) { const here = new URL(g.play, location.href).origin === location.origin; if (!here) return void await Promise.race([warmed[id], new Promise(r => setTimeout(r, 8000))]); if (!warmed['+' + id]) { warmed['+' + id] = 1; if (HTMLScriptElement.supports?.('speculationrules')) { const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prerender: [{ urls: [g.play], eagerness: 'immediate' }] }); document.head.append(s); } ahead(new URL(g.play, location.href)); } return void await new Promise(r => setTimeout(r, 5200)); }
      if (what === 'show' && g?.play) { location.href = g.play; return; }
      if (what === 'play' && g?.play) { await new Promise(r => setTimeout(r, 900)); location.href = g.play; } },
  };
})();
// coming back with the browser's Back button must not land in the middle of the code
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
