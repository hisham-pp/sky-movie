const { app, net, shell } = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');

const RELEASES_URL = 'https://sky-movie-website.vercel.app/releases.json';
const CHECK_INTERVAL_MS = 60 * 60 * 1000;

const KIND_PREFERENCE = {
  windows: ['installer', 'nsis', 'exe'],
  macos: ['dmg', 'zip'],
  linux: ['appimage', 'deb', 'rpm', 'tar.gz']
};

class UpdateService {
  constructor(getMainWindow) {
    this.getMainWindow = getMainWindow;
    this.status = 'idle';
    this.checkInterval = null;
    this.lastNotifiedVersion = null;
    this.currentReleaseInfo = null;
    this.downloadedFilePath = null;
    this.downloadedVersion = null;
    this.loadLastNotifiedVersion();
    this.restoreDownloadedState();
  }

  getUpdatesDir() {
    return path.join(app.getPath('userData'), 'updates');
  }

  async restoreDownloadedState() {
    const updatesDir = this.getUpdatesDir();
    try {
      const manifestRaw = await fsp.readFile(path.join(updatesDir, 'update-info.json'), 'utf8');
      const manifest = JSON.parse(manifestRaw);
      const filePath = path.join(updatesDir, manifest.fileName);
      const stats = await fsp.stat(filePath);
      if (stats.size === manifest.size && this.compareVersions(manifest.version, app.getVersion()) > 0) {
        this.downloadedFilePath = filePath;
        this.downloadedVersion = manifest.version;
        this.status = 'downloaded';
        return;
      }
      await this.cleanupUpdatesDir();
    } catch {
      await this.cleanupUpdatesDir();
    }
  }

  async cleanupUpdatesDir() {
    try {
      const updatesDir = this.getUpdatesDir();
      const files = await fsp.readdir(updatesDir);
      await Promise.all(files.map((f) => fsp.rm(path.join(updatesDir, f), { force: true })));
    } catch {
      // Nothing to clean
    }
  }

  startPeriodicChecks() {
    if (this.checkInterval) return;
    this.checkForUpdates(true).catch(() => {});
    this.checkInterval = setInterval(() => {
      this.checkForUpdates(true).catch(() => {});
    }, CHECK_INTERVAL_MS);
  }

