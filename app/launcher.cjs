const { app, BrowserWindow, ipcMain, net, protocol, shell, Menu } = require('electron');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), { pathToFileURL } = require('url');
const { Library, ART, SOUND } = require('./library.cjs'); let conf = require('./config.cjs');
module.exports = () => {
  if (!app.requestSingleInstanceLock()) return app.quit();
  if (process.platform === 'win32') app.setAppUserModelId(conf.brand.id);
  protocol.registerSchemesAsPrivileged([{ scheme: 'launcher', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
  // only for testing from the source folder: take everything from another address
  const T = !app.isPackaged && process.env.LAUNCHER_FROM; if (T) conf = { ...conf, list: T + '/games.json', art: f => T + '/art/' + f, feed: g => T + '/' + g.id };
  const data = app.getPath('userData'), here = path.join(__dirname, '..'), UI = path.join(__dirname, 'ui'), artDir = path.join(data, 'art'), setFile = path.join(data, 'settings.json');
  let set = { auto: false, skip: [] }; try { set = { ...set, ...JSON.parse(fs.readFileSync(setFile, 'utf8')) }; } catch { /* first start */ }
  let win, lib, self = '', up = null; const kids = {}, opening = new Set();
  const view = () => ({ games: lib.view().map(g => ({ ...g, opening: opening.has(g.id) })), online: lib.online, checked: lib.checked, set, self, version: app.getVersion() });
  let queued = false; const push = () => { if (queued) return; queued = true; setTimeout(() => { queued = false; if (win && !win.isDestroyed()) win.webContents.send('state', view()); }, 40); };

  const keep = () => { try { fs.writeFileSync(setFile, JSON.stringify(set)); } catch { /* not important */ } }, skip = (id, yes) => { set.skip = set.skip.filter(x => x !== id); if (yes) set.skip.push(id); keep(); };
  /** new games arrive by themselves, one after another, unless the player stopped or removed them. Updates only do when the box is ticked */
  let queue = Promise.resolve(); const get = id => { queue = queue.then(() => lib.jobs[id] || (lib.have[id] ? !set.auto || !lib.stale(id) : set.skip.includes(id)) ? null : lib.install(id)).catch(() => { }); };
  async function look() { await lib.check(); for (const g of lib.games) if (lib.latest[g.id] && !lib.errors[g.id]) get(g.id); up?.checkForUpdates().catch(() => { }); if (app.isPackaged && process.platform === 'darwin' && !self) newer(); }
  /** a Mac only lets paid, signed apps replace themselves, so there the launcher just says that a new one is out. The games still update by themselves */
  const newer = () => net.fetch(conf.page + '/download/latest-mac.yml').then(r => r.ok ? r.text() : '').then(t => { const v = /^version: (\d+)\.(\d+)\.(\d+)\s*$/m.exec(t); if (!v) return; const [a, b] = [v.slice(1), app.getVersion().split('.')].map(x => x.reduce((n, d) => n * 1e5 + +d, 0)); if (a > b) { self = 'page'; push(); } }).catch(() => { });
  /** the newest build before playing, but never keep anyone waiting on a bad connection. The disc hangs over the drive meanwhile */
  async function fresh(id) { if (!lib.have[id]) return false; if (!lib.running(id)) { await Promise.race([lib.check(), new Promise(r => setTimeout(r, 3000))]); if (set.auto && lib.stale(id)) await lib.install(id); else if (lib.jobs[id]) await lib.jobs[id].done; } return !!lib.have[id]; }
  const cue = id => path.join(data, 'games', id, 'show'), loaded = id => { try { return !!JSON.parse(fs.readFileSync(path.join(data, 'games', id, 'running.json'), 'utf8')).loaded; } catch { return false; } };
  /** behind: the game starts and loads without its window, until show() */
  async function play(id, behind, ask) {
    if (opening.has(id) || !lib.have[id]) return; try { fs.rmSync(cue(id), { force: true }); } catch { /* fine */ } opening.add(id); push();
    try {
      if (!lib.have[id]) return; lib.played(id);
      const args = app.isPackaged ? [] : [here, ...process.argv.slice(1).filter(a => /^--(no-sandbox|use-angle=|enable-unsafe-swiftshader|ignore-gpu-blocklist)/.test(a))], env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE;
      const k = spawn(app.isPackaged && process.env.APPIMAGE || process.execPath, [...args, '--play=' + id, ...(ask ? ['--ask=' + ask] : []), ...(behind ? ['--behind'] : [])], { detached: true, stdio: 'ignore', env }); k.unref(); kids[id] = k;
      k.on('error', () => { lib.errors[id] = 'The game couldn\'t be started. Remove it and install it again.'; push(); });
      k.on('exit', () => { delete kids[id]; lib.tidy(id); push(); if (win && !win.isDestroyed() && !Object.keys(kids).length && win.isMinimized()) win.restore(); });
      if (behind) { for (let i = 0; i < 90 && !loaded(id) && kids[id]; i++) await new Promise(r => setTimeout(r, 100)); return; }
      await seen(id);
    } finally { opening.delete(id); push(); }
  }
  async function show(id) { if (!kids[id]) return; try { fs.writeFileSync(cue(id), ''); } catch { /* it appears by itself after a while */ } await seen(id); }
  async function seen(id) {
      for (let i = 0; i < 80 && !lib.shown(id) && kids[id]; i++) await new Promise(r => setTimeout(r, 200)); await new Promise(r => setTimeout(r, 350));
      if (lib.running(id) && win && !win.isDestroyed() && !T) win.minimize();
  }
  const known = id => typeof id === 'string' && lib.games.some(g => g.id === id);
  ipcMain.handle('state', view);
  ipcMain.handle('do', async (e, what, disc) => {
    /* the second disc in a case is called id:2, and starts the game with words of its own */ let id = disc, ask = ''; if (typeof disc === 'string') { const [k, n] = disc.split(':'); id = k; const g = lib.games.find(g => g.id === k); ask = (n ? g?.second?.ask : g?.ask) || ''; }
    if (what === 'check') return look(); if (what === 'auto') { set.auto = !!id; keep(); push(); if (set.auto) look(); return; }
    if (what === 'restart' && self === 'page') return void shell.openExternal(conf.page); if (what === 'restart' && self === 'ready') { up.quitAndInstall(true, true); return; }
    if (!known(id)) return;
    if (what === 'install') { if (!lib.have[id]) skip(id, false); return void lib.install(id); } if (what === 'cancel') { if (!lib.have[id]) skip(id, true); return lib.cancel(id); } if (what === 'fresh') return fresh(id); if (what === 'play') return play(id, false, ask); if (what === 'load') return play(id, true, ask); if (what === 'show') return show(id); if (what === 'remove') { skip(id, true); return lib.remove(id); }
  });

  ipcMain.on('win', (e, what) => { if (!win) return; if (what === 'min') win.minimize(); if (what === 'max') win.isMaximized() ? win.unmaximize() : win.maximize(); if (what === 'close') win.close(); });
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(() => {
    lib = new Library({ root: path.join(data, 'games'), bundled: JSON.parse(fs.readFileSync(path.join(here, 'games.json'), 'utf8')), list: conf.list, feed: conf.feed, fetch: (u, o) => net.fetch(u, o) }); lib.on('change', push);
    protocol.handle('launcher', async r => {
      const u = new URL(r.url); let p = decodeURIComponent(u.pathname).slice(1);
      if (p.startsWith('art/')) {
        p = p.slice(4); if (!ART.test(p) && !SOUND.test(p)) return new Response('', { status: 404 }); const kind = SOUND.test(p) ? 'audio/' + ({ mp3: 'mpeg', m4a: 'mp4' }[p.split('.').pop()] || 'ogg') : 'image/' + ({ jpg: 'jpeg', svg: 'svg+xml' }[p.split('.').pop()] || p.split('.').pop());
        for (const f of [path.join(here, 'art', p), path.join(artDir, p)]) if (fs.existsSync(f)) return new Response(fs.readFileSync(f), { headers: { 'content-type': kind } });
        try { const a = await net.fetch(conf.art(p)); if (!a.ok) throw 0; const b = Buffer.from(await a.arrayBuffer()); fs.mkdirSync(artDir, { recursive: true }); fs.writeFileSync(path.join(artDir, p), b); return new Response(b, { headers: { 'content-type': kind } }); } catch { return new Response('', { status: 404 }); }
      }
      const news = /^news\/([a-z0-9-]+)\/([^/]+)$/.exec(p); if (news) {
        const g = lib.games.find(x => x.id === news[1]), from = g && conf.feed(g), f = path.join(data, 'news', news[1] + '-' + news[2]); if (!from || !ART.test(news[2])) return new Response('', { status: 404 }); const type = 'image/' + ({ jpg: 'jpeg', svg: 'svg+xml' }[news[2].split('.').pop()] || news[2].split('.').pop());
        if (fs.existsSync(f)) return new Response(fs.readFileSync(f), { headers: { 'content-type': type } }); try { const a = await net.fetch(from + '/' + news[2]); if (!a.ok) throw 0; const b = Buffer.from(await a.arrayBuffer()); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b); return new Response(b, { headers: { 'content-type': type } }); } catch { return new Response('', { status: 404 }); }
      }
      const f = path.join(UI, path.normalize('/' + (p || 'index.html'))); return f.startsWith(UI + path.sep) ? net.fetch(pathToFileURL(f).toString()) : new Response('', { status: 404 });
    });
    Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'togglefullscreen' }] }]) : null); // a Mac needs its menu for Quit, copy and paste
    win = new BrowserWindow({ width: 1180, height: 720, minWidth: 860, minHeight: 560, backgroundColor: '#c3c3c3', show: false, title: conf.brand.title, icon: path.join(UI, 'icon.png'), frame: false, webPreferences: { preload: path.join(__dirname, 'preload.cjs') } });
    win.once('ready-to-show', () => win.show()); win.on('closed', () => { win = null; });
    win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', e => e.preventDefault());
    win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && !i.isAutoRepeat && (i.key === 'F5' || (i.control || i.meta) && i.key.toLowerCase() === 'r')) { e.preventDefault(); win.webContents.reload(); } }); // like a page: picks the discs up off the floor
    // a controller's motion sensor, so turning it turns the case: only the launcher's own page, and only these controllers
    const pad = d => (d.vendorId === 0x54c && [0x5c4, 0x9cc, 0xba0, 0xce6, 0xdf2].includes(d.productId)) || (d.vendorId === 0x57e && d.productId === 0x2009), ses = win.webContents.session;
    ses.setDevicePermissionHandler(d => d.deviceType === 'hid' && String(d.origin).startsWith('launcher://ui') && pad(d.device));
    win.loadURL('launcher://ui/index.html');
    if (app.isPackaged && process.platform !== 'darwin') { up = require('electron-updater').autoUpdater; up.autoDownload = true; if (process.platform === 'linux' && !process.env.APPIMAGE) up.autoInstallOnAppQuit = false; /* that one asks for a password, so only when the button is pressed */ up.on('update-downloaded', () => { self = 'ready'; push(); }); up.on('error', () => { }); }
    look(); setInterval(look, 10 * 60e3); let last = Date.now(); win.on('focus', () => { push(); if (Date.now() - last > 60e3) { last = Date.now(); look(); } });
  });
};
