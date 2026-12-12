const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronWindow', {
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  chooseFolder: (title) => ipcRenderer.invoke('dialog:choose-folder', title),
  isMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  moveBy: (deltaX, deltaY) => ipcRenderer.send('window:move-by', { deltaX, deltaY }),
  onMaximizeChange: (callback) => {
    const handler = (_event, isMaximized) => callback(isMaximized);
    ipcRenderer.on('window:maximized-change', handler);
    return () => ipcRenderer.removeListener('window:maximized-change', handler);
  }
});

contextBridge.exposeInMainWorld('electronMpv', {
  isAvailable: () => ipcRenderer.invoke('mpv:is-available'),
  open: (req) => ipcRenderer.invoke('mpv:open', req),
  close: () => ipcRenderer.invoke('mpv:close'),
  play: () => ipcRenderer.invoke('mpv:play'),
  pause: () => ipcRenderer.invoke('mpv:pause'),
  seek: (seconds) => ipcRenderer.invoke('mpv:seek', seconds),
  setVolume: (volume) => ipcRenderer.invoke('mpv:set-volume', volume),
  setAudioTrack: (id) => ipcRenderer.invoke('mpv:set-audio-track', id),
  setSubTrack: (id) => ipcRenderer.invoke('mpv:set-sub-track', id),
  setSpeed: (speed) => ipcRenderer.invoke('mpv:set-speed', speed),
  setRenderSize: (width, height) => ipcRenderer.invoke('mpv:set-render-size', width, height),
  setSubFile: (subPath) => ipcRenderer.invoke('mpv:set-sub-file', subPath),
  setAudioFilter: (filter) => ipcRenderer.invoke('mpv:set-audio-filter', filter),
  onFrame: (cb) => {
    const handler = (_event, rgba, width, height) => cb(rgba, width, height);
    ipcRenderer.on('mpv:frame', handler);
    return () => ipcRenderer.removeListener('mpv:frame', handler);
  },
  onEvent: (cb) => {
    const handler = (_event, ev) => cb(ev);
    ipcRenderer.on('mpv:event', handler);
    return () => ipcRenderer.removeListener('mpv:event', handler);
  },
  onTracks: (cb) => {
    const handler = (_event, tracks) => cb(tracks);
    ipcRenderer.on('mpv:tracks', handler);
    return () => ipcRenderer.removeListener('mpv:tracks', handler);
  }
});

contextBridge.exposeInMainWorld('electronUpdater', {
  checkForUpdates: () => ipcRenderer.invoke('update:check'),
  downloadUpdate: () => ipcRenderer.invoke('update:download'),
  installUpdate: () => ipcRenderer.invoke('update:install'),
  getStatus: () => ipcRenderer.invoke('update:status'),
  dismissNotification: () => ipcRenderer.invoke('update:dismiss'),
  openExternalUrl: (url) => ipcRenderer.invoke('app:open-external', url),
  onProgress: (cb) => {
    const handler = (_event, event) => cb(event);
    ipcRenderer.on('update:progress', handler);
    return () => ipcRenderer.removeListener('update:progress', handler);
  }
});
