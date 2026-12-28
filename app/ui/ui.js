const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), wait = ms => new Promise(r => setTimeout(r, ms));
let S = null, shown = '', sel = 0, mode = 'shelf', turned = false, was = '', going = false; const box = $('#box'); let shelf = null; const WEB = !!launcher.web, clip = (g, f) => launcher.clip ? launcher.clip(g, f) : `news/${g.id}/${f}`;
const mb = n => n >= 1e9 ? (n / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(n / 1e6)) + ' MB';
const day = d => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }); };
const pct = g => g.job.phase === 'unpack' ? 100 : Math.min(100, Math.floor(100 * g.job.got / g.job.total));
const btn = (act, text, cls = '') => `<button data-act="${act}" class="${cls}">${text}</button>`, off = text => `<button class="go" disabled>${text}</button>`, G = () => S?.games[sel];
try { shelf = Shelf.start($('#stage'), (what, v) => what === 'select' ? pick(v) : what === 'turn' ? (turned = v, draw()) : touch(v)); } catch (e) { console.warn('No 3D here:', e.message); $('#stage').hidden = true; $('#flat').hidden = false; }

/** what the big button does right now */
function big(g) {
  if (g.running) return btn('play', 'Playing', 'go'); if (g.opening || going) return off('Loading');
  if (g.state === 'soon') return !S.checked ? off('Checking') : S.online ? off('Coming soon') : btn('check', 'Try again', 'go');
  if (WEB) return btn('play', 'Play', 'go'); if (g.state === 'new') return btn('install', 'Install', 'go'); if (g.state === 'update' && !S.set.auto) return btn('news', 'Update', 'go'); return btn('play', 'Play', 'go');
}
function row(g) {
  if (g.job) return `<div class="copy"><p><span>${g.job.phase === 'unpack' ? 'Unpacking' : 'Copying new files'}</span><span data-pct></span></p><div class="well"><i></i></div></div>${g.job.phase === 'unpack' ? '' : btn('cancel', 'Stop')}`;
  if (going) return big(g); if (mode === 'disc') return big(g) + btn('putback', 'Put it back', 'end'); if (mode === 'open') return big(g) + (g.manual.length ? btn('read', 'Read manual') : '') + (g.state === 'soon' ? '' : btn('take', 'Take out disc')) + btn('close', 'Close case', 'end');
  if (going) return big(g);
  return big(g) + btn('open', 'Open case') + btn('turn', turned ? 'Show front' : 'Flip case') + (g.news.length && !(g.state === 'update' && !S.set.auto) ? btn('news', 'What\'s new') : '') + (WEB && launcher.os ? btn('app', `Get the ${launcher.os} app`, 'end') : '') + (!WEB && g.installed && !g.running && !going ? btn('remove', 'Remove', 'end') : '');
}
/** the line at the bottom: a problem first, then whatever is going on */
function status() {
  const bad = S.games.find(g => g.error && !g.job); if (bad) return `${bad.name}: ${bad.error}`;
  const busy = S.games.find(g => g.job); if (busy) return `${busy.installed ? 'Updating' : 'Installing'} ${busy.name}, ${mb(busy.job.got)} of ${mb(busy.job.total)}`;
  const run = S.games.find(g => g.running); if (run) return `${run.name} is open`; if (!S.checked) return 'Looking for updates'; if (!S.online) return 'You\'re offline. Installed games still work.';
  const g = G(); return WEB && g ? g.state === 'soon' ? `${g.name} is coming soon` : `${g.name}${g.version ? ' ' + g.version : ''} plays right here in your browser` : !g ? 'No games yet' : g.state === 'new' ? `${g.name} is ready to install, ${mb(g.size)}` : g.state === 'soon' ? `${g.name} is coming soon` : g.state === 'update' ? `${g.name} has an update` : `${g.name}${g.version ? ' ' + g.version : ''} is up to date`;
}
function draw() {
  if (!S || !S.games.length) return; if (sel >= S.games.length) sel = 0; const g = G(), list = JSON.stringify(S.games.map(g => [g.id, g.name, g.art, g.logo, g.type, g.color, g.disc, g.back, g.made]));
  if (list !== shown) { shown = list; shelf?.games(S.games); }
  const h = row(g), r = $('#row'); if (h !== was) { was = h; const had = r.contains(document.activeElement); r.innerHTML = h; if (had) r.querySelector('button:not(:disabled)')?.focus(); }
  if (g.job) { r.querySelector('[data-pct]').textContent = pct(g) + '%'; r.querySelector('.well i').style.setProperty('--p', pct(g) + '%'); }
  $('#say').textContent = status(); $('#auto').checked = S.set.auto; $('footer label').hidden = WEB; $('#self').hidden = !S.self; $('#self').textContent = S.self === 'page' ? 'Get the new launcher' : 'Restart to update'; const flat = mode === 'shelf' && !going; $('#prev').disabled = !flat || sel === 0; $('#next').disabled = !flat || sel === S.games.length - 1;
  $('#tip').textContent = going ? '' : mode === 'disc' ? 'Drag the disc to turn it' : mode === 'open' ? g.state === 'soon' ? S.checked && S.online ? 'No disc yet. This one is coming soon' : 'No disc here' : g.manual.length ? 'Click the manual to read it, or the disc to pick it up' : 'Click the disc to pick it up' : ''; $('#stage').setAttribute('aria-label', `${g.name}, ${sel + 1} of ${S.games.length}. Left and right arrows to browse, Enter to open the case`);
  if (!shelf) { $('#flat').src = 'art/' + (turned && g.back?.pics[0] || g.art); $('#flat').alt = g.name; $('#tip').textContent = turned && g.made ? 'First made ' + g.made : ''; }
  shelf?.set({ sel, turned, job: S.games.findIndex(g => g.job), empty: S.games.map(g => g.state === 'soon'), /* a game that isn't out has an empty case */ ...(going ? {} : { mode }) });
}
function pick(i) { if (going || !S || i < 0 || i >= S.games.length) return; if (i !== sel) turned = false; sel = i; try { localStorage.setItem('at', G().id); } catch { } draw(); }
const go = m => { if (going) return; mode = m; if (m !== 'shelf') turned = false; draw(); };
/** a click on something in the scene */
function touch(h) {
  if (going) return; if (mode === 'disc') { if (h?.act !== 'disc') go('open'); return; } if (!h) return mode === 'open' ? go('shelf') : undefined;
  if (mode === 'shelf') { if (h.i !== sel) return pick(h.i); if (h.act === 'back') { turned = false; return draw(); } return go('open'); }
  if (h.act === 'manual' && G().manual.length) book.open(G()); else if (h.act === 'disc') go('disc'); else if (h.act === 'back') go('shelf');
}
/** the disc goes in the drive, and the code pulls you into the game */
async function play(g) {
  if (going) return; if (WEB) launcher.warm?.(g); if (g.running) return launcher.do('play', g.id); going = true; draw();
  try {
    if (g.job || !await launcher.do('fresh', g.id)) return; const id = g.id, calm = !shelf || shelf.still(); if (calm) return void await launcher.do('play', id);
    if (mode === 'shelf') { shelf.set({ mode: 'open' }); await wait(420); } if (mode !== 'disc') { shelf.set({ mode: 'disc' }); await wait(620); }
    let done; const end = new Promise(r => done = r); shelf.insert([{ at: 2.15, f: () => done(launcher.do('play', id)) }, { at: 1.85, f: () => Rain.start(g.name) }]); setTimeout(() => done(launcher.do('play', id)), 6000); await end; await wait(700);
  } finally { if (WEB) await wait(4000); going = false; mode = 'shelf'; Rain.stop(); shelf?.reset(); draw(); }
}
function ask(title, body, buttons, then, cls = '') { box.className = cls; box.querySelector('h2').textContent = title; box.querySelector('.body').innerHTML = body; box.querySelector('.row').innerHTML = buttons; box.returnValue = 'no'; box.onclose = () => { if (box.returnValue !== 'no') then?.(box.returnValue); }; box.showModal(); box.querySelector('.body').scrollTop = 0; box.querySelector('.row button').focus(); }

