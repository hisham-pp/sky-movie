import * as torrentApi from '@/queries/torrents';
import { trackSpecialEvent } from 'pulse-analytics-sdk';
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AddMagnetRequest,
  TorrentGlobalStats,
  TorrentInfo,
  TorrentProgressEvent,
  TorrentSearchRequest,
  TorrentSearchResult,
  TorrentSettings,
  TorrentStatus,
} from '@shared/ipc';


// ── Active downloads hook ──────────────────────────────────────────────────

export function useTorrentDownloads() {
  const [torrents, setTorrents] = useState<TorrentInfo[]>([]);
  const [stats, setStats] = useState<TorrentGlobalStats>({ downloadSpeed: 0, uploadSpeed: 0, activeTorrents: 0, totalTorrents: 0 });
  const [loading, setLoading] = useState(true);
  const completedEventSent = useRef(new Set<string>());
  const knownStatuses = useRef(new Map<string, TorrentStatus>());

  const refresh = useCallback(async () => {
    const [list, globalStats] = await Promise.all([
      torrentApi.torrentList(),
      torrentApi.torrentStats(),
    ]);
    for (const torrent of list) {
      const previousStatus = knownStatuses.current.get(torrent.id);
      if (torrent.status === 'completed' && previousStatus && previousStatus !== 'completed') {
        if (!completedEventSent.current.has(torrent.id)) {
          completedEventSent.current.add(torrent.id);
          trackSpecialEvent('download_completed', { download_kind: 'torrent' });
        }
      } else if (torrent.status !== 'completed') {
        completedEventSent.current.delete(torrent.id);
      }
      knownStatuses.current.set(torrent.id, torrent.status);
    }
    setTorrents(list);
    setStats(globalStats);
  }, []);

  useEffect(() => {
    setLoading(true);
    refresh().finally(() => setLoading(false));

    const unsub = torrentApi.onTorrentProgress((ev: TorrentProgressEvent) => {
      const previousStatus = knownStatuses.current.get(ev.id);
      if (ev.status === 'completed' && previousStatus !== 'completed') {
        if (!completedEventSent.current.has(ev.id)) {
          completedEventSent.current.add(ev.id);
          trackSpecialEvent('download_completed', { download_kind: 'torrent' });
        }
      } else {
        completedEventSent.current.delete(ev.id);
      }
      knownStatuses.current.set(ev.id, ev.status);

      setTorrents((prev) =>
        prev.map((t) =>
          t.id === ev.id
            ? {
                ...t,
                progress:      ev.progress,
                downloadSpeed: ev.downloadSpeed,
                uploadSpeed:   ev.uploadSpeed,
                downloaded:    ev.downloaded,
                uploaded:      ev.uploaded,
                numPeers:      ev.numPeers,
                numSeeds:      ev.numSeeds,
                eta:           ev.eta,
                ratio:         ev.ratio,
                status:        ev.status,
              }
            : t
        )
      );
    });

    const pollId = setInterval(refresh, 5_000);

    return () => {
      unsub();
      clearInterval(pollId);
    };
  }, [refresh]);

  const pause         = useCallback((id: string) => torrentApi.torrentPause(id).then(refresh), [refresh]);
  const resume        = useCallback((id: string) => torrentApi.torrentResume(id).then(refresh), [refresh]);
  const remove        = useCallback((id: string) => torrentApi.torrentRemove(id).then(refresh), [refresh]);
  const deleteFiles   = useCallback((id: string) => torrentApi.torrentDeleteFiles(id).then(refresh), [refresh]);
  const openFolder    = useCallback((id: string) => torrentApi.torrentOpenFolder(id), []);
  const recheck       = useCallback((id: string) => torrentApi.torrentRecheck(id).then(refresh), [refresh]);
  const addMagnet     = useCallback(async (req: AddMagnetRequest) => {
    const info = await torrentApi.torrentAddMagnet(req);
    if (info.status !== 'paused' && info.status !== 'completed' && info.status !== 'error') {
      trackSpecialEvent('download_started', { download_kind: 'torrent' });
    }
    knownStatuses.current.set(info.id, info.status);
    await refresh();
    return info;
  }, [refresh]);

  return { torrents, stats, loading, refresh, pause, resume, remove, deleteFiles, openFolder, recheck, addMagnet };
}

// ── Search hook ────────────────────────────────────────────────────────────

export function useTorrentSearch() {
  const [results, setResults] = useState<TorrentSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback((req: TorrentSearchRequest) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (!req.query.trim()) { setResults([]); return; }
      setLoading(true);
      setError(null);
      try {
        const res = await torrentApi.torrentSearch(req);
        setResults(res);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Search failed');
      } finally {
        setLoading(false);
      }
    }, 400);
  }, []);

  return { results, loading, error, search };
}

// ── Settings hook ──────────────────────────────────────────────────────────

export function useTorrentSettings() {
  const [settings, setSettings] = useState<TorrentSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    torrentApi.torrentGetSettings().then(setSettings);
  }, []);

  const update = useCallback(async (patch: Partial<TorrentSettings>) => {
    setSaving(true);
    try {
      const updated = await torrentApi.torrentUpdateSettings(patch);
      setSettings(updated);
    } finally {
      setSaving(false);
    }
  }, []);

  return { settings, saving, update };
}
