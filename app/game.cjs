// Runs one installed game in its own window and process. Its progress lives in its own folder, which updates never touch.
const { app, BrowserWindow, desktopCapturer, ipcMain, net, protocol, session, shell, utilityProcess, Menu } = require('electron');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), { brand, carryOver } = require('./config.cjs');
module.exports = id => {
  const base = app.getPath('userData'), home = path.join(base, 'games'); let have = null; try { have = JSON.parse(fs.readFileSync(path.join(home, 'installed.json'), 'utf8'))[id]; } catch { /* handled below */ }
  const ROOT = have && path.join(home, id, have.build); if (!ROOT || !fs.existsSync(path.join(ROOT, have.serve || 'index.html'))) { console.error('Not installed:', id); return app.exit(1); }
  const roaming = app.getPath('appData'), mine = path.join(base, 'progress', id); fs.mkdirSync(mine, { recursive: true }); app.setPath('userData', mine);
  if (process.platform === 'win32') app.setAppUserModelId(brand.id.replace(/\.launcher$/, '') + '.' + id);
  if (!app.requestSingleInstanceLock()) return app.quit();
  protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
  app.commandLine.appendSwitch('force_high_performance_gpu');
  const optFile = path.join(mine, 'options.json'); let opt = { vsync: true, full: !have.windowed }; try { opt = { ...opt, ...JSON.parse(fs.readFileSync(optFile, 'utf8')) }; } catch { /* first start */ }
  const keep = () => { try { fs.writeFileSync(optFile, JSON.stringify(opt)); } catch { /* not important */ } };
  if (!opt.vsync) { app.commandLine.appendSwitch('disable-gpu-vsync'); app.commandLine.appendSwitch('disable-frame-rate-limit'); }
  let win; const flag = path.join(home, id, 'running.json'), cue = path.join(home, id, 'show'), behind = process.argv.includes('--behind'); // started while the launcher still shows the way in: load unseen and unheard, then appear on its cue
  ipcMain.on('opt', (e, k, v) => { if (k === 'vsync' && typeof v === 'boolean') { opt.vsync = v; keep(); } if (k === 'full' && typeof v === 'boolean' && win) win.setFullScreen(v); if (k === 'restart') { app.relaunch(process.env.APPIMAGE && app.isPackaged ? { execPath: process.env.APPIMAGE, args: process.argv.slice(1) } : undefined); app.quit(); } if (k === 'quit') app.quit(); e.returnValue = { vsync: opt.vsync, full: !!win?.isFullScreen() }; });
  ipcMain.on('carry', e => { e.returnValue = null; const c = carryOver[id]; if (c) try { e.returnValue = { prefix: c.prefix, data: JSON.parse(fs.readFileSync(path.join(roaming, c.app, 'saves', 'progress.json'), 'utf8')).d }; } catch { /* the separate app was never used here */ } });
  /* which half of a game with two discs, such as mode=survive */ const asked = a => { const m = a.map(x => /^--ask=([a-z]{1,20}=[a-z0-9_]{1,30})$/.exec(x)).find(Boolean); return m ? '?' + m[1] : ''; }; let now = asked(process.argv);
  app.on('second-instance', (_e, argv) => { if (!win) return; const q = asked(argv); if (q && q !== now) { now = q; win.loadURL(HOME + q); } /* the other disc went in while this one was still open */ if (win.isMinimized()) win.restore(); win.focus(); });
  app.on('window-all-closed', () => app.quit()); app.on('quit', () => { try { fs.rmSync(flag, { force: true }); } catch { /* the launcher checks the process too */ } });
  // some projects are a small server and a page. It runs here, only for this PC, and stops with the window
  const HOME = have.serve ? 'http://127.0.0.1:8787/' : 'app://game/index.html'; let server = null; app.on('quit', () => server?.kill());
  const answers = () => net.fetch(HOME + 'api/status', { signal: AbortSignal.timeout(1500) }).then(r => r.ok).catch(() => false);
  async function serve() { if (await answers()) return; server = utilityProcess.fork(path.join(ROOT, have.serve), [], { cwd: ROOT, stdio: 'ignore', serviceName: id }); for (let i = 0; i < 60 && !await answers(); i++) await new Promise(r => setTimeout(r, 250)); }
  app.whenReady().then(async () => {
    fs.writeFileSync(flag, JSON.stringify({ pid: process.pid }));
    protocol.handle('app', r => { const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(r.url).pathname))); if (p !== ROOT && !p.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 }); return net.fetch(pathToFileURL(p === ROOT || p.endsWith(path.sep) ? path.join(ROOT, 'index.html') : p).toString(), { headers: r.headers }).catch(() => new Response('Not found', { status: 404 })); });
    Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'togglefullscreen' }] }]) : null); // a Mac needs its menu for Quit, copy and paste
    const icon = ['icon.png', 'icon.ico'].map(f => path.join(ROOT, f)).find(f => fs.existsSync(f)) || path.join(__dirname, 'ui', 'icon.png');
    win = new BrowserWindow({ width: 1600, height: 900, minWidth: 960, minHeight: 540, backgroundColor: '#000000', show: false, icon, fullscreen: !behind && opt.full && !process.argv.includes('--windowed'), webPreferences: { preload: path.join(__dirname, 'game-preload.cjs'), backgroundThrottling: false } });
    win.on('enter-full-screen', () => { opt.full = true; keep(); }); win.on('leave-full-screen', () => { opt.full = false; keep(); }); const full = opt.full, tell = o => { try { fs.writeFileSync(flag, JSON.stringify({ pid: process.pid, ...o })); } catch { /* the launcher waits a little longer */ } };
    const appear = () => { if (win.isDestroyed()) return; if (have.windowed && !full) win.maximize(); win.show(); if (behind) { win.webContents.setAudioMuted(false); if (full && !process.argv.includes('--windowed')) win.setFullScreen(true); win.focus(); } tell({ loaded: true, shown: true }); };
    if (behind) win.webContents.setAudioMuted(true); win.once('ready-to-show', async () => { if (behind) { const t = Date.now(); while (!fs.existsSync(cue) && Date.now() - t < 15000) await new Promise(r => setTimeout(r, 60)); } appear(); });
    if (behind) win.webContents.once('did-finish-load', () => setTimeout(() => { if (!win.isDestroyed() && !win.isVisible()) tell({ loaded: true }); }, 1200));
    win.webContents.setWindowOpenHandler(({ url }) => { if (have.serve && url.startsWith(HOME)) return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true, icon } }; if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(have.serve ? HOME : 'app://game/')) e.preventDefault(); });
    win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
    session.defaultSession.setDisplayMediaRequestHandler((_r, done) => desktopCapturer.getSources({ types: ['screen'] }).then(s => done(s[0] ? { video: s[0], ...(process.platform === 'win32' ? { audio: 'loopback' } : {}) } : {})).catch(() => done({})));
    // a controller's motion sensor, for games that let you look round by tilting it: only the game's own page, and only these controllers
    const pad = d => (d.vendorId === 0x54c && [0x5c4, 0x9cc, 0xba0, 0xce6, 0xdf2].includes(d.productId)) || (d.vendorId === 0x57e && d.productId === 0x2009);
    session.defaultSession.setDevicePermissionHandler(d => d.deviceType === 'hid' && String(d.origin).startsWith('app://game') && pad(d.device));
    if (have.serve) await serve(); win.loadURL(HOME + now);
  });
};
