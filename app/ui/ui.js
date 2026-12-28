const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let S = null, shown = ''; const rows = {}, box = $('#box');
const mb = n => n >= 1e9 ? (n / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(n / 1e6)) + ' MB';
const day = d => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }); };
const pct = g => g.job.phase === 'unpack' ? 100 : Math.min(100, Math.floor(100 * g.job.got / g.job.total));
const btn = (act, text, cls = '') => `<button data-act="${act}" class="${cls}">${text}</button>`, off = text => `<button class="go" disabled>${text}</button>`;

/** the row under a game's picture */
function row(g) {
  const news = g.notes.length ? btn('news', 'What\'s new') : '', gone = btn('remove', 'Remove', 'end');
  if (g.job) return `<div class="copy"><p><span>${g.job.phase === 'unpack' ? 'Unpacking' : 'Copying new files'}</span><span data-pct></span></p><div class="well"><i></i></div></div>${g.job.phase === 'unpack' ? '' : btn('cancel', 'Stop')}`;
  if (g.running) return btn('play', 'Playing', 'go') + news;
  if (g.opening) return off('Opening');
  if (g.state === 'soon') return !S.checked ? off('Checking') : S.online ? off('Coming soon') : btn('check', 'Try again', 'go');
  if (g.state === 'new') return btn('install', 'Install', 'go') + news;
  if (g.state === 'update' && !S.set.auto) return btn('install', 'Update', 'go') + btn('play', 'Play old version');
  return btn('play', 'Play', 'go') + news + gone;
}
/** the line at the bottom: a problem first, then whatever is going on */
function status() {
  const bad = S.games.find(g => g.error && !g.job); if (bad) return `${bad.name}: ${bad.error}`;
  const busy = S.games.find(g => g.job); if (busy) return `${busy.installed ? 'Updating' : 'Installing'} ${busy.name}, ${mb(busy.job.got)} of ${mb(busy.job.total)}`;
  const on = S.games.find(g => g.running); if (on) return `${on.name} is open`;
  if (!S.checked) return 'Looking for updates'; if (!S.online) return 'You\'re offline. Installed games still work.';
  const old = S.games.find(g => g.state === 'update'); if (old) return `${old.name} has an update`;
  const have = S.games.filter(g => g.installed).length; if (have) return have === 1 ? 'Your game is up to date' : 'Your games are up to date';
  const next = S.games.find(g => g.state === 'new'); return next ? `${next.name} is ready to install, ${mb(next.size)}` : 'No games out yet';
}
function draw() {
  if (!S) return;
  const list = JSON.stringify(S.games.map(g => [g.id, g.name, g.art, g.type]));
  if (list !== shown) { shown = list; for (const k in rows) delete rows[k]; $('#games').innerHTML = S.games.map(g => `<section class="game" data-id="${g.id}" aria-label="${esc(g.name)}"><div class="pic">${g.art ? `<img src="launcher://art/${g.art}" alt="">` : ''}<h3 class="${g.type}">${esc(g.name)}</h3></div><div class="row"></div></section>`).join(''); }
  for (const g of S.games) {
    const r = $(`[data-id="${g.id}"] .row`), h = row(g);
    if (rows[g.id] !== h) { rows[g.id] = h; const had = r.contains(document.activeElement); r.innerHTML = h; if (had) r.querySelector('button:not(:disabled)')?.focus(); }
    if (g.job) { r.querySelector('[data-pct]').textContent = pct(g) + '%'; r.querySelector('.well i').style.setProperty('--p', pct(g) + '%'); }
  }
  $('#say').textContent = status(); $('#auto').checked = S.set.auto; $('#self').hidden = S.self !== 'ready';
}
function ask(title, body, buttons, then) { box.querySelector('h2').textContent = title; box.querySelector('.body').innerHTML = body; box.querySelector('.row').innerHTML = buttons; box.returnValue = 'no'; box.onclose = () => { if (box.returnValue === 'yes') then?.(); }; box.showModal(); box.querySelector('.row button').focus(); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.win) return launcher.win(b.dataset.win); if (b.closest('dialog')) return box.close(b.value || 'no'); if (b.id === 'self') return launcher.do('restart');
  const id = b.closest('[data-id]')?.dataset.id, g = S.games.find(g => g.id === id), a = b.dataset.act; if (!g || !a) return;
  if (a === 'news') return ask(`What's new in ${g.name}`, `<p>${g.next ? `Version ${esc(g.next)}` : ''}${g.next && day(g.date) ? ', ' : ''}${day(g.date)}</p><ul>${g.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`, '<button value="no">OK</button>');
  if (a === 'remove') return ask(`Remove ${g.name}`, '<p>This deletes the game from this PC.</p><p>Your progress stays, and you can install it again any time.</p>', '<button value="no">Keep it</button><button value="yes">Remove</button>', () => launcher.do('remove', id));
  launcher.do(a, id);
});
$('#auto').addEventListener('change', e => launcher.do('auto', e.target.checked));
launcher.on(s => { S = s; draw(); }); launcher.state().then(s => { S = s; draw(); });
