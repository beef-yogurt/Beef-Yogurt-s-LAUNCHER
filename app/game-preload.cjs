// Gives games the same switches their own Windows apps have (full screen, VSync, quit).
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('DESK', { opt: (k, v) => ipcRenderer.sendSync('opt', k, v) });
try {
  if (!localStorage.getItem('launcher.carried')) { const c = ipcRenderer.sendSync('carry'); if (c?.data && !Object.keys(localStorage).some(k => k.startsWith(c.prefix))) for (const [k, v] of Object.entries(c.data)) if (k.startsWith(c.prefix) && typeof v === 'string') localStorage.setItem(k, v); localStorage.setItem('launcher.carried', '1'); }
} catch (e) { console.warn('Earlier progress not copied:', e.message); }
