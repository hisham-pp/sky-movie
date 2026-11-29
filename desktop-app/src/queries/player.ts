import { apiFetch } from './client';
import type {
  LastWatchedInfo,
  MpvEvent,
  MpvOpenRequest,
  MpvTrack,
  PlayMediaResult,
  WatchHistoryItem,
  WatchProgressUpdate
} from '@/types';

export async function playMedia(mediaFileId: number): Promise<PlayMediaResult> {
  return apiFetch<PlayMediaResult>(`/api/media/${mediaFileId}/play`);
}

export async function openMediaExternally(mediaFileId: number): Promise<void> {
  await apiFetch(`/api/media/${mediaFileId}/external`, { method: 'POST' });
}

export async function updateWatchProgress(update: WatchProgressUpdate): Promise<void> {
  await apiFetch('/api/watch/progress', {
    method: 'POST',
    body: JSON.stringify(update)
  });
}

export async function getLastWatched(): Promise<LastWatchedInfo | null> {
  return apiFetch<LastWatchedInfo | null>('/api/watch/last');
}

export async function getWatchHistory(): Promise<WatchHistoryItem[]> {
  return apiFetch<WatchHistoryItem[]>('/api/watch/history');
}

export async function clearWatchHistory(): Promise<void> {
  await apiFetch('/api/watch/history', { method: 'DELETE' });
}

export async function deleteWatchHistoryItem(mediaFileId: number): Promise<void> {
  await apiFetch(`/api/watch/history/${mediaFileId}`, { method: 'DELETE' });
}

interface ElectronMpvBridge {
  isAvailable(): Promise<boolean>;
  open(req: MpvOpenRequest): Promise<void>;
  close(): Promise<void>;
  play(): Promise<void>;
  pause(): Promise<void>;
  seek(s: number): Promise<void>;
  setVolume(v: number): Promise<void>;
  setAudioTrack(id: number): Promise<void>;
  setSubTrack(id: number): Promise<void>;
  setSpeed(s: number): Promise<void>;
  setRenderSize(w: number, h: number): Promise<void>;
  setSubFile(p: string): Promise<void>;
  setAudioFilter(f: string): Promise<void>;
  onFrame(cb: (rgba: Uint8Array, width: number, height: number) => void): () => void;
  onEvent(cb: (ev: MpvEvent) => void): () => void;
  onTracks(cb: (tracks: MpvTrack[]) => void): () => void;
}

function getElectronMpv(): ElectronMpvBridge | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { electronMpv?: ElectronMpvBridge }).electronMpv;
}

export async function mpvIsAvailable(): Promise<boolean> {
  return (await getElectronMpv()?.isAvailable()) ?? false;
}
export async function mpvOpen(req: MpvOpenRequest): Promise<void> {
  await getElectronMpv()?.open(req);
}
export async function mpvClose(): Promise<void> {
  await getElectronMpv()?.close();
}
export async function mpvPlay(): Promise<void> {
  await getElectronMpv()?.play();
}
export async function mpvPause(): Promise<void> {
  await getElectronMpv()?.pause();
}
export async function mpvSeek(s: number): Promise<void> {
  await getElectronMpv()?.seek(s);
}
export async function mpvSetVolume(v: number): Promise<void> {
  await getElectronMpv()?.setVolume(v);
}
export async function mpvSetAudioTrack(id: number): Promise<void> {
  await getElectronMpv()?.setAudioTrack(id);
}
export async function mpvSetSubTrack(id: number): Promise<void> {
  await getElectronMpv()?.setSubTrack(id);
}
export async function mpvSetSpeed(s: number): Promise<void> {
  await getElectronMpv()?.setSpeed(s);
}
export async function mpvSetRenderSize(w: number, h: number): Promise<void> {
  await getElectronMpv()?.setRenderSize(w, h);
}
export async function mpvSetSubFile(p: string): Promise<void> {
  await getElectronMpv()?.setSubFile(p);
}
export async function mpvSetAudioFilter(f: string): Promise<void> {
  await getElectronMpv()?.setAudioFilter(f);
}
export function onMpvFrame(cb: (rgba: Uint8Array, width: number, height: number) => void): () => void {
  return getElectronMpv()?.onFrame(cb) ?? (() => {});
}
export function onMpvEvent(cb: (ev: MpvEvent) => void): () => void {
  return getElectronMpv()?.onEvent(cb) ?? (() => {});
}
export function onMpvTracks(cb: (tracks: MpvTrack[]) => void): () => void {
  return getElectronMpv()?.onTracks(cb) ?? (() => {});
}