/** what changed, with pictures, and the choice to update when there is something newer */
function news(g) {
  const fresh = g.state === 'update', part = (n, i) => `<section>${i ? '<hr>' : ''}<h3>${esc(n.version ? `Version ${n.version}` : 'New')}${n.title ? `: ${esc(n.title)}` : ''}</h3>${n.clips.length ? `<div class="clips">${n.clips.map(c => `<figure><img src="${clip(g, c[0])}" alt="${esc(c[1])}" loading="lazy"><figcaption>${esc(c[1])}</figcaption></figure>`).join('')}</div>` : ''}<ul>${n.notes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`;
  const body = g.news.map(part).join('') || '<p>This update has no notes.</p>', old = `<button value="no">${fresh ? 'Later' : 'OK'}</button>`;
  ask(fresh ? `${g.name}${g.next ? ' ' + g.next : ''} is out` : `What's new in ${g.name}`, body, fresh ? `<button value="yes">Update now, ${mb(g.size)}</button>${g.running ? '' : '<button value="play">Play without updating</button>'}${old}` : old, v => v === 'yes' ? (go('shelf'), launcher.do('install', g.id)) : play(g), 'wide');
}
/** an update is shown once by itself. After that it waits behind the Update button */
function announce() {
  if (WEB || !S || S.set.auto || box.open || book.on() || going || mode !== 'shelf' || document.hidden) return; const g = S.games.find(g => { if (g.state !== 'update' || g.running) return false; try { return localStorage.getItem('told-' + g.id) !== g.build; } catch { return false; } }); if (!g) return;
  try { localStorage.setItem('told-' + g.id, g.build); } catch { } pick(S.games.indexOf(g)); news(g);
}
const book = (() => {
  const el = $('#book'), P = $('#pages'); let at = 0, n = 0, one = 0, back = null; const slim = () => innerWidth < 720; const src = a => `art/${a}`;
  const inner = (p, no) => `<h3>${esc(p.title)}</h3>${p.pic ? `<img class="pic" src="${src(p.pic)}" alt="">` : ''}${p.keys.length ? `<dl class="keys">${p.keys.map(k => `<dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd>`).join('')}</dl>` : ''}${p.list.length ? `<dl>${p.list.map(k => `<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join('')}</dl>` : ''}${p.maps.length ? `<div class="maps" style="--mh:${(.79 - .012 * p.maps.length) / p.maps.length}">${p.maps.map(m => `<figure><img src="${src(m[1])}" alt=""><figcaption>${esc(m[0])}</figcaption></figure>`).join('')}</div>` : ''}${p.text.map(t => `<p>${esc(t)}</p>`).join('')}<span class="no">${no}</span>`;
  function show() { [...P.children].forEach((l, i) => { const over = i < at; l.classList.toggle('over', over); l.style.zIndex = over ? i : n - i; l.inert = i !== at && i !== at - 1; }); const lone = slim() && at && at < n; P.classList.toggle('closed', at === 0 || (lone && !one)); P.classList.toggle('ended', at === n || (lone && !!one)); el.querySelector('[data-act=back]').disabled = at === 0; el.querySelector('[data-act=fwd]').disabled = at === n; $('#leaf').textContent = at === 0 ? 'Cover' : at === n ? 'Back cover' : slim() ? `Page ${at * 2 - (one ? 1 : 0)}` : `Pages ${at * 2 - 1} and ${at * 2}`; }
  const turn = d => { if (slim()) { if (d > 0 && one) { one = 0; return show(); } if (d < 0 && !one && at && at < n) { one = 1; return show(); } one = d > 0 && at + 1 < n ? 1 : 0; } const to = Math.max(0, Math.min(n, at + d)); if (to === at) return; const l = P.children[d > 0 ? at : at - 1]; at = to; show(); l.style.zIndex = n + 5; setTimeout(show, 620); };
  P.addEventListener('click', e => { const p = e.target.closest('.page'); if (p) turn(p.classList.contains('r') ? 1 : -1); });
  return {
    open(g) {
      const list = [...g.manual]; if (list.length % 2) list.push({ title: 'Notes', pic: '', text: [], keys: [], list: [], maps: [] }); const f = [`<div class="page r front">${g.art ? `<img src="${src(g.art)}" alt="">` : ''}<b class="${g.type}">${g.logo ? `<img src="${src(g.logo)}" alt="${esc(g.name)}">` : esc(g.name)}</b><i>Game manual</i></div>`, ...list.map((p, i) => `<div class="page ${i % 2 ? 'r' : 'l'}">${inner(p, i + 1)}</div>`), `<div class="page l front">${g.disc ? `<img src="${src(g.disc)}" alt="">` : ''}<i>Beef Yogurt's Vibe Projects</i></div>`];
      el.style.setProperty('--c', g.color); n = f.length / 2; P.innerHTML = Array.from({ length: n }, (_, i) => `<div class="leaf">${f[i * 2]}${f[i * 2 + 1]}</div>`).join(''); at = one = 0; back = document.activeElement; el.hidden = false; show(); setTimeout(() => { if (!el.hidden && at === 0) turn(1); }, 350); el.querySelector('[data-act=fwd]').focus();
    }, turn, shut() { el.hidden = true; P.innerHTML = ''; back?.focus?.(); }, on: () => !el.hidden, fit() { if (!el.hidden) show(); },
  };
})();

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.win) return launcher.win(b.dataset.win); if (b.closest('dialog')) return box.close(b.value || 'no'); if (b.id === 'self') return launcher.do('restart'); if (b.id === 'prev') return pick(sel - 1); if (b.id === 'next') return pick(sel + 1);
  const g = G(), a = b.dataset.act; if (!g || !a) return; if (a === 'fwd') return book.turn(1); if (a === 'back') return book.turn(-1); if (a === 'shut') return book.shut();
  if (a === 'open') return go('open'); if (a === 'close') return go('shelf'); if (a === 'take') return go('disc'); if (a === 'putback') return go('open'); if (a === 'read') return book.open(g); if (a === 'turn') { turned = !turned; return draw(); }
  if (a === 'news') return news(g); if (a === 'app') return launcher.app();
  if (a === 'remove') return ask(`Remove ${g.name}`, '<p>This deletes the game from this PC.</p><p>Your progress stays, and you can install it again any time.</p>', '<button value="no">Keep it</button><button value="yes">Remove</button>', () => launcher.do('remove', g.id));
  if (a === 'play') return play(g); if (a === 'install') { mode = 'shelf'; turned = false; } launcher.do(a, g.id);
});
document.addEventListener('keydown', e => {
  if (box.open || going) return; const k = e.key; if (book.on()) { if (k === 'ArrowRight') book.turn(1); else if (k === 'ArrowLeft') book.turn(-1); else if (k === 'Escape') book.shut(); else return; return e.preventDefault(); }
  if (k === 'Escape') { if (mode === 'disc') go('open'); else if (mode === 'open') go('shelf'); return; } if (mode === 'shelf' && (k === 'ArrowRight' || k === 'ArrowLeft')) { pick(sel + (k === 'ArrowRight' ? 1 : -1)); return e.preventDefault(); } if (k === 'Enter' && document.activeElement === $('#stage')) go(mode === 'shelf' ? 'open' : mode === 'open' ? 'disc' : 'open');
});
$('#auto').addEventListener('change', e => launcher.do('auto', e.target.checked));
/** a dithered dusk behind the shelf, drawn in chunky pixels */
function sky() { const c = $('#sky'), w = c.width = Math.ceil(c.clientWidth / 3), h = c.height = Math.ceil(c.clientHeight / 3), g = c.getContext('2d'), im = g.createImageData(w, h), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], C = [[22, 5, 48], [46, 11, 92], [88, 24, 122], [146, 42, 138], [206, 78, 150]]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.min(3.99, Math.max(0, (y / h) ** 1.5 * 4.6 - .1)), i = v | 0, p = C[Math.min(4, i + (v - i > (B[(y & 3) * 4 + (x & 3)] + .5) / 16 ? 1 : 0))], k = (y * w + x) * 4; im.data[k] = p[0]; im.data[k + 1] = p[1]; im.data[k + 2] = p[2]; im.data[k + 3] = 255; } g.putImageData(im, 0, 0); }
new ResizeObserver(sky).observe($('#sky')); addEventListener('resize', () => book.fit());
let first = true; const take = s => { S = s; if (first && s.games.length) { first = false; let a = ''; try { a = localStorage.getItem('at'); } catch { } sel = Math.max(0, s.games.findIndex(g => g.id === a)); } draw(); setTimeout(announce, 1200); };
launcher.on(take); launcher.state().then(take);
