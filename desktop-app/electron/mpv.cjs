const { app } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');

const TIER_CONFIG = {
  low: { maxWidth: 1280, maxHeight: 720 },
  mid: { maxWidth: 1920, maxHeight: 1080 },
  high: { maxWidth: 2560, maxHeight: 1440 }
};

function detectTier() {
  const cores = os.cpus().length;
  const ramGB = os.totalmem() / 1024 ** 3;
  if (cores <= 4) return TIER_CONFIG.low;
  if (cores <= 8 || ramGB < 16) return TIER_CONFIG.mid;
  return TIER_CONFIG.high;
}

const TIER_CFG = detectTier();

class MpvService {
  constructor() {
    this.addon = null;
    this.addonLoaded = false;
    this.session = null;
    this.closing = false;
    this.loadAddon();
  }

  get isAvailable() {
    return this.addonLoaded && this.addon !== null;
  }

  resolveAddonPath() {
    if (app.isPackaged) {
      return path.join(process.resourcesPath, 'mpv', 'mpv_player.node');
    }
    const resPath = path.join(__dirname, '../resources/mpv/mpv_player.node');
    if (fs.existsSync(resPath)) return resPath;
    return path.join(__dirname, '../native/mpv-player/build/Release/mpv_player.node');
  }

  loadAddon() {
    try {
      const addonPath = this.resolveAddonPath();
      if (!fs.existsSync(addonPath)) {
        console.warn('[MpvService] Addon not found at:', addonPath);
        return;
      }
      const addonDir = path.dirname(addonPath);
      if (process.platform === 'win32' && !String(process.env.PATH || '').includes(addonDir)) {
        process.env.PATH = `${addonDir};${process.env.PATH || ''}`;
      }
      this.addon = require(addonPath);
      this.addonLoaded = true;
      console.log('[MpvService] Addon loaded OK from:', addonPath);
    } catch (err) {
      console.warn('[MpvService] Addon not available — fallback to Artplayer:', err);
      this.addonLoaded = false;
    }
  }

  openFile(filePath, webContents, renderWidth = 1280, renderHeight = 720) {
    if (!this.addon) throw new Error('libmpv addon not loaded');
    if (this.closing) {
      console.warn('[MpvService] openFile called while closing — ignoring');
      return;
    }

    const w = Math.min(renderWidth || 1280, TIER_CFG.maxWidth);
    const h = Math.min(renderHeight || 720, TIER_CFG.maxHeight);

    this.closeSession();

    const wcDestroyedHandler = () => this.closeSession();
    const wcStartNavHandler = (_e, _url, isSameDocument) => {
      if (!isSameDocument) this.closeSession();
    };
    const wcRenderGoneHandler = () => this.closeSession();

    webContents.once('destroyed', wcDestroyedHandler);
    webContents.on('did-start-navigation', wcStartNavHandler);
    webContents.on('render-process-gone', wcRenderGoneHandler);

    const session = {
      player: null,
      webContents,
      width: w,
      height: h,
      lastSendMs: 0,
      wcDestroyedHandler,
      wcStartNavHandler,
      wcRenderGoneHandler
    };
    this.session = session;

    const player = new this.addon.MpvPlayer({
      width: w,
      height: h,
      onEvent: (ev) => this.onMpvEvent(ev, webContents),
      onFrameReady: (buf, fw, fh) => this.onFrameReceived(buf, fw, fh)
    });

    session.player = player;

    player.setProperty('cache', 'yes');
    player.setProperty('demuxer-max-bytes', 500 * 1024 * 1024);
    player.setProperty('demuxer-max-back-bytes', 100 * 1024 * 1024);
    player.setProperty('cache-secs', 600);
    player.setProperty('hwdec', 'auto-safe');
    player.setProperty('profile', 'fast');

    player.loadFile(filePath);
  }

  closeSession() {
    if (!this.session) return;
    const s = this.session;
    this.session = null;

    if (!s.webContents.isDestroyed()) {
      s.webContents.off('destroyed', s.wcDestroyedHandler);
      s.webContents.off('did-start-navigation', s.wcStartNavHandler);
      s.webContents.off('render-process-gone', s.wcRenderGoneHandler);
    }

    this.closing = true;
    try {
      s.player?.destroy();
    } finally {
      this.closing = false;
    }
  }

  play() { this.session?.player.play(); }
  pause() { this.session?.player.pause(); }
  stop() { this.session?.player.stop(); }
  seek(seconds) { this.session?.player.seek(seconds); }
  setVolume(pct) { this.session?.player.setVolume(pct); }
  setAudioTrack(id) { this.session?.player.setAudioTrack(id); }
  setSubTrack(id) { this.session?.player.setSubTrack(id); }
  setSpeed(speed) { this.session?.player.setSpeed(speed); }

  setRenderSize(width, height) {
    if (!this.session) return;
    const w = Math.min(width, TIER_CFG.maxWidth);
    const h = Math.min(height, TIER_CFG.maxHeight);
    if (w === this.session.width && h === this.session.height) return;
    this.session.width = w;
    this.session.height = h;
    this.session.player.resize(w, h);
  }

  setSubFile(subPath) {
    this.session?.player.setProperty('sub-file', subPath);
  }

  setAudioFilter(filter) {
    this.session?.player.setProperty('af', filter);
  }

  onFrameReceived(rgba, width, height) {
    const s = this.session;
    if (!s || s.webContents.isDestroyed()) return;

    const now = Date.now();
    if (now - s.lastSendMs < 33) return;
    s.lastSendMs = now;

    try {
      s.webContents.send('mpv:frame', rgba, width, height);
    } catch {
      // ignore if renderer is closing
    }
  }

  onMpvEvent(ev, wc) {
    if (wc.isDestroyed()) return;
    if (ev.type === 'property') {
      wc.send('mpv:event', ev);
      if (ev.name === 'track-list') {
        this.sendTrackList(wc);
      }
    } else {
      wc.send('mpv:event', ev);
    }
  }

  sendTrackList(wc) {
    if (!this.session) return;
    try {
      const raw = this.session.player.getProperty('track-list/count');
      if (raw === null) return;
      const count = Number(raw);
      const tracks = [];
      for (let i = 0; i < count; i++) {
        const type = this.session.player.getProperty(`track-list/${i}/type`);
        const id = this.session.player.getProperty(`track-list/${i}/id`);
        const title = this.session.player.getProperty(`track-list/${i}/title`);
        const lang = this.session.player.getProperty(`track-list/${i}/lang`);
        const codec = this.session.player.getProperty(`track-list/${i}/codec`);
        const def = this.session.player.getProperty(`track-list/${i}/default`);
        const sel = this.session.player.getProperty(`track-list/${i}/selected`);
        if (type === 'audio' || type === 'sub') {
          tracks.push({
            id: Number(id),
            type,
            title: title?.toString(),
            lang: lang?.toString(),
            codec: codec?.toString(),
            default: Boolean(def),
            selected: Boolean(sel)
          });
        }
      }
      wc.send('mpv:tracks', tracks);
    } catch {
      // ignore before file is loaded
    }
  }
}

module.exports = new MpvService();
