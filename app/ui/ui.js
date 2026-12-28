const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let S = null, at = null, drawn = ''; try { at = localStorage.getItem('at'); } catch { }
const mb = n => n >= 1e9 ? (n / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(n / 1e6)) + ' MB';
const day = d => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }); };
const pct = g => g.job ? g.job.phase === 'unpack' ? 100 : Math.min(100, Math.floor(100 * g.job.got / g.job.total)) : 0;
const line = g => g.running ? 'Playing now' : g.job ? (g.installed ? 'Updating' : 'Installing') + ` ${pct(g)}%` : { soon: S.checked ? S.online ? 'Coming soon' : 'Can\'t check while offline' : 'Checking', new: 'Not installed', update: 'Update ready', ready: 'Ready to play' }[g.state];

function rail() {
  $('#games').innerHTML = S.games.map(g => `<button class="tile" data-at="${g.id}" aria-current="${g.id === at}">${g.art ? `<img src="launcher://art/${g.art}" alt="">` : ''}<b>${esc(g.name)}</b><span>${line(g)}</span></button>`).join('');
}
function page(g) {
  const v = g.version ? `Version ${esc(g.version)}` : '';
  $('#main').innerHTML = `${g.art ? `<img id="art" src="launcher://art/${g.art}" alt="">` : ''}
  <div class="text"><div><h2 class="name">${esc(g.name)}</h2><p class="about">${esc(g.about)}</p></div>
  ${g.notes.length ? `<section class="new" tabindex="0" aria-label="What's new"><h3>What's new${day(g.date) ? ', ' + day(g.date) : ''}</h3><ul>${g.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></section>` : ''}</div>
  <div class="bar"><div class="ribbon"><i></i><i></i><i></i><i></i><i></i></div><button class="main"></button></div>
  <div class="under"><span id="say"></span><button id="alt" hidden></button><span class="side">${v}</span></div>`;
}
/** what the big button does, what the small one does, and what is said next to it */
function parts(g) {
  if (g.job) return { b: g.job.phase === 'unpack' ? 'Unpacking' : pct(g) + '%', say: g.job.phase === 'unpack' ? 'Almost there' : `${mb(g.job.got)} of ${mb(g.job.total)}`, alt: g.job.phase === 'unpack' ? null : ['cancel', 'Stop'] };
  if (g.running) return { b: 'Playing', say: 'The game is open.', alt: ['play', 'Switch to it'] };
  if (g.opening) return { b: 'Opening', say: '' };
  if (g.state === 'soon') return S.checked && !S.online ? { b: 'Try again', act: 'check', say: 'Connect to the internet to see if this game is available.' } : { b: S.checked ? 'Coming soon' : 'Checking', say: '' };
  if (g.state === 'new') return { b: 'Install', act: 'install', say: mb(g.size) + ' download' };
  if (g.state === 'update') return S.set.auto ? { b: 'Play', act: 'play', say: 'Gets the newest version first.', alt: ['remove', 'Remove from this PC'] } : { b: 'Update', act: 'install', say: `${mb(g.size)} download`, alt: ['play', 'Play without updating'] };
  return { b: 'Play', act: 'play', say: S.online ? 'You have the newest version.' : 'Offline. Playing the version on this PC.', alt: ['remove', 'Remove from this PC'] };
}
function draw() {
  if (!S) return; if (!S.games.some(g => g.id === at)) at = S.games[0]?.id;
  const g = S.games.find(g => g.id === at); if (!g) return;
  const r = JSON.stringify([at, S.games.map(x => [x.id, x.name, x.art])]);
  if (r !== rail.was) { rail.was = r; const f = document.activeElement?.dataset?.at; rail(); if (f) document.querySelector(`[data-at="${f}"]`)?.focus(); } else for (const x of S.games) $(`[data-at="${x.id}"] span`).textContent = line(x);
  const k = JSON.stringify([g.id, g.name, g.about, g.art, g.version, g.notes, g.date]); if (k !== drawn) { drawn = k; page(g); }
  const p = parts(g), b = $('.main'), a = $('#alt'), say = $('#say');
  b.textContent = p.b; b.disabled = !p.act; b.dataset.act = p.act || '';
  say.textContent = g.error && !g.job ? g.error : p.say; say.className = g.error && !g.job ? 'bad' : '';
  a.hidden = !p.alt; if (p.alt) { a.textContent = p.alt[1]; a.dataset.act = p.alt[0]; }
  $('.ribbon').style.setProperty('--p', g.job ? pct(g) / 100 : g.installed ? 1 : 0);
  $('#auto').checked = S.set.auto; $('#self').hidden = S.self !== 'ready'; $('#net').textContent = !S.checked ? 'Looking for updates' : S.online ? '' : 'You\'re offline. Installed games still work.';
}
async function act(what) {
  const g = S.games.find(g => g.id === at);
  if (what === 'remove') { const d = $('#ask'); d.querySelector('h2').textContent = `Remove ${g.name}?`; d.querySelector('p').textContent = 'This deletes the game from this PC. Your progress stays, and you can install it again any time.'; d.returnValue = 'no'; d.showModal(); d.onclose = () => { if (d.returnValue === 'yes') launcher.do('remove', g.id); }; return; }
  if (what) launcher.do(what, g.id);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.at) { at = b.dataset.at; try { localStorage.setItem('at', at); } catch { } draw(); }
  else if (b.closest('dialog')) $('#ask').close(b.value);
  else if (b.id === 'self') launcher.do('restart'); else act(b.dataset.act);
});
$('#auto').addEventListener('change', e => launcher.do('auto', e.target.checked));
launcher.on(s => { S = s; draw(); }); launcher.state().then(s => { S = s; draw(); });