  stopPeriodicChecks() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
  }

  async checkForUpdates(silent = false) {
    this.status = 'checking';
    this.sendStatus();

    const currentVersion = app.getVersion();
    try {
      const releaseInfo = await this.fetchLatestRelease();
      if (!releaseInfo) {
        this.status = 'idle';
        this.sendStatus();
        return {
          hasUpdate: false,
          currentVersion,
          latestVersion: currentVersion,
          releaseInfo: null
        };
      }

      const hasUpdate = this.compareVersions(releaseInfo.version, currentVersion) > 0;
      this.currentReleaseInfo = releaseInfo;

      this.status = this.downloadedVersion === releaseInfo.version && this.downloadedFilePath ? 'downloaded' : 'idle';
      this.sendStatus();

      if (hasUpdate && !silent && releaseInfo.version !== this.lastNotifiedVersion) {
        this.notifyUpdateAvailable(releaseInfo);
        this.lastNotifiedVersion = releaseInfo.version;
        await this.saveLastNotifiedVersion();
      }

      return {
        hasUpdate,
        currentVersion,
        latestVersion: releaseInfo.version,
        releaseInfo: hasUpdate ? releaseInfo : null
      };
    } catch (error) {
      this.status = 'error';
      this.sendStatus();
      console.error('[UpdateService] Failed to check for updates:', error);
      return {
        hasUpdate: false,
        currentVersion,
        latestVersion: currentVersion,
        releaseInfo: null
      };
    }
  }

  async downloadUpdate() {
    if (!this.currentReleaseInfo) {
      throw new Error('No update available to download');
    }
    if (!this.currentReleaseInfo.directDownload || !this.currentReleaseInfo.downloadUrl) {
      throw new Error('No installable build for this platform — open the release page to download it manually.');
    }
    if (this.status === 'downloading') return;
    if (this.status === 'downloaded' && this.downloadedVersion === this.currentReleaseInfo.version) return;

    await this.cleanupUpdatesDir();
    this.downloadedFilePath = null;

    this.status = 'downloading';
    this.sendStatus();

    try {
      this.downloadedFilePath = await this.fetchUpdateFile(this.currentReleaseInfo);
      this.status = 'downloaded';
      this.sendStatus();
    } catch (error) {
      this.status = 'error';
      this.sendStatus();
      throw error;
    }
  }

  async installUpdate() {
    if (!this.downloadedFilePath) {
      throw new Error('No downloaded update to install');
    }

    this.status = 'installing';
    this.sendStatus();

    try {
      if (process.platform === 'win32') {
        const result = await shell.openPath(this.downloadedFilePath);
        if (result) {
          console.error('[UpdateService] Failed to open installer:', result);
        }
        setTimeout(() => app.quit(), 1500);
      } else {
        shell.showItemInFolder(this.downloadedFilePath);
      }
    } catch (error) {
      this.status = 'error';
      this.sendStatus();
      throw error;
    }
  }

  getStatus() {
    return this.status;
  }

  async dismissUpdateNotification() {
    if (this.currentReleaseInfo) {
      this.lastNotifiedVersion = this.currentReleaseInfo.version;
      await this.saveLastNotifiedVersion();
    }
  }

  selectArtifact(release, platform, arch) {
    const forArch = (release.artifacts || []).filter((a) => a.platform === platform && a.arch === arch);
    if (forArch.length === 0) return null;
    const prefs = KIND_PREFERENCE[platform] || [];
    for (const kind of prefs) {
      const hit = forArch.find((a) => String(a.kind || '').toLowerCase() === kind);
      if (hit) return hit;
    }
    return forArch[0];
  }

  fetchLatestRelease() {
    return new Promise((resolve, reject) => {
      const request = net.request(RELEASES_URL);

      request.on('response', (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`HTTP ${response.statusCode}`));
          return;
        }

        let data = '';
        response.on('data', (chunk) => {
          data += chunk;
        });

        response.on('end', () => {
          try {
            const json = JSON.parse(data);
            const platform = process.platform === 'win32' ? 'windows' : process.platform === 'darwin' ? 'macos' : 'linux';
            const arch = process.arch === 'x64' ? 'x64' : process.arch === 'arm64' ? 'arm64' : 'ia32';
            const releases = Array.isArray(json.releases) ? json.releases : [];
            const latestRelease = releases.find((r) => r.version === json.latestVersion) ?? releases[0];

            if (!latestRelease) {
              resolve(null);
              return;
            }

            const artifact = this.selectArtifact(latestRelease, platform, arch);
            const releasePageUrl =
              latestRelease.storageFolderUrl ??
              latestRelease.artifacts?.[0]?.webViewUrl ??
              '';

            resolve({
              version: latestRelease.version,
              releasedAt: latestRelease.releasedAt,
              notes: latestRelease.notes,
              changes: Array.isArray(latestRelease.changes) ? latestRelease.changes : [],
              downloadUrl: artifact?.downloadUrl ?? '',
              webViewUrl: artifact?.webViewUrl ?? releasePageUrl,
              size: artifact?.size ?? 0,
              directDownload: Boolean(artifact)
            });
          } catch (error) {
            reject(error);
          }
        });
      });

      request.on('error', reject);
      request.end();
    });
  }

  async fetchUpdateFile(releaseInfo) {
    const updatesDir = this.getUpdatesDir();
    await fsp.mkdir(updatesDir, { recursive: true });

    const urlParts = releaseInfo.downloadUrl.split('/');
    const fileName = urlParts.length > 0 ? urlParts[urlParts.length - 1] : 'update.exe';
    const filePath = path.join(updatesDir, fileName);
    const partialPath = `${filePath}.partial`;

    return new Promise((resolve, reject) => {
      const request = net.request({ url: releaseInfo.downloadUrl, redirect: 'follow' });
      const fileStream = fs.createWriteStream(partialPath);
      let bytesDownloaded = 0;
      let contentLength = 0;
      let settled = false;

      const fail = (error) => {
        if (settled) return;
        settled = true;
        fileStream.destroy();
        fs.unlink(partialPath, () => {});
        reject(error);
      };

      fileStream.on('finish', () => {
        if (settled) return;
        const shortOf = [contentLength, releaseInfo.size].find((n) => n > 0 && n !== bytesDownloaded);
        if (shortOf !== undefined) {
          fail(new Error(`Update download incomplete: got ${bytesDownloaded} bytes, expected ${shortOf}`));
          return;
        }
        settled = true;
        (async () => {
          await fsp.rename(partialPath, filePath);
          await fsp.writeFile(
            path.join(updatesDir, 'update-info.json'),
            JSON.stringify({ version: releaseInfo.version, fileName, size: bytesDownloaded }),
            'utf8'
          );
          this.downloadedVersion = releaseInfo.version;
          return filePath;
        })().then(resolve, reject);
      });

      fileStream.on('error', fail);
      request.on('redirect', () => request.followRedirect());

      request.on('response', (response) => {
        if (response.statusCode !== 200) {
          fail(new Error(`HTTP ${response.statusCode}`));
          return;
        }

        const lengthHeader = response.headers['content-length'];
        contentLength = parseInt(Array.isArray(lengthHeader) ? lengthHeader[0] : (lengthHeader || '0'), 10) || 0;
        const totalBytes = contentLength > 0 ? contentLength : releaseInfo.size;

        response.on('data', (chunk) => {
          bytesDownloaded += chunk.length;
          fileStream.write(chunk);
          this.sendProgress({
            bytesDownloaded,
            totalBytes,
            percentage: totalBytes > 0 ? (bytesDownloaded / totalBytes) * 100 : 0
          });
        });

        response.on('end', () => fileStream.end());
        response.on('error', fail);
      });

      request.on('error', fail);
      request.end();
    });
  }

  notifyUpdateAvailable(releaseInfo) {
    const win = this.getMainWindow();
    if (!win || win.isDestroyed()) return;
    win.webContents.send('update:progress', {
      type: 'update-available',
      version: releaseInfo.version,
      notes: releaseInfo.notes
    });
  }

  sendStatus() {
    const win = this.getMainWindow();
    if (!win || win.isDestroyed()) return;
    win.webContents.send('update:progress', {
      type: 'status',
      status: this.status
    });
  }

  sendProgress(progress) {
    const win = this.getMainWindow();
    if (!win || win.isDestroyed()) return;
    win.webContents.send('update:progress', {
      type: 'download-progress',
      ...progress
    });
  }

  compareVersions(v1, v2) {
    const parts1 = String(v1 || '').replace(/^v/i, '').split('.').map(Number);
    const parts2 = String(v2 || '').replace(/^v/i, '').split('.').map(Number);

    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  }

  async loadLastNotifiedVersion() {
    try {
      const filePath = path.join(app.getPath('userData'), 'last-notified-version.txt');
      this.lastNotifiedVersion = (await fsp.readFile(filePath, 'utf8')).trim();
    } catch {
      this.lastNotifiedVersion = null;
    }
  }

  async saveLastNotifiedVersion() {
    if (!this.lastNotifiedVersion) return;
    try {
      const filePath = path.join(app.getPath('userData'), 'last-notified-version.txt');
      await fsp.writeFile(filePath, this.lastNotifiedVersion, 'utf8');
    } catch {
      // ignore
    }
  }
}

module.exports = { UpdateService };
