const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  login: (domain, username) => ipcRenderer.send('start-login', { domain, username })
});