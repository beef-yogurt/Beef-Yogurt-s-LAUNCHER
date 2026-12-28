const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('launcher', { state: () => ipcRenderer.invoke('state'), on: f => ipcRenderer.on('state', (_e, s) => f(s)), win: what => ipcRenderer.send('win', what), do: (what, id) => ipcRenderer.invoke('do', what, id) });
