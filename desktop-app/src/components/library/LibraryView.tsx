'use client';

import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import type {
  Episode,
  MediaFile,
  Movie,
  MovieMetadataSearchResult,
  PlayMediaResult,
  Playlist,
  PlaylistItem,
  ScanResult,
  TvMetadataSearchResult,
  TvShow
} from '@shared/ipc';
import type { ViewMode } from '../../types';
import { BrowseMoviesPage } from './BrowseMoviesPage';
import { BrowseTvShowsPage } from './BrowseTvShowsPage';
import { BrowsePlaylistsPage } from './BrowsePlaylistsPage';
import { CreatePlaylistModal } from '../playlist/CreatePlaylistModal';
import { EditPlaylistModal } from '../playlist/EditPlaylistModal';

const MovieDetailPage = dynamic(
  () => import('./MovieDetailPage').then((module) => module.MovieDetailPage),
);
const SeriesDetailPage = dynamic(
  () => import('./SeriesDetailPage').then((module) => module.SeriesDetailPage),
);
const PlaylistDetailPage = dynamic(
  () => import('../playlist/PlaylistDetailPage').then((module) => module.PlaylistDetailPage),
);

type MetadataResult = MovieMetadataSearchResult | TvMetadataSearchResult;

export function LibraryView({
  view,
  showDetailView,
  movies,
  shows,
  selectedTitle,
  selectedMovie,
  selectedShow,
  selectedEpisodes,
  selectedFiles,
  metadataQuery,
  metadataResults,
  busy,
  player,
  lastScan,
  playlists,
  onSelectMovie,
  onSelectShow,
  onViewMovieDetails,
  onViewShowDetails,
  onBackToLibrary,
  onMetadataQueryChange,
  onSearchMetadata,
  onApplyMetadata,
  onPlay,
  onOpenExternal,
  onDeleteFile,
  onShowInFolder,
  onAddToPlaylist,
  selectedPlaylist,
  playlistItems,
  onSelectPlaylist,
  onCreatePlaylist,
  onUpdatePlaylist,
  onDeletePlaylist,
  onRemoveFromPlaylist,
  onReorderPlaylistItem,
  onPlayAllPlaylist,
  onToggleFavorite
}: {
  view: Exclude<ViewMode, 'settings' | 'scan'>;
  showDetailView: boolean;
  movies: Movie[];
  shows: TvShow[];
  selectedTitle: string;
  selectedMovie: Movie | null;
  selectedShow: TvShow | null;
  selectedEpisodes: Episode[];
  selectedFiles: MediaFile[];
  metadataQuery: string;
  metadataResults: MetadataResult[];
  busy: boolean;
  player: PlayMediaResult | null;
  lastScan: ScanResult | null;
  playlists: Playlist[];
  onSelectMovie(movie: Movie): void;
  onSelectShow(show: TvShow): void;
  onViewMovieDetails(movie: Movie): void;
  onViewShowDetails(show: TvShow): void;
  onBackToLibrary(): void;
  onMetadataQueryChange(value: string): void;
  onSearchMetadata(): void;
  onApplyMetadata(result: MetadataResult): void;
  onPlay(file: MediaFile): void;
  onOpenExternal(mediaFileId: number): void;
  onDeleteFile(file: MediaFile): void;
  onShowInFolder(file: MediaFile): void;
  onAddToPlaylist(playlistId: number, mediaKind: 'movie' | 'show', itemId: number): void;
  selectedPlaylist: Playlist | null;
  playlistItems: PlaylistItem[];
  onSelectPlaylist(playlist: Playlist | null): void;
  onCreatePlaylist(name: string, description?: string): void;
  onUpdatePlaylist(id: number, name?: string, description?: string): void;
  onDeletePlaylist(id: number): void;
  onRemoveFromPlaylist(playlistId: number, itemId: number): void;
  onReorderPlaylistItem(playlistId: number, itemId: number, newSortOrder: number): void;
  onPlayAllPlaylist(): void;
  onToggleFavorite(mediaKind: 'movie' | 'show', id: number, favorite: boolean): void;
}) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);

  const playingFile = player ? selectedFiles.find((file) => file.id === player.mediaFileId) : null;

  if (showDetailView) {
    if (view === 'movies') {
      if (selectedMovie) {
        return (
          <MovieDetailPage
            movie={selectedMovie}
            files={selectedFiles}
            metadataQuery={metadataQuery}
            metadataResults={metadataResults}
            busy={busy}
            player={player}
            playingFile={playingFile}
            playlists={playlists}
            onBack={onBackToLibrary}
            onMetadataQueryChange={onMetadataQueryChange}
            onSearchMetadata={onSearchMetadata}
            onApplyMetadata={onApplyMetadata}
            onPlay={onPlay}
            onOpenExternal={onOpenExternal}
            onDeleteFile={onDeleteFile}
            onShowInFolder={onShowInFolder}
            onAddToPlaylist={onAddToPlaylist}
            onToggleFavorite={onToggleFavorite}
          />
        );
      }
      return (
        <div className="flex h-full w-full items-center justify-center p-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
        </div>
      );
    }

    if (view === 'shows') {
      if (selectedShow) {
        return (
          <SeriesDetailPage
            show={selectedShow}
            episodes={selectedEpisodes}
            files={selectedFiles}
            metadataQuery={metadataQuery}
            metadataResults={metadataResults}
            busy={busy}
            player={player}
            playingFile={playingFile}
            playlists={playlists}
            onBack={onBackToLibrary}
            onMetadataQueryChange={onMetadataQueryChange}
            onSearchMetadata={onSearchMetadata}
            onApplyMetadata={onApplyMetadata}
            onPlay={onPlay}
            onOpenExternal={onOpenExternal}
            onDeleteFile={onDeleteFile}
            onShowInFolder={onShowInFolder}
            onAddToPlaylist={onAddToPlaylist}
            onToggleFavorite={onToggleFavorite}
          />
        );
      }
      return (
        <div className="flex h-full w-full items-center justify-center p-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
        </div>
      );
    }

    if (view === 'playlists') {
      if (selectedPlaylist) {
        return (
          <>
            <PlaylistDetailPage
              playlist={selectedPlaylist}
              items={playlistItems}
              busy={busy}
              movies={movies}
              shows={shows}
              onBack={() => {
                onSelectPlaylist(null);
                onBackToLibrary();
              }}
              onEdit={() => {
                setEditingPlaylist(selectedPlaylist);
                setShowEditModal(true);
              }}
              onDelete={() => onDeletePlaylist(selectedPlaylist.id)}
              onRemoveItem={(itemId: number) => onRemoveFromPlaylist(selectedPlaylist.id, itemId)}
              onReorderItem={onReorderPlaylistItem}
              onAddToPlaylist={onAddToPlaylist}
              onViewMovieDetails={onViewMovieDetails}
              onViewShowDetails={onViewShowDetails}
              onPlayAll={onPlayAllPlaylist}
            />
            {showEditModal && editingPlaylist && (
              <EditPlaylistModal
                playlist={editingPlaylist}
                onClose={() => {
                  setShowEditModal(false);
                  setEditingPlaylist(null);
                }}
                onUpdate={(id, name, description) => {
                  onUpdatePlaylist(id, name, description);
                  setShowEditModal(false);
                  setEditingPlaylist(null);
                }}
                busy={busy}
              />
            )}
          </>
        );
      }
      return (
        <div className="flex h-full w-full items-center justify-center p-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
        </div>
      );
    }
  }

  return (
    <>
      {view === 'movies' && (
        <BrowseMoviesPage
          movies={movies}
          selectedMovie={selectedMovie}
          player={player}
          onSelectMovie={onSelectMovie}
          onViewMovieDetails={onViewMovieDetails}
          onOpenExternal={onOpenExternal}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      {view === 'shows' && (
        <BrowseTvShowsPage
          shows={shows}
          selectedShow={selectedShow}
          player={player}
          onSelectShow={onSelectShow}
          onViewShowDetails={onViewShowDetails}
          onOpenExternal={onOpenExternal}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      {view === 'playlists' && (
        <BrowsePlaylistsPage
          playlists={playlists}
          selectedPlaylist={selectedPlaylist}
          onSelectPlaylist={onSelectPlaylist}
          onCreatePlaylist={onCreatePlaylist}
          showCreateModal={showCreateModal}
          setShowCreateModal={setShowCreateModal}
          busy={busy}
          player={player}
          onOpenExternal={onOpenExternal}
        />
      )}

      {showCreateModal && (
        <CreatePlaylistModal
          onClose={() => setShowCreateModal(false)}
          onCreate={(name, description) => {
            onCreatePlaylist(name, description);
            setShowCreateModal(false);
          }}
          busy={busy}
        />
      )}
    </>
  );
}
