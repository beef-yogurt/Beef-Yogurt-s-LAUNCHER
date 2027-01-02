// a game's own link back to the shelf, pressed inside the frame, must not open a second shelf in there
try { if (top !== self && top.document.documentElement.classList.contains('away')) top.location.reload(); } catch { }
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
  // phones and tablets: a game fills the whole screen. Going to another page ends that, so a game of this same site opens in a frame over the shelf. One with its own server must be a page of its own, or it couldn't find your progress: it asks for the whole screen itself once you tap
  const small = matchMedia('(pointer: coarse)').matches && !!document.fullscreenEnabled && document.documentElement.requestFullscreen, near = u => new URL(u, location.href).origin === location.origin; let frame = null;
  const open = g => new Promise(done => { frame = document.createElement('iframe'); frame.id = 'inside'; frame.title = g.name; frame.allow = 'fullscreen; autoplay; gamepad; accelerometer; gyroscope; screen-wake-lock; clipboard-write'; const show = () => { if (frame.className) return; frame.className = 'on'; document.documentElement.classList.add('away'); try { frame.contentWindow.focus(); } catch { } done(); }; frame.onload = show; setTimeout(show, 15000); frame.src = g.play; document.body.append(frame); history.pushState({ inside: g.id }, ''); });
  addEventListener('popstate', () => { if (frame) location.reload(); });
  return {
    wide() { if (small && !document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }); }, inside: () => !!frame,
    web: true, os, state: async () => S, on: f => { tell.push(f); }, win() { }, clip: (g, f) => (info.packed[g.id] ? `play/${g.id}/launcher/` : g.from + '/launcher/') + f, file: (g, os) => g ? info.files?.[g.id] ? info.files[g.id][os] || [] : [] : [[info.app[os], '']], fetch(u) { location.href = u; },
    /** a small free server sleeps when nobody plays, so knock while the disc is still going in */
    warm(g) { if (/^https:/.test(g.play)) warmed[g.id] = fetch(g.play, { mode: 'no-cors' }).catch(() => { }); },
    async do(what, disc) { /* the second disc in a case is called id:2 */ const [id, n] = String(disc).split(':'), g0 = S.games.find(g => g.id === id), ask = (n ? g0?.second?.ask : g0?.ask) || '', g = g0 && ask && g0.play ? { ...g0, play: g0.play + (g0.play.includes('?') ? '&' : '?') + ask } : g0; if (what === 'fresh') return !!g?.play; 
      // while the code falls: a project on this same site is made ready in the background, and a sleeping server gets time to wake up
      if (what === 'load' && g?.play && small && near(g.play)) return void await ahead(g.play); if (what === 'load' && g?.play) { const here = new URL(g.play, location.href).origin === location.origin; if (!here) return void await Promise.race([warmed[id], new Promise(r => setTimeout(r, 8000))]); if (!warmed['+' + id]) { warmed['+' + id] = 1; if (HTMLScriptElement.supports?.('speculationrules')) { const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prerender: [{ urls: [g.play], eagerness: 'immediate' }] }); document.head.append(s); } ahead(new URL(g.play, location.href)); } return void await new Promise(r => setTimeout(r, 5200)); }
      if (what === 'show' && g?.play) { if (small && near(g.play)) return open(g); location.href = g.play; return; }
      if (what === 'play' && g?.play && small && near(g.play)) return open(g); if (what === 'play' && g?.play) { await new Promise(r => setTimeout(r, 900)); location.href = g.play; } },
  };
})();
// coming back with the browser's Back button must not land in the middle of the code
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
