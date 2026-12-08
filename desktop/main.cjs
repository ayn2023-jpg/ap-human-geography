const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('node:path');

const home = 'https://atlas.ayn2023.chatgpt.site/';
const allowedHosts = new Set([
  new URL(home).hostname, 'chatgpt.com', 'auth.openai.com', 'auth0.openai.com',
  'accounts.google.com', 'appleid.apple.com', 'login.microsoftonline.com'
]);
const preferences = {
  sandbox: true,
  contextIsolation: true,
  nodeIntegration: false,
  webviewTag: false
};

function httpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url;
  } catch {
    return null;
  }
  return null;
}

function protect(contents) {
  contents.session.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  contents.session.setPermissionCheckHandler(() => false);
  contents.on('will-attach-webview', event => event.preventDefault());
  contents.on('will-navigate', (event, value) => {
    const url = httpsUrl(typeof value === "string" ? value : value?.url ?? event.url);
    if (url && allowedHosts.has(url.hostname)) return;
    event.preventDefault();
    if (url) void shell.openExternal(url.href).catch(() => {});
  });
  contents.on('will-redirect', (event, value) => {
    if (!allowedHosts.has(httpsUrl(typeof value === "string" ? value : value?.url ?? event.url)?.hostname)) event.preventDefault();
  });
  contents.setWindowOpenHandler(({ url: value }) => {
    const url = httpsUrl(value);
    if (url && allowedHosts.has(url.hostname)) {
      return { action: 'allow', overrideBrowserWindowOptions: { webPreferences: preferences } };
    }
    if (url) void shell.openExternal(url.href).catch(() => {});
    return { action: 'deny' };
  });
}

let main;
function showAtlas() {
  if (!main || main.isDestroyed()) return;
  const window = main;
  void window.loadURL(home).catch(error => {
    if (!window.isDestroyed() && error.code !== 'ERR_ABORTED') {
      void window.loadFile(path.join(__dirname, 'connection.html')).catch(() => {});
    }
  });
}

function openWindow() {
  main = new BrowserWindow({
    title: 'Atlas', width: 1280, height: 850, minWidth: 420, minHeight: 480,
    backgroundColor: '#11101a', webPreferences: preferences
  });
  showAtlas();
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('web-contents-created', (_event, contents) => protect(contents));
  app.on('second-instance', () => {
    if (!main || main.isDestroyed()) return openWindow();
    if (main.isMinimized()) main.restore();
    main.focus();
  });
  app.whenReady().then(() => {
    const menu = [
      { label: 'Atlas', submenu: [{ label: 'Open Atlas Home', accelerator: 'CmdOrCtrl+Shift+H', click: showAtlas }, { role: 'quit' }] },
      { role: 'editMenu' },
      { label: 'View', submenu: [{ role: 'reload' }, { role: 'togglefullscreen' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }] }
    ];
    Menu.setApplicationMenu(Menu.buildFromTemplate(menu));
    openWindow();
    app.on('activate', () => { if (!main || main.isDestroyed()) openWindow(); });
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
