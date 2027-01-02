const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), wait = ms => new Promise(r => setTimeout(r, ms));
let chain = null, S = null, shown = '', sel = 0, mode = 'shelf', turned = false, was = '', going = false; let under = false; /* the disc is in your hand with its shiny side towards you */ const box = $('#box'); let shelf = null, deck = { on: false, open: false, disc: '' }, note = ''; const WEB = !!launcher.web, clip = (g, f) => launcher.clip ? launcher.clip(g, f) : `news/${g.id}/${f}`;
const mb = n => n >= 1e9 ? (n / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(n / 1e6)) + ' MB';
const day = d => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }); };
const pct = g => g.job.phase === 'unpack' ? 100 : Math.min(100, Math.floor(100 * g.job.got / g.job.total));
const btn = (act, text, cls = '') => `<button data-act="${act}" class="${cls}">${text}</button>`, off = text => `<button class="go" disabled>${text}</button>`, G = () => S?.games[sel];
try { shelf = Shelf.start($('#stage'), (what, v) => what === 'select' ? pick(v) : what === 'turn' ? (turned = v, draw()) : what === 'order' ? reorder(v) : what === 'lift' ? tip('Move it where you want it, then let go') : what === 'swap' ? 0 : what === 'pass' ? shuffle() : what === 'face' ? (under = v, draw()) : what === 'pull' ? pull(v) : what === 'drop' ? drop(v) : what === 'leaf' ? (v !== side ? flipDisc(true) : draw()) : what === 'thump' ? chain?.knock(v) : what === 'near' ? document.documentElement.classList.toggle('near', v) : what === 'port' ? Rain.port(v) : touch(v)); } catch (e) { console.warn('No 3D here:', e.message); $('#stage').hidden = true; $('#flat').hidden = false; }

/** what the big button does right now */
function big(g) {
  if (shelf && (WEB ? g.state !== 'soon' : g.running || g.state === 'ready' || g.state === 'update' && S.set.auto)) return ''; if (shelf && g.state === 'soon' && S.checked && S.online) return '';
  if (g.running) return btn('play', 'Playing', 'go'); if (g.opening || going) return off('Loading');
  if (g.state === 'soon') return !S.checked ? off('Checking') : S.online ? off('Coming soon') : btn('check', 'Try again', 'go');
  if (WEB) return btn('play', 'Play', 'go'); if (g.state === 'new') return btn('install', 'Install', 'go'); if (g.state === 'update' && !S.set.auto) return btn('news', 'Update', 'go'); return btn('play', 'Play', 'go');
}
function row(g) {
  if (g.job && g.installed) return g.job.phase === 'unpack' ? '' : btn('cancel', 'Stop'); // an update has no bar: the disc gets cleaned, and the line in the middle says what is going on
  if (g.job) return `<div class="copy"><p><span>${g.job.phase === 'unpack' ? 'Unpacking' : 'Copying new files'}</span><span data-pct></span></p><div class="well"><i></i></div></div>${g.job.phase === 'unpack' ? '' : btn('cancel', 'Stop')}`;
  if (going) return shelf ? '' : big(g); if (mode === 'disc') return big(g) + btn('putback', 'Put it back', 'end'); if (mode === 'open') return big(g) + (!shelf && g.manual.length ? btn('read', 'Read manual') : '') + (shelf || g.state === 'soon' ? '' : btn('take', 'Take out disc')) + (!shelf && g.github ? btn('github', 'GitHub page') : '') + (g.news.length ? btn('news', 'What\'s new') : '') + (g.second ? btn('other', side ? g.sub : g.second.name) : '') + (shelf ? '' : btn('close', 'Close case', 'end')) /* on the 3D shelf a click anywhere beside the case closes it, or Escape */;
  return big(g) + (shelf ? '' : btn('open', 'Open case') + btn('turn', turned ? 'Show front' : 'Flip case')) /* on the 3D shelf you click a case to open it and drag it to turn it */ + (!WEB && g.installed && !g.running && !going ? btn('remove', 'Remove', 'end') : '');
}
/** every button at the bottom stays in one row: when it gets narrow, first the text moves above, then the letters shrink, then the download and GitHub buttons step aside for the case's own */
let fitted = ''; const fitBar = () => { const b = $('#base'), t = $('#say'), key = [innerWidth, innerHeight, was, b.textContent, $('#app').hidden, $('#pad').hidden, $('#self').hidden].join(); if (key === fitted) return; fitted = key; if (matchMedia('(orientation: portrait) and (max-width: 720px)').matches) { b.dataset.fit = 0; return; } /* there the buttons stand in a column at the right (style.css) */ const items = () => [...b.querySelectorAll('button, label, .copy')].filter(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed'); for (let n = 0; n < 7; n++) { b.dataset.fit = n; if (new Set(items().map(e => Math.round(e.getBoundingClientRect().bottom))).size < 2 && (n || t.scrollWidth <= t.clientWidth + 1 || !t.offsetWidth)) break; } };
/** the line at the bottom: a problem first, then whatever is going on */
function status() {
  const bad = S.games.find(g => g.error && !g.job); if (bad) return `${bad.name}: ${bad.error}`;
  const busy = S.games.find(g => g.job); if (busy) return busy.installed ? `Updating ${busy.name}` : `Installing ${busy.name}, ${mb(busy.job.got)} of ${mb(busy.job.total)}`;
  const run = S.games.find(g => g.running); if (run) return `${run.name} is open`; if (!S.checked) return 'Looking for updates'; if (!S.online) return 'You\'re offline. Installed games still work.';
  // the owner's own examples: "Cover Break v2.14", "Trigger Line v0.44  Next update: January 1st", "Two Tap  Coming soon"
  const g = G(); if (!g) return 'No games yet'; const nth = s => s.replace(/\d+$/, n => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th')), up = ahead(g), on = up && nth(day(up.date + 'T12:00')), gap = '\u2003'; if (g.state === 'soon') return g.name + gap + (on ? 'Coming ' + on : 'Coming soon');
  return g.name + (/^\d/.test(g.version || '') ? ' v' + g.version : g.version ? gap + 'Updated ' + nth(g.version) : '') + (on ? gap + 'Next update: ' + on : '');
}
/** the day the next update is planned for, until that day is over: a date that has passed never stays on show */
const ahead = g => g?.upcoming && new Date(g.upcoming.date + 'T23:59:59') > new Date() ? g.upcoming : null;
function draw() {
  if (!S || !S.games.length) return; if (sel >= S.games.length) sel = 0; const g = G(), list = JSON.stringify([...S.all].sort((a, b) => a.id < b.id ? -1 : 1).map(g => [g.id, g.name, g.art, g.logo, g.type, g.color, g.disc, g.back, g.made, g.tattoo, g.github, g.kind, g.line, g.sticker, g.sub, g.second?.name, g.second?.disc, g.second?.tattoo]));
  if (list !== shown) { shown = list; shelf?.games(S.all, S.games.map(g => g.id), G()?.id); } else shelf?.order(S.games.map(g => g.id));
  if (mode === 'shelf') side = 0; const song = facing(g).theme; Sound.theme((!going || going === 'clean') && mode !== 'shelf' && song && !lost.has(K(g)) ? 'art/' + song : '');
  Sound.fan(deck.on, S.games.some(g => g.running)); Sound.air((mode === 'shelf' || !g.theme) && !going && !S.games.some(g => g.running));
  const h = row(g), r = $('#row'); if (h !== was) { was = h; const had = r.contains(document.activeElement); r.innerHTML = h; if (had) r.querySelector('button:not(:disabled)')?.focus(); }
  if (g.job && !g.installed) { r.querySelector('[data-pct]').textContent = pct(g) + '%'; r.querySelector('.well i').style.setProperty('--p', pct(g) + '%'); }
  $('#wipe').hidden = !(mode === 'disc' && under && !going && canClean(g) && !washed.has(K(g))) /* once a disc is clean, the button is gone until the page is loaded again */;
  $('#say').textContent = status(); $('#say').classList.toggle('idle', WEB && !S.games.some(g => g.error || g.job || g.running) && S.checked && S.online); $('#auto').checked = S.set.auto; $('#self-label').hidden = WEB; $('#self').hidden = !S.self; $('#self').textContent = S.self === 'page' ? 'Get the new launcher' : 'Restart to update';
  $('#tip').textContent = going ? '' : note || (mode === 'open' && lost.has(K(g)) ? `This disc is on the floor. ${WEB ? 'Refresh the page' : 'Press F5'} to get it back` : ''); /* nothing else: the owner took out the instructions and "coming soon", the sticker says it */
  const inside = ((g, n) => g?.second ? { name: n ? g.second.name : g.sub || g.name } : g)(whose(deck.disc), halfOf(deck.disc)); deck.busy = !!going || !!whose(deck.disc)?.running; deck.text = going && going !== 'clean' ? 'Loading' : note ? note : deck.open ? inside?.name || 'Open' : inside?.name || 'No disc'; document.querySelectorAll('#tabs button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.tab === tab); });
  $('#stage').setAttribute('aria-label', `${g.name}, ${sel + 1} of ${S.games.length}. Enter to open the case, F to flip it, Shift and an arrow to move it`);
  if (!shelf) { $('#flat').src = 'art/' + (turned && g.back?.pics[0] || g.art); $('#flat').alt = g.name; $('#tip').textContent = turned && g.made ? 'First made ' + g.made : ''; }
  shelf?.set({ sel, turned, deck: { ...deck }, is: Object.fromEntries(S.all.flatMap(g => (g.second ? [0, 1] : [0]).map(n => K(g, n)).map(k => [k, { job: !!g.job, empty: g.state === 'soon' || lost.has(k), clean: washed.has(k) }]))), /* a game that isn't out has an empty case */ side: { id: g.id, at: side }, mode }); fitBar(); spotted();
}
/** cases sliding past each other */
let slid = 0, sleeve = 0; const shuffle = () => { const t = performance.now(); if (t - slid < 80) return; slid = t; sleeve = (sleeve + 1 + (Math.random() * 2 | 0)) % 3; Sound.play('shuffle-' + (sleeve + 1), .28 + Math.random() * .05); };
/* the lettering of the manuals, ready before one is opened */ setTimeout(() => ['Field', 'Arcade', 'Marker', 'Typewriter', 'Club', 'Chess', 'Garage', 'Clock'].forEach(f => document.fonts?.load(`40px ${f}`).catch(() => { })), 3000);
const page = repo => open('https://github.com/' + repo, '_blank', 'noopener');
/** GitHub: the page of the project in front, or the launcher's own */
function hubIt() {
  const g = G(), one = (repo, name, line) => `<button value="${esc(repo)}"><b>${esc(name)}</b><small>${esc(line)}</small></button>`;
  ask('Open on GitHub', (!g || g.github ? '' : `<p>${esc(g.name)} isn't on GitHub yet.</p>`) + `<div class="gets">${g?.github ? one(g.github, g.name, 'Its own GitHub page') : ''}${one(document.body.dataset.repo, 'The launcher', 'Its own GitHub page')}</div>`, '', page, 'dl');
}
/** Direct download: the project in front, or the whole launcher, in the kind of file this device can open */
const KINDS = { '.apk': 'Android app', '.exe': 'Windows installer', '.dmg': 'Mac app', '.AppImage': 'Linux app', '.zip': 'zip file' };
function fetchIt(os = launcher.os) {
  const g = G(), own = g ? launcher.file(g, os) : [], all = launcher.file(null, os), end = u => (u.match(/\.\w+$/) || [''])[0], one = (u, name, chip) => `<button value="${esc(u)}"><b>${esc(name)}</b><small>${esc([KINDS[end(u)] + ' (' + end(u) + ')', chip].filter(Boolean).join(', '))}</small></button>`;
  const none = !g || own.length ? '' : `<p>${g.state === 'soon' ? `${esc(g.name)} isn't out yet.` : `${esc(g.name)} has no ${os} download of its own. It runs in the launcher.`}</p>`;
  ask('Download for ' + os, none + `<div class="gets">${own.map(([u, chip]) => one(u, g.name, chip)).join('')}${all.map(([u]) => one(u, 'The launcher, with everything')).join('')}</div>`, `<label>Another device <select>${['Windows', 'Mac', 'Linux', 'Android'].map(o => `<option${o === os ? ' selected' : ''}>${o}</option>`).join('')}</select></label>`, u => /^https:/.test(u) && launcher.fetch(u), 'dl');
  box.querySelector('select').onchange = e => { const v = e.target.value; box.onclose = null; box.close('no'); fetchIt(v); };
}
const tip = t => { $('#tip').textContent = t; };
/** the shelf in the order this person likes. A new game takes the place the list gives it, next to its neighbour */
function arrange(games) {
  let mine = []; try { mine = JSON.parse(localStorage.getItem('order')) || []; } catch { } const ids = mine.filter(id => games.some(g => g.id === id)); if (!ids.length) return games;
  games.forEach((g, i) => { if (!ids.includes(g.id)) ids.splice(i ? ids.indexOf(games[i - 1].id) + 1 : 0, 0, g.id); }); return ids.map(id => games.find(g => g.id === id));
}
function reorder({ ids, id }) { let k = 0; const mine = new Set(ids); ids = S.all.map(g => mine.has(g.id) ? ids[k++] : g.id); /* a tab shows some of them: those change places, the rest stay */ try { localStorage.setItem('order', JSON.stringify(ids)); } catch { } S = show(arrange(S.all)); turned = false; sel = S.games.findIndex(g => g.id === id); draw(); }
/** games, tools, or everything */
let tab = 'all';
/* a case with two games: which of its discs is in front */ let side = 0; /* a disc's own name: the game's, and the second disc in a case has :2 behind it */ const K = (g, n = side) => n && g?.second ? g.id + ':2' : g?.id, whose = k => S.all.find(g => g.id === String(k).split(':')[0]), halfOf = k => String(k).endsWith(':2') ? 1 : 0; const facing = g => side && g?.second ? { ...g, sub: g.second.name, color: g.second.color || g.color, disc: g.second.disc, theme: g.second.theme, manual: g.second.manual, paper: g.second.paper } : g?.booklet?.color ? { ...g, color: g.booklet.color } : g, flipDisc = byHand => { if (going || mode !== 'open' || !G().second) return; side = side ? 0 : 1; if (!byHand) Sound.play('shuffle-1', .4); setTimeout(() => Sound.play('case-open', .16), byHand ? 160 : 420); draw(); };
function show(all) { const l = all.filter(g => tab === 'all' || g.kind === tab); return { ...S, all, games: l.length ? l : all }; } // a set that isn't on show stands on the shelf at the back
function toTab(t) { if (going || !S || t === tab) return; const id = G()?.id; tab = t; S = show(S.all); mode = 'shelf'; turned = false; sel = Math.max(0, S.games.findIndex(g => g.id === id)); Sound.play('press', .35); draw(); }
function nudge(d) { const ids = S.games.map(g => g.id), id = ids[sel], to = sel + d; if (to < 0 || to >= ids.length) return; ids.splice(sel, 1); ids.splice(to, 0, id); reorder({ ids, id }); }
function pick(i) { if (going || !S || i < 0 || i >= S.games.length) return; if (i !== sel) turned = false; sel = i; draw(); }
const go = m => { if (going) return; if (m === 'open' && mode === 'shelf') Sound.play('case-open', .28); if (m === 'disc') Sound.play('disc-out', .6); if (mode === 'disc') tidy(500); mode = m; if (m !== 'shelf') turned = false; draw(); };
/** a click on something in the scene */
function touch(h) {
  if (h?.act === 'body') return; if (mode === 'open' && !going && (h?.act === 'shelved' || h && 'i' in h && h.i !== sel && h.act !== 'disc')) return go('shelf'); // with a case open, a click anywhere beside it closes it
  if (h?.act === 'shelved') { const g = S.all.find(g => g.id === h.id); if (!going && g) { toTab(g.kind); pick(S.games.indexOf(g)); } return; }
  if (h?.act === 'github' && !going) return page(S.games[h.i].github);
  if (going) return; if (['power', 'eject', 'start'].includes(h?.act)) return press(h.act); if (h?.act === 'disc' && !h.leaf && deck.disc === K(S.games[h.i], h.side || 0) && deck.open) return unload(h.i);
  if (mode === 'disc') { if (h?.act !== 'disc') go('open'); return; } if (!h) return mode === 'open' ? go('shelf') : undefined;
  if (mode === 'shelf') { if (h.i !== sel) return pick(h.i); if (h.act === 'back') { turned = false; return draw(); } return go('open'); }
  if (h.act === 'manual' && G().manual.length) book.open(facing(G())); else if (h.act === 'disc' && h.leaf && (!h.hub /* only the middle: the rest of it turns the page when you drag it, and a click there does nothing, the owner's wish */ || G().state === 'soon' || lost.has(K(G())) || deck.disc === K(G()))) return; /* an empty seat */ else if (h.act === 'disc') go('disc'); else if (h.act === 'back') go('shelf');
}
/** the player: Power, Open and Play. Pulling a disc switches it on and opens it by itself */
const say = (t, ms = 2200) => { note = t; draw(); clearTimeout(say.t); say.t = setTimeout(() => { note = ''; draw(); }, ms); };
const drawer = open => { if (deck.open === open) return; deck.open = open; if (shelf) Sound.play(open ? 'tray-open' : 'tray-close'); };
function press(a) {
  if (going || !S) return; shelf?.press(a); if (a !== 'power' || deck.on) Sound.play('press', .5); /* the start-up sound begins with its own click */ note = ''; clearTimeout(shutting);
  if (a === 'power') { deck.on = !deck.on; if (!deck.on) { drawer(false); keep = false; } }
  if (a === 'eject') { deck.on = true; drawer(!deck.open); keep = deck.open; if (deck.open && deck.disc && !S.games.some(g => g.id === whose(deck.disc)?.id)) toTab('all'); }
  if (a === 'start') { deck.on = true; if (deck.disc) launcher.wide?.(); keep = false; if (!shelf || shelf.laid()) drawer(false); else shutting = setTimeout(() => { drawer(false); draw(); }, 1100); /* pressed while the disc is still on its way: it gets there first */ const g = whose(deck.disc); if (g) return void enter(g); return say('No disc'); }
  draw();
}
/* a drawer that opened by itself shuts by itself. One you opened with the button stays open until you close it */
let shutting = 0, keep = false; const tidy = ms => { if (keep || !deck.open) return; clearTimeout(shutting); shutting = setTimeout(() => { drawer(false); draw(); }, ms); };
/** a disc is being pulled out of its case, your hand or the drawer */
function pull(id) { clearTimeout(shutting); note = ''; const i = S.games.findIndex(g => g.id === whose(id)?.id); if (deck.disc !== id) Sound.play('disc-out', .6); else deck.disc = ''; /* another disc in there stays until this one takes its place */ deck.on = true; drawer(true); if (i >= 0) { /* its case opens, so there is somewhere to put it back */ if (mode === 'shelf' || i !== sel) Sound.play('case-open', .28); sel = i; side = halfOf(id); turned = false; mode = 'disc'; } draw(); }
/** discs lying on the floor. Their cases stay empty until the page is loaded again */
const lost = new Set();
/** a disc lands on the tray. One that was in there and never got played is thrown out; one that was played goes back in its case */
function seat(id) { const old = deck.disc; if (old && old !== id && old !== deck.played) { lost.add(old); shelf?.toss(old); crash(); } deck.disc = id; deck.played = ''; }
/** it lands somewhere out of sight. Now and then it hits something */
const HITS = ['cat', 'dishes']; /* the owner's order: the first disc off the counter gets the cat, the second one breaks something, the rest just land. Loading the page again starts over */ let fallen = 0;
function crash() { Sound.play('disc-drop', .7); const hit = HITS[fallen++]; if (hit) setTimeout(() => Sound.play(hit, .75), 820); }
function drop({ id, home, back, thrown }) { if (back) { mode = 'open'; Sound.play('disc-out', .3); tidy(700); } if (thrown) { lost.add(id); if (K(G()) === id && facing(G()).theme) { Sound.cut(); Sound.play('scratch', .28); } crash(); if (mode === 'disc') mode = 'open'; tidy(900); } if (home) { seat(id); Sound.play('disc-out', .3); if (mode === 'disc') mode = 'open'; shutting = setTimeout(() => { drawer(false); keep = false; draw(); }, 1300); /* first it has to lie still in the drawer */ } draw(); }
/** a click on the disc in the open drawer puts it back in its case */
function unload(i) { clearTimeout(shutting); side = halfOf(deck.disc); deck.disc = ''; Sound.play('disc-out', .5); sel = i; mode = 'open'; draw(); }
/** everything in one go, for the keyboard: case open, disc in, play */
async function play(g) {
  if (going || !S) return; const k = K(g); if (!lost.has(k)) launcher.wide?.(); if (!shelf || g.running) { deck.disc = k; deck.on = true; return enter(g, true); }
  if (lost.has(k)) { mode = 'open'; return say('No disc'); }
  if (deck.disc !== k) { going = true; try { if (mode === 'shelf') { Sound.play('case-open', .28); mode = 'open'; draw(); await wait(500); } deck.on = true; drawer(true); mode = 'disc'; Sound.play('disc-out', .6); draw(); await wait(950); seat(k); mode = 'open'; draw(); await wait(1200); } finally { going = false; } }
  if (deck.open) { drawer(false); draw(); await wait(900); } return enter(g, true);
}
/** a disc gets cleaned the old way: spit on it, wipe it off. The Clean button does it while you look at the shiny side, and so does an update */
/** discs cleaned since the page was loaded: their picture shows on the shiny side and their Clean button is gone. A refresh starts over, like the discs on the floor */
const washed = new Set(), wash = g => washed.add(K(g)); try { localStorage.removeItem('washed'); } catch { }
const canClean = g => !!shelf && g.state !== 'soon' && !lost.has(K(g)) && deck.disc !== K(g);
async function clean(g) {
  if (going || !S || !canClean(g)) return; const from = mode, hand = mode === 'disc'; going = 'clean'; Sound.duck(true); turned = false; /* the player's drawer stays as it is */
  try {
    if (mode === 'shelf') { Sound.play('case-open', .28); mode = 'open'; draw(); await wait(650); } if (!hand) Sound.play('disc-out', .6); mode = 'disc'; draw();
    await Promise.race([new Promise(done => shelf.spit([{ at: .75, f: () => Sound.play('spit', .8) }, { at: 4.1, f: () => Sound.play('wipe', .45) }, { at: 7.5, f: done }], hand)), wait(15000)]); wash(g); if (!hand) { mode = 'open'; Sound.play('disc-out', .3); draw(); await wait(700); }
  } finally { going = false; mode = from; Sound.duck(false); draw(); }
}
/** an update that starts while nobody is doing anything else is shown on the disc */
let busyAt = 0; const updating = new Set(); for (const e of ['pointerdown', 'keydown', 'wheel']) addEventListener(e, () => { busyAt = performance.now(); }, true);
function washes() { for (const g of S.games) { if (!g.job || !g.installed) { updating.delete(g.id); continue; } if (updating.has(g.id)) continue; updating.add(g.id); if (going || mode !== 'shelf' || box.open || book.on() || document.hidden || performance.now() - busyAt < 2500 && G() !== g) continue; pick(S.games.indexOf(g)); clean(g); } }
/** Play is pressed: the camera flies into the player, and the project loads behind the falling code until it's ready */
async function enter(g, sure) {
  const k = whose(deck.disc) === g ? deck.disc : K(g); if (going) return; if (g.running) return launcher.do('play', k); if (g.job) return say('Still copying'); if (!WEB && g.state === 'new') { launcher.do('install', g.id); return say('Installing'); } if (!sure && !WEB && g.state === 'update' && !S.set.auto) return news(g);
  going = true; deck.played = k; if (WEB) launcher.warm(g); draw();
  try {
    if (!await launcher.do('fresh', k)) return; const id = k; if (!shelf) return void await launcher.do('play', id);
    const ready = launcher.do('load', id); /* the game loads while the disc settles and the drawer shuts. Flying in any sooner, the tray would lie on top of the code */ const until = async (ok, ms) => { for (const t = performance.now(); !ok() && performance.now() - t < ms;) await wait(30); };
    await until(shelf.laid, 2000); clearTimeout(shutting); drawer(false); draw(); await until(shelf.shut, 2500); const t0 = performance.now(); let deep; const inside = new Promise(r => deep = r); setTimeout(deep, 6000);
    document.documentElement.classList.add('dive'); /* the chain, the logo and the tabs lie on top of the room: they slide up under the top border before the camera flies in */ shelf.enter([{ at: .1, f: () => Sound.play('load', .8) }, { at: .4, f: () => Rain.start(g.name, 'Loading') }, { at: 3.6, f: deep }]); await inside; await Promise.race([ready, wait(9000)]); if (window.__trip) window.__trip.push(performance.now() - t0); await launcher.do('show', id); await wait(500);
  } finally { if (launcher.inside?.()) { /* the game lies over the shelf now, and the shelf rests until you come back */ Sound.hush(); Rain.stop(); return; } if (WEB) await wait(4000); Sound.hush(); going = false; mode = 'shelf'; Rain.stop(); shelf?.reset(); document.documentElement.classList.remove('dive'); draw(); }
}
function ask(title, body, buttons, then, cls = '') { box.className = cls; box.querySelector('h2').textContent = title; box.querySelector('.body').innerHTML = body; box.querySelector('.row').innerHTML = buttons; box.returnValue = 'no'; box.onclose = () => { if (box.returnValue !== 'no') then?.(box.returnValue); }; box.showModal(); box.querySelector('.body').scrollTop = 0; (box.querySelector('.row button') || box.querySelector('.body button'))?.focus(); }

/** what changed, with pictures, and the choice to update when there is something newer */
const onDay = d => /^\d{4}-\d\d-\d\d$/.test(d || '') ? new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
function news(g) {
  const fresh = g.state === 'update', when = n => onDay(g.dates?.[n.version] || n.date), dated = n => /^[A-Z]/.test(n.version), /* a project without version numbers names its versions by day */
    part = (n, i) => `<section>${i ? '<hr>' : ''}<h3>${n.version && !dated(n) ? `Version ${esc(n.version)}${n.title ? ': ' : ''}` : n.title ? '' : 'New'}${esc(n.title)}</h3>${when(n) ? `<p class="when">Published ${when(n)}</p>` : ''}${n.clips.length ? `<div class="clips">${n.clips.map(c => `<figure><img src="${clip(g, c[0])}" alt="${esc(c[1])}" loading="lazy"><figcaption>${esc(c[1])}</figcaption></figure>`).join('')}</div>` : ''}<ul>${n.notes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`;
  const up = ahead(g), plan = `<p class="plan"><b>Next update:</b> ${up ? onDay(up.date) + (up.text ? '. ' + esc(up.text) : '') : 'no date yet'}</p>`;
  const body = (fresh ? '' : plan) + (g.news.map(part).join('') || '<p>This update has no notes.</p>'), old = `<button value="no">${fresh ? 'Later' : 'OK'}</button>`;
  ask(fresh ? `${g.name}${g.next ? ' ' + g.next : ''} is out` : `What's new in ${g.name}`, body, fresh ? `<button value="yes">Update now, ${mb(g.size)}</button>${g.running ? '' : '<button value="play">Play without updating</button>'}${old}` : old, v => v === 'yes' ? (go('shelf'), launcher.do('install', g.id)) : play(g), 'wide');
}
/** an update is shown once by itself. After that it waits behind the Update button */
function announce() {
  if (WEB || !S || S.set.auto || box.open || give?.open || book.on() || going || mode !== 'shelf' || document.hidden) return; const g = S.games.find(g => { if (g.state !== 'update' || g.running) return false; try { return localStorage.getItem('told-' + g.id) !== g.build; } catch { return false; } }); if (!g) return;
  try { localStorage.setItem('told-' + g.id, g.build); } catch { } pick(S.games.indexOf(g)); news(g);
}
const book = (() => {
  const el = $('#book'), P = $('#pages'); let at = 0, n = 0, one = 0, back = null, gone = 0, early = '', recorded = false; /* a line under every picture of a project that's still being made */ let born = 0, id = '', take = 0, pages = []; const slim = () => innerWidth < 720 && innerHeight > innerWidth; const src = a => `art/${a}`;
  /** a page with a lot on it gets a lower picture first, then smaller letters, so nothing runs off the bottom */
  const squeeze = () => { for (const p of P.querySelectorAll('.page:not(.front, .full)')) { let pic = 1, fs = 1; p.style.setProperty('--pic', 1); p.style.setProperty('--fs', 1); const tall = () => { const b = p.querySelector('.in'); if (b?.classList.contains('look-side')) { const l = b.lastElementChild; return l.offsetTop + l.offsetHeight > b.clientHeight + 1; } return b ? b.scrollHeight > b.clientHeight + 1 : p.scrollHeight > p.clientHeight + 1; }; while (tall() && fs > .7) { if (pic > .62 && p.querySelector('.pic')) p.style.setProperty('--pic', pic -= .06); else p.style.setProperty('--fs', fs -= .02); } } };
  const photo = (p, f) => `<img class="pic" src="${src(f)}" alt=""${p.at ? ` style="object-position:${p.at}"` : ''}>`, ico = (p, i) => p.icons?.[i] ? `<img class="ico" src="${src(p.icons[i])}" alt="">` : '';
  /** a page: its photo can be printed in eight ways (`look`), and each line can have an icon beside it */
  const inner = (p, no) => { if (p.full) return `<img src="${src(p.full)}" alt="">`; const draw = p.pic.startsWith('draw-'), note = early ? `<small class="early">${esc(early)}</small>` : '', look = !p.pic || draw ? '' : p.look || 'top', pic = !p.pic ? '' : draw ? `<img class="pic draw" src="${src(p.pic)}" alt="">` : look === 'snap' || look === 'two' ? `<div class="snaps"><span>${photo(p, p.pic)}${note}</span>${look === 'two' && p.pic2 ? `<span>${photo({}, p.pic2)}</span>` : ''}</div>` : look === 'foot' ? note + photo(p, p.pic) : photo(p, p.pic) + (look === 'side' || look === 'round' ? '' : note), late = ['foot', 'snap', 'two'].includes(look);
    const body = (p.keys.length ? `<dl class="keys">${p.keys.map(k => `<dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd>`).join('')}</dl>` : '') + (p.list.length ? `<dl>${p.list.map((k, i) => `<div${ico(p, i) ? ' class="ir"' : ''}>${ico(p, i)}<dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join('')}</dl>` : '') + (p.maps.length ? `<div class="maps${p.maps.length > 6 ? ' pair' : ''}" style="--mh:${p.maps.length > 6 ? .135 : (.772 - .012 * p.maps.length) / p.maps.length}">${p.maps.map(m => `<figure><img src="${src(m[1])}" alt=""><figcaption>${esc(m[0])}</figcaption></figure>`).join('')}</div>` : '') + p.text.map((t, i) => { const q = p.list.length ? '' : ico(p, i); return q ? `<div class="ir">${q}<p>${esc(t)}</p></div>` : `<p>${esc(t)}</p>`; }).join('');
    const head = `<h3>${esc(p.title)}</h3>`; return `<div class="in${look ? ' look-' + look : ''}">${look === 'bleed' || look === 'side' ? pic + head : head + (late ? '' : pic)}${body}${late ? pic : ''}</div>${draw && p.pic2 ? `<div class="snaps low"><span>${photo({}, p.pic2)}</span></div>` : ''}<span class="no">${no}</span>`; };
  function show() { [...P.children].forEach((l, i) => { const over = i < at; l.classList.toggle('over', over); l.style.zIndex = over ? i : n - i; l.inert = i !== at && i !== at - 1; }); const lone = slim() && at && at < n; P.classList.toggle('closed', at === 0 || (lone && !one)); P.classList.toggle('ended', at === n || (lone && !!one)); el.querySelector('[data-act=back]').disabled = at === 0; el.querySelector('[data-act=fwd]').disabled = at === n; $('#leaf').textContent = at === 0 ? 'Cover' : at === n ? 'Back cover' : slim() ? `Page ${at * 2 - (one ? 1 : 0)}` : `Pages ${at * 2 - 1} and ${at * 2}`; }
  /** the pages in view, read out by the project's own voice */
  let mute = false; try { mute = localStorage.getItem('narrator') === 'off'; } catch { }
  const hush = () => { const b = $('#hush'); b.hidden = !Sound.on; b.setAttribute('aria-pressed', mute); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>${mute ? '<path d="M15.5 9.5l5 5m0-5l-5 5"/>' : '<path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.6a7.6 7.6 0 0 1 0 10.8"/>'}</svg>${mute ? 'Narrator is off' : 'Mute narrator'}`; };
  $('#hush').addEventListener('click', () => { mute = !mute; try { localStorage.setItem('narrator', mute ? 'off' : 'on'); } catch { } hush(); if (mute) Voice.stop(); else aloud(); });
  const aloud = () => { if (mute) return Voice.stop(); const l = !at || at === n ? [] : slim() ? [at * 2 - (one ? 1 : 0)] : [at * 2 - 1, at * 2]; Voice.read(id, l.map(k => pages[k - 1]).filter(p => p && p.title), take, recorded); };
  const turn = d => { const a = at, b = one; flip(d); if (a !== at || b !== one) aloud(); };
  const flip = d => { if (slim()) { if (d > 0 && one) { one = 0; return show(); } if (d < 0 && !one && at && at < n) { one = 1; return show(); } one = d > 0 && at + 1 < n ? 1 : 0; } const to = Math.max(0, Math.min(n, at + d)); if (to === at) return; const l = P.children[d > 0 ? at : at - 1]; at = to; show(); l.style.zIndex = n + 5; setTimeout(show, 620); };
  // a click on a page turns it, a click anywhere beside the manual closes it. A phone shows one page at a time, so there the side you tap decides
  el.addEventListener('click', e => {
    if (e.target.closest('.row, .qr, #hush') || performance.now() - born < 400) return; const p = e.target.closest('.page'); if (!p) return api.shut(); el.classList.add('knows');
    if (!slim() || p.classList.contains('front')) return turn(p.classList.contains('r') ? 1 : -1); const r = p.getBoundingClientRect(); turn(e.clientX > r.left + r.width * .4 ? 1 : -1);
  });
  let sx = null; el.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); el.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 45) { e.preventDefault(); el.classList.add('knows'); turn(d < 0 ? 1 : -1); } });
  const api = {
    open(g) {
      born = performance.now(); id = g.id; take = g.take; recorded = !!g.voice; early = g.early || ''; pages = g.manual; el.classList.remove('knows');
      const list = [...g.manual]; if (list.length % 2) list.push({ title: '', full: g.art, pic: '', text: [], keys: [], list: [], maps: [] }); /* a book has an even number of pages: a picture, printed on the page like the others, is on the last one, never an empty page */ const face = shelf?.cover?.(g.id, side), f = [face ? `<div class="page r front"><img class="same" src="${face}" alt="${esc(g.name)}${g.sub ? ', ' + esc(g.sub) : ''}: manual"></div>` : `<div class="page r front">${g.art ? `<img src="${src(g.art)}" alt="">` : ''}<b class="${g.type}">${g.logo ? `<img src="${src(g.logo)}" alt="${esc(g.name)}">` : esc(g.name)}</b><i>Manual</i></div>`, ...list.map((p, i) => `<div class="page ${i % 2 ? 'r' : 'l'}${p.full ? ' full' : ''}">${inner(p, i + 1)}</div>`), `<div class="page l front">${g.disc ? `<img src="${src(g.disc)}" alt="">` : ''}${g.github ? `<button class="qr" data-act="github" aria-label="${esc(g.name)} on GitHub"><img src="${Shelf.code(g.github)}" alt="">Link to GitHub repository</button>` : ''}<i><img src="logo-wide.svg" alt="${esc(document.body.dataset.owner)}"></i></div>`];
      el.style.setProperty('--c', g.color); el.dataset.paper = g.paper || ''; n = f.length / 2; clearTimeout(gone); hush(); P.innerHTML = Array.from({ length: n }, (_, i) => `<div class="leaf">${f[i * 2]}${f[i * 2 + 1]}</div>`).join(''); at = one = 0; back = document.activeElement; el.classList.remove('gone'); el.classList.toggle('wait', !!shelf); /* before it shows, or the dark backdrop flashes */ el.hidden = false; squeeze(); document.fonts?.ready.then(squeeze); show(); el.focus({ preventScroll: true }); const lift = shelf; if (!lift) { el.classList.remove('wait'); setTimeout(() => { if (!el.hidden && at === 0) turn(1); }, 350); return; }
      // the manual in the case comes out and up to where the pages are, then they take over
      const a = P.getBoundingClientRect(), b = $('#stage').getBoundingClientRect(), page = P.children[0].getBoundingClientRect(); shelf.set({ reading: { h: page.height, x: (innerWidth / 2) - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2) } }); gone = setTimeout(() => { el.classList.remove('wait'); gone = setTimeout(() => { if (!el.hidden && at === 0) turn(1); }, 260); }, 850);
    }, turn, shut() { clearTimeout(gone); Voice.stop(); const end = () => { el.hidden = true; el.classList.remove('wait', 'gone'); P.innerHTML = ''; back?.focus?.(); }; if (!shelf) return end(); const w = el.classList.contains('wait'); at = one = 0; show(); gone = setTimeout(() => { shelf.set({ reading: null }); if (w) return end(); el.classList.add('gone'); gone = setTimeout(end, 240); }, w ? 0 : 520); }, on: () => !el.hidden, fit() { if (!el.hidden) { squeeze(); show(); } },
  };
  return api;
})();

/** a click on the logo: ways to give the owner something. Only there when brand.json has a "donate" list */
const give = $('#give'); if (give) {
  // on a phone the owner's links live in here too, above the ways to give: the same buttons, just moved (his wish)
  const links = $('#links'), head = links.parentNode, phone = matchMedia('(pointer: coarse) and (max-width: 720px), (pointer: coarse) and (orientation: landscape) and (max-height: 500px)'), settle = () => phone.matches ? give.querySelector('.body').prepend(links) : head.append(links); settle(); phone.addEventListener('change', settle);
  $('#brand').addEventListener('click', () => { if (!going) { give.showModal(); alive(); } });
  /** the code holds the address, so it never runs out. But a wallet can be switched off: ask it every time, and show the code only while it can take money. No answer means no news, so then it stays */
  const ln = give.querySelector('.ln'), alive = async () => { if (!ln) return; const [name, host] = ln.dataset.to.split('@'); try { const r = await fetch(`https://${host}/.well-known/lnurlp/${name}`, { signal: AbortSignal.timeout(6000), cache: 'no-store' }), j = await r.json(), ok = r.ok && j.status !== 'ERROR' && j.maxSendable >= Math.max(1, j.minSendable); ln.classList.toggle('off', !ok); } catch { ln.classList.remove('off'); } };
  give.addEventListener('click', async e => {
    if (e.target === give || e.target.closest('[value=no]')) return give.close(); const b = e.target.closest('[data-copy]'); if (!b) return; let ok = false;
    try { await navigator.clipboard.writeText(b.dataset.copy); ok = true; } catch { const r = document.createRange(); r.selectNodeContents(give.querySelector('code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy'); }
    b.textContent = ok ? 'Copied' : 'Select it above'; setTimeout(() => { b.textContent = 'Copy address'; }, 2000);
  });
}
document.addEventListener('click', e => {
  if (e.target.closest('#give, #brand')) return; const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tab) return toTab(b.dataset.tab); if (b.dataset.win) return launcher.win(b.dataset.win); if (b.closest('dialog')) return box.close(b.value || 'no'); if (b.id === 'self') return launcher.do('restart'); if (b.id === 'app') return fetchIt(); if (b.id === 'hub') return hubIt();
  const g = G(), a = b.dataset.act; if (!g || !a) return; if (a === 'fwd') return book.turn(1); if (a === 'back') return book.turn(-1); if (a === 'shut') return book.shut();
  if (a === 'open') return go('open'); if (a === 'close') return go('shelf'); if (a === 'take') return go('disc'); if (a === 'putback') return go('open'); if (a === 'read') return book.open(facing(g)); if (a === 'other') return flipDisc(); if (a === 'turn') { turned = !turned; return draw(); }
  if (a === 'news') return news(g); if (a === 'github') return page(g.github);
  if (a === 'remove') return ask(`Remove ${g.name}`, '<p>This deletes the game from this PC.</p><p>Your progress stays, and you can install it again any time.</p>', '<button value="no">Keep it</button><button value="yes">Remove</button>', () => launcher.do('remove', g.id));
  if (['power', 'eject', 'start'].includes(a)) return press(a); if (a === 'clean') return void clean(g); if (a === 'play') return play(g); if (a === 'install') { mode = 'shelf'; turned = false; } launcher.do(a, g.id);
});
document.addEventListener('keydown', e => {
  if (box.open || give?.open || going) return; const k = e.key; if (book.on()) { if (k === 'ArrowRight') book.turn(1); else if (k === 'ArrowLeft') book.turn(-1); else if (k === 'Escape') book.shut(); else return; return e.preventDefault(); }
  if (mode === 'shelf' && e.shiftKey && (k === 'ArrowRight' || k === 'ArrowLeft')) { nudge(k === 'ArrowRight' ? 1 : -1); return e.preventDefault(); }
  if (k.toLowerCase() === 'p' && !e.ctrlKey && !e.metaKey && G() && G().state !== 'soon') return void play(G());
  if (mode === 'open' && k.toLowerCase() === 'm' && G().manual.length) return book.open(facing(G())); // for the keyboard: Enter goes step by step, M reads the manual, P does it all
  if (mode === 'disc' && (k === 'ArrowRight' || k === 'ArrowLeft')) { shelf?.flip(k === 'ArrowRight' ? 1 : -1); return e.preventDefault(); }
  if (mode === 'shelf' && k.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) { turned = !turned; return draw(); }
  if (k === 'Escape') { if (mode === 'disc') go('open'); else if (mode === 'open') go('shelf'); return; } if (mode === 'shelf' && (k === 'ArrowRight' || k === 'ArrowLeft')) { pick(sel + (k === 'ArrowRight' ? 1 : -1)); return e.preventDefault(); } if (k === 'Enter' && document.activeElement === $('#stage')) mode === 'shelf' ? go('open') : mode === 'open' && G().state !== 'soon' && !lost.has(K(G())) && deck.disc !== K(G()) ? go('disc') : mode === 'disc' ? (k0 => (pull(k0), setTimeout(() => drop({ id: k0, home: true }), 900)))(K(G())) : go('shelf');
});
if (shelf?.tilt) Tilt((x, y) => { if (!box.open && !give?.open && !going) shelf.tilt(x, y); });
if (WEB && launcher.os) { $('#app').hidden = false; $('#app').textContent = 'Direct download'; $('#app').title = `${document.body.dataset.title} for ${launcher.os}`; }
$('#snd').checked = Sound.on; $('#snd').addEventListener('change', e => { Sound.set(e.target.checked); if (!Sound.on) Voice.stop(); draw(); });
$('#auto').addEventListener('change', e => launcher.do('auto', e.target.checked));
/** the light, on a pull chain. Night mode is remembered, like the sound switch */
function light(night) { document.documentElement.classList.toggle('night', night); $('#cord').setAttribute('aria-pressed', night); shelf?.set({ night }); }
{ let dark = false; try { dark = localStorage.getItem('night') === 'on'; } catch { } light(dark);
chain = Cord(way => { Sound.play('cord-' + way, way === 'down' ? .6 : .35); if (way === 'down') { dark = !document.documentElement.classList.contains('night'); try { localStorage.setItem('night', dark ? 'on' : 'off'); } catch { } light(dark); } }); }
/** the wall behind the shelf: Beef Yogurt's stripes, running into his purple damask wallpaper */
const damask = new Image(); damask.onload = () => sky(); damask.src = 'damask.png';
function sky() {
  const c = $('#sky'), r = Math.min(devicePixelRatio || 1, 2), W = c.clientWidth, H = c.clientHeight; if (!W || !H) return; c.width = W * r; c.height = H * r; const g = c.getContext('2d'); g.scale(r, r); const u = Math.max(.72, Math.min(1.15, H / 560)), q = g.createLinearGradient(0, 0, 0, 125 * u);
  for (const [y, k] of [[0, '#05fe95'], [6, '#1cfd94'], [15, '#8fffa9'], [21, '#e4ffae'], [25, '#fbf59d'], [30, '#fdc56b'], [36, '#fa853a'], [43, '#ff5f50'], [58, '#fc595e'], [62, '#ff9aa6'], [64.5, '#ae53c9'], [68, '#5f0cc4'], [74, '#8a10d8'], [86, '#ee22ea'], [92, '#e01eea'], [106, '#ac10e6'], [125, '#7a00ff']]) q.addColorStop(y / 125, k); g.fillStyle = q; g.fillRect(0, 0, W, H);
  if (damask.naturalWidth) { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const p = o.getContext('2d'), k = .58 * u * r, t = p.createPattern(damask, 'repeat'); t?.setTransform(new DOMMatrix().translate(c.width / 2 - 154 * k, 60 * u * r).scale(k)); p.fillStyle = t || '#0000'; p.fillRect(0, 0, o.width, o.height); p.globalCompositeOperation = 'destination-in'; const f = p.createLinearGradient(0, 84 * u * r, 0, 150 * u * r); f.addColorStop(0, '#0000'); f.addColorStop(1, '#000'); p.fillStyle = f; p.fillRect(0, 0, o.width, o.height); g.drawImage(o, 0, 0, W, H); }
}
new ResizeObserver(sky).observe($('#sky')); addEventListener('resize', () => { book.fit(); fitBar(); }); document.fonts?.ready.then(() => { fitted = ''; fitBar(); });
/* it opens on the case and the tab you left it on */ let first = true, spot = ''; try { spot = localStorage.getItem('spot') || ''; } catch { } const spotted = () => { if (first || !S?.games.length) return; const v = [G().id, tab].join(); if (v === spot) return; spot = v; try { localStorage.setItem('spot', v); } catch { } };
const take = s0 => { const [id0, tab0] = spot.split(','); if (first && s0.games.length && s0.games.some(g => g.kind === tab0)) tab = tab0; const at0 = first ? id0 : G()?.id, s = (S = s0, show(arrange(s0.games))); S = s; if (at0) sel = Math.max(0, s.games.findIndex(g => g.id === at0)); first = first && !s.games.length; draw(); if (!WEB) washes(); setTimeout(announce, 1200); };
launcher.on(take); launcher.state().then(take);
