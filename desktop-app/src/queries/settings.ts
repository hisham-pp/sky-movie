import { apiFetch } from './client';
import type {
  AppSettings,
  BackupResult,
  ClearLocalDataResult,
  SyncRequest,
  SyncResult,
  UpdateCheckResult,
  UpdateProgressEvent,
  UpdateStatus,
  YouTubeProgressEvent
} from '@/types';

export async function getSettings(): Promise<AppSettings> {
  return apiFetch<AppSettings>('/api/settings');
}

export async function updateSettings(settings: Partial<AppSettings>): Promise<AppSettings> {
  return apiFetch<AppSettings>('/api/settings', {
    method: 'PATCH',
    body: JSON.stringify(settings)
  });
}

export async function clearLocalLibraryData(): Promise<ClearLocalDataResult> {
  return apiFetch<ClearLocalDataResult>('/api/maintenance/clear', { method: 'POST' });
}

export async function createBackup(destinationPath?: string): Promise<BackupResult | null> {
  return apiFetch<BackupResult>('/api/backup/create', {
    method: 'POST',
    body: JSON.stringify({ destinationPath })
  });
}

export async function restoreBackup(path?: string): Promise<BackupResult | null> {
  return apiFetch<BackupResult>('/api/backup/restore', {
    method: 'POST',
    body: JSON.stringify({ path })
  });
}

export async function exportLibrary(request?: SyncRequest): Promise<SyncResult | null> {
  return apiFetch<SyncResult>('/api/sync/export', {
    method: 'POST',
    body: JSON.stringify(request ?? {})
  });
}

export async function importLibrary(path?: string): Promise<SyncResult | null> {
  return apiFetch<SyncResult>('/api/sync/import', {
    method: 'POST',
    body: JSON.stringify({ path })
  });
}

export async function syncLibrary(request: SyncRequest): Promise<SyncResult | null> {
  return apiFetch<SyncResult>('/api/sync/sync', {
    method: 'POST',
    body: JSON.stringify(request)
  });
}

interface ElectronUpdaterBridge {
  checkForUpdates(): Promise<UpdateCheckResult>;
  downloadUpdate(): Promise<void>;
  installUpdate(): Promise<void>;
  getStatus(): Promise<UpdateStatus>;
  dismissNotification(): Promise<void>;
  openExternalUrl(url: string): Promise<void>;
  onProgress(cb: (event: UpdateProgressEvent) => void): () => void;
}

function getElectronUpdater(): ElectronUpdaterBridge | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { electronUpdater?: ElectronUpdaterBridge }).electronUpdater;
}

export async function checkForUpdates(): Promise<UpdateCheckResult> {
  const updater = getElectronUpdater();
  if (updater) return updater.checkForUpdates();

  return {
    hasUpdate: false,
    currentVersion: '1.0.3',
    latestVersion: '1.0.3',
    releaseInfo: null
  };
}
export async function downloadUpdate(): Promise<void> {
  await getElectronUpdater()?.downloadUpdate();
}
export async function installUpdate(): Promise<void> {
  await getElectronUpdater()?.installUpdate();
}
export async function getUpdateStatus(): Promise<UpdateStatus> {
  return (await getElectronUpdater()?.getStatus()) ?? 'idle';
}
export async function dismissUpdateNotification(): Promise<void> {
  await getElectronUpdater()?.dismissNotification();
}
export function onUpdateProgress(cb: (event: UpdateProgressEvent) => void): () => void {
  return getElectronUpdater()?.onProgress(cb) ?? (() => {});
}

export async function openExternalUrl(url: string): Promise<void> {
  const updater = getElectronUpdater();
  if (updater) {
    await updater.openExternalUrl(url);
    return;
  }
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export async function downloadYouTubeVideo(_req: { url: string; folderPath: string }): Promise<void> {}
export function onYouTubeDownloadProgress(_cb: (event: YouTubeProgressEvent) => void): () => void {
  return () => {};
}
