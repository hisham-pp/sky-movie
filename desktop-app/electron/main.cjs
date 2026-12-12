const { app, BrowserWindow, shell, ipcMain, Menu, dialog } = require('electron');
const path = require('node:path');
const { fork } = require('node:child_process');
const http = require('node:http');
const mpvService = require('./mpv.cjs');
const { UpdateService } = require('./updater.cjs');

let serverProcess = null;
let mainWindow = null;
let activeServerUrl = '';
const updateService = new UpdateService(() => mainWindow);

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          if (res.statusCode && res.statusCode < 500) resolve();
          else reject(new Error(`Status ${res.statusCode}`));
        });
        req.on('error', reject);
        req.setTimeout(1000, () => {
          req.destroy();
          reject(new Error('timeout'));
        });
      });
      return true;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error(`Server failed to start at ${url} within ${timeoutMs}ms`);
}

async function startServer(port) {
  const isDev = !app.isPackaged;
  let serverScript;

  if (isDev) {
    serverScript = path.join(__dirname, '../.next/standalone/desktop-app/server.js');
  } else {
    serverScript = path.join(process.resourcesPath, 'standalone/desktop-app/server.js');
  }

  serverProcess = fork(serverScript, [], {
    env: {
      ...process.env,
      PORT: String(port),
      HOSTNAME: '127.0.0.1',
      NODE_ENV: 'production',
      ELECTRON_RUN_AS_NODE: '1',
      SKY_MOVIE_DATA_DIR: app.getPath('userData')
    },
    stdio: 'inherit'
  });

  serverProcess.on('error', (err) => {
    console.error('Server process error:', err);
  });
}

async function createWindow(url) {
  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 600,
    title: 'Sky Movie',
    backgroundColor: '#000000',
    frame: false,
    titleBarStyle: 'hidden',
    icon: path.join(__dirname, '../build/favicon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http:') || url.startsWith('https:')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.on('maximize', () => {
    mainWindow?.webContents?.send('window:maximized-change', true);
  });

  mainWindow.on('unmaximize', () => {
    mainWindow?.webContents?.send('window:maximized-change', false);
  });

  if (!app.isPackaged) {
    mainWindow.webContents.on('before-input-event', (event, input) => {
      if (input.key === 'F12' || (input.control && input.shift && input.key.toLowerCase() === 'i')) {
        mainWindow.webContents.toggleDevTools();
        event.preventDefault();
      }
    });
  }

  await mainWindow.loadURL(url);
}

ipcMain.handle('window:minimize', () => {
  mainWindow?.minimize();
});

ipcMain.handle('window:maximize', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.handle('window:close', () => {
  mainWindow?.close();
});

ipcMain.handle('window:isMaximized', () => {
  return mainWindow?.isMaximized() ?? false;
});

ipcMain.handle('dialog:choose-folder', async (_event, title) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: typeof title === 'string' ? title : 'Choose folder',
    properties: ['openDirectory', 'createDirectory']
  });
  return result.canceled ? null : result.filePaths[0] ?? null;
});

ipcMain.on('window:move-by', (_event, { deltaX, deltaY }) => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  }
  const [x, y] = mainWindow.getPosition();
  mainWindow.setPosition(Math.round(x + deltaX), Math.round(y + deltaY));
});

ipcMain.handle('mpv:is-available', () => mpvService.isAvailable);
ipcMain.handle('mpv:open', (event, req) => {
  let filePath = req.filePath;
  if (typeof filePath === 'string' && filePath.startsWith('/') && activeServerUrl) {
    filePath = `${activeServerUrl}${filePath}`;
  }
  mpvService.openFile(filePath, event.sender, req.renderWidth, req.renderHeight);
});
ipcMain.handle('mpv:close', () => mpvService.closeSession());
ipcMain.handle('mpv:play', () => mpvService.play());
ipcMain.handle('mpv:pause', () => mpvService.pause());
ipcMain.handle('mpv:seek', (_event, seconds) => mpvService.seek(seconds));
ipcMain.handle('mpv:set-volume', (_event, volume) => mpvService.setVolume(volume));
ipcMain.handle('mpv:set-audio-track', (_event, id) => mpvService.setAudioTrack(id));
ipcMain.handle('mpv:set-sub-track', (_event, id) => mpvService.setSubTrack(id));
ipcMain.handle('mpv:set-speed', (_event, speed) => mpvService.setSpeed(speed));
ipcMain.handle('mpv:set-render-size', (_event, width, height) => mpvService.setRenderSize(width, height));
ipcMain.handle('mpv:set-sub-file', (_event, subPath) => mpvService.setSubFile(subPath));
ipcMain.handle('mpv:set-audio-filter', (_event, filter) => mpvService.setAudioFilter(filter));

ipcMain.handle('update:check', () => updateService.checkForUpdates(false));
ipcMain.handle('update:download', () => updateService.downloadUpdate());
ipcMain.handle('update:install', () => updateService.installUpdate());
ipcMain.handle('update:status', () => updateService.getStatus());
ipcMain.handle('update:dismiss', () => updateService.dismissUpdateNotification());
ipcMain.handle('app:open-external', (_event, url) => {
  if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'))) {
    return shell.openExternal(url);
  }
});

app.whenReady().then(async () => {
  try {
    process.env.SKY_MOVIE_DATA_DIR = app.getPath('userData');
    let serverUrl = process.env.DEV_SERVER_URL;

    if (!serverUrl) {
      const port = await getAvailablePort();
      await startServer(port);
      serverUrl = `http://127.0.0.1:${port}`;
    }

    activeServerUrl = serverUrl;
    const appUrl = new URL('/movies', serverUrl).toString();
    await waitForServer(appUrl);
    await createWindow(appUrl);
    updateService.startPeriodicChecks();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow(serverUrl);
      }
    });
  } catch (err) {
    console.error('Failed to start application:', err);
    app.quit();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    mpvService.closeSession();
    if (serverProcess) {
      serverProcess.kill();
      serverProcess = null;
    }
    app.quit();
  }
});

app.on('before-quit', () => {
  updateService.stopPeriodicChecks();
  mpvService.closeSession();
  if (serverProcess) {
    serverProcess.kill();
    serverProcess = null;
  }
});
