const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { decrypt } = require('./secrets');
const domains = require('./users.json');
const { runLoginBot } = require('./loginBot');

function createWindow() {
  const win = new BrowserWindow({
    width: 500, height: 300,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.setMenu(null); // Ẩn menu
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.on('start-login', async (event, { domain, username }) => {
  const domainConfig = domains[domain];
  if (!domainConfig || !domainConfig.users[username]) return;

  const password = decrypt(domainConfig.users[username]);
  const browser = domainConfig.browser || 'chromium';
  const url = domainConfig.url;
  const detect = domainConfig.detect ?? false;

  await runLoginBot({ username, password, url, browser, detect });
});