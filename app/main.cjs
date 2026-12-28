// One program, two jobs: the launcher window, and (started with --play=<game>) a window that runs one game.
const { app } = require('electron');
const play = process.argv.map(a => /^--play=([a-z0-9-]+)$/.exec(a)).find(Boolean);
if (!app.isPackaged && process.env.LAUNCHER_DATA) app.setPath('userData', process.env.LAUNCHER_DATA);
if (play) require('./game.cjs')(play[1]); else require('./launcher.cjs')();
