// Runs one installed game in its own window and process. Its progress lives in its own folder, which updates never touch.
const { app, BrowserWindow, ipcMain, net, protocol, shell, Menu } = require('electron');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), { carryOver } = require('./config.cjs');
module.exports = id => {
  const base = app.getPath('userData'), home = path.join(base, 'games'); let have = null; try { have = JSON.parse(fs.readFileSync(path.join(home, 'installed.json'), 'utf8'))[id]; } catch { /* handled below */ }
  const ROOT = have && path.join(home, id, have.build); if (!ROOT || !fs.existsSync(path.join(ROOT, 'index.html'))) { console.error('Not installed:', id); return app.exit(1); }
  const roaming = app.getPath('appData'), mine = path.join(base, 'progress', id); fs.mkdirSync(mine, { recursive: true }); app.setPath('userData', mine);
  if (process.platform === 'win32') app.setAppUserModelId('com.beefyogurt.' + id);
  if (!app.requestSingleInstanceLock()) return app.quit();
  protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
  app.commandLine.appendSwitch('force_high_performance_gpu');
  const optFile = path.join(mine, 'options.json'); let opt = { vsync: true, full: true }; try { opt = { ...opt, ...JSON.parse(fs.readFileSync(optFile, 'utf8')) }; } catch { /* first start */ }
  const keep = () => { try { fs.writeFileSync(optFile, JSON.stringify(opt)); } catch { /* not important */ } };
  if (!opt.vsync) { app.commandLine.appendSwitch('disable-gpu-vsync'); app.commandLine.appendSwitch('disable-frame-rate-limit'); }
  let win; const flag = path.join(home, id, 'running.json');
  ipcMain.on('opt', (e, k, v) => { if (k === 'vsync' && typeof v === 'boolean') { opt.vsync = v; keep(); } if (k === 'full' && typeof v === 'boolean' && win) win.setFullScreen(v); if (k === 'restart') { app.relaunch(); app.quit(); } if (k === 'quit') app.quit(); e.returnValue = { vsync: opt.vsync, full: !!win?.isFullScreen() }; });
  ipcMain.on('carry', e => { e.returnValue = null; const c = carryOver[id]; if (c) try { e.returnValue = { prefix: c.prefix, data: JSON.parse(fs.readFileSync(path.join(roaming, c.app, 'saves', 'progress.json'), 'utf8')).d }; } catch { /* the separate app was never used here */ } });
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.on('window-all-closed', () => app.quit()); app.on('quit', () => { try { fs.rmSync(flag, { force: true }); } catch { /* the launcher checks the process too */ } });
  app.whenReady().then(() => {
    fs.writeFileSync(flag, JSON.stringify({ pid: process.pid }));
    protocol.handle('app', r => { const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(r.url).pathname))); if (p !== ROOT && !p.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 }); return net.fetch(pathToFileURL(p === ROOT || p.endsWith(path.sep) ? path.join(ROOT, 'index.html') : p).toString(), { headers: r.headers }).catch(() => new Response('Not found', { status: 404 })); });
    Menu.setApplicationMenu(null); const icon = ['icon.png', 'icon.ico'].map(f => path.join(ROOT, f)).find(f => fs.existsSync(f)) || path.join(__dirname, 'ui', 'icon.png');
    win = new BrowserWindow({ width: 1600, height: 900, minWidth: 960, minHeight: 540, backgroundColor: '#000000', show: false, icon, fullscreen: opt.full && !process.argv.includes('--windowed'), webPreferences: { preload: path.join(__dirname, 'game-preload.cjs'), backgroundThrottling: false } });
    win.on('enter-full-screen', () => { opt.full = true; keep(); }); win.on('leave-full-screen', () => { opt.full = false; keep(); }); win.once('ready-to-show', () => win.show());
    win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://game/')) e.preventDefault(); });
    win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
    win.loadURL('app://game/index.html');
  });
};
