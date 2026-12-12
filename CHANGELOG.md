# Changelog

All notable changes to Sky Movie will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-12

### Other

- Add folder selection dialog, pagination for playlists, and MPV fixes (#84) (Hisham)

## [1.1.1] - 2026-12-12

### Added

- add MPV fallback handling and streamline build process (Hisham)
- integrate native MPV player with libmpv build pipeline (Hisham)

### Fixed

- correct navigation routes and improve search query handling (Hisham)

## [1.1.0] - 2026-12-12

### Added

- overlay media titles and years on recommendation cards (Hisham)
- optimize component loading and improve query handling (Hisham)

### Other

- style(desktop-app): refine glass-select icon alignment and spacing (Hisham)
- style(desktop-app): refine search modal animations and backdrop effects (Hisham)
- style(desktop-app): improve focus visibility in toolbar controls (Hisham)
- chore(desktop-app): remove electron-vite and unused build dependencies (Hisham)
- docs: standardize product descriptions and remove local-first terminology (Hisham)

## [1.0.6] - 2026-12-12

### Added

- integrate special event tracking across downloads and playback (Hisham)
- add error handling and display for failed downloads (Hisham)
- integrate Pulse Analytics SDK and special events (Hisham)

### Other

- chore(desktop-app): reorganize devDependencies and add webtorrent (Hisham)
- chore(desktop-app): add pulse-analytics-sdk and reorganize dependencies (Hisham)
- perf(mpv-player): enable hardware decoding and bound frame delivery queue (Hisham)
- chore(website): update pulse-analytics-sdk to ^0.3.2 (Hisham)

## [1.0.5] - 2026-12-05

### Changed

- Minor updates and improvements

## [1.0.4] - 2026-12-05

### Fixed

- restore Electron update checker and auto-publish workflow (Hisham)

## [1.0.3] - 2026-11-29

### Added

- restore native libmpv playback via Electron IPC (Hisham)

## [1.0.2] - 2026-11-29

### Changed

- publish desktop 1.0.1 on website (Hisham)

### Fixed

- hoist pnpm packages and remove .pnpm in standalone build (Hisham)
- prune nested node-datachannel devDependencies after dereferencing symlinks (Hisham)
- include standalone node_modules and dereference symlinks for electron-builder (Hisham)

### Other

- perf(build): prune build-only tools and foreign binaries from standalone (Hisham)

## [1.0.1] - 2026-11-28

### Fixed

- update pnpm-lock.yaml after moving deps to devDependencies (Hisham)
- fix Next.js+Electron build pipeline for v1.0.0 release (Hisham)

## [1.0.0] - 2026-11-28

### Other

- Enhance UI animations, add new components, and improve configurations (#83) (Hisham)

## [0.11.2] - 2026-11-15

### Changed

- optimize SQLite caching, statement compilation, tile memoization, and GPU compositing (Hisham)

## [0.11.1] - 2026-11-15

### Other

- ci(release): use default GITHUB_TOKEN for release creation and non-fatal push (Hisham)
- ci(release): use default github.token for checkout and artifact download (Hisham)
- ci(release): allow release job to run when using from_run_id without build jobs (Hisham)
- ci(release): make checkout and push fallback to github.token and allow publishing from existing run_id (Hisham)
- docs(env): add .env.example templates for all environment types (Hisham)

## [0.11.0] - 2026-11-15

### Added

- move banner content down and upscale backdrops with HD resolution and GPU sharpening (#82) (Hisham)
- hide YouTube video download button and modal from movies browse page (#80) (Hisham)
- increase top clearance for settings sidebar and content to clear floating navbar (#78) (Hisham)
- move playlists header down and redesign watch history with premium glass styling (#77) (Hisham)
- add Pitch Black OLED theme as default and make floating pill theme-reactive (#76) (Hisham)
- fix vertical and concentric alignments of last watched pill (#75) (Hisham)
- redesign scanner page with proper navbar clearance, premium glass layout, and light crystal blur (#74) (Hisham)
- tune liquid glass top bar with reduced blur amount and increased feather height (#73) (Hisham)
- set YouTube player engine as default when installed (#72) (Hisham)
- redesign play again / continue play pill with gaussian blur halo and internal close button (#71) (Hisham)
- add feathered progressive gaussian blur to top bar (#70) (Hisham)
- add delete option for each watch history entry (#68) (Hisham)
- align playlists, history, torrents, scan, and settings design with movie library (#67) (Hisham)
- add Relations and Recommendations to movie and series detail pages (#66) (Hisham)
- implement comprehensive SEO optimization and Google Search Console verification (Hisham)

### Fixed

- restore hero banner backdrop rendering and cross-fade (#81) (Hisham)
- resolve tooltip overlap and remove native tooltip on continue play pill (#79) (Hisham)
- add smooth cross-fade transition when changing banner image (#69) (Hisham)
- enable multiplatform release builds and fix macOS DMG packaging (#65) (Hisham)
- ensure search modal input reliably receives focus (#64) (Hisham)
- restore detail pages on page refresh for movies, shows, and playlists (#63) (Hisham)

### Other

- docs: add release guide and document release steps (#62) (Hisham)

## [0.10.11] - 2026-09-06

### Fixed

- add missing chooseSubtitleFile to preload API (Hisham)

## [0.10.10] - 2026-08-26

### Added

- add import subtitle option and load subtitles from subfolders (Hisham)
- optimize video player performance using raw buffer and WebGL (Hisham)

## [0.10.9] - 2026-08-21

### Added

- hide sidebar by default (Hisham)

### Changed

- combine library and data settings into a single tab (Hisham)

### Fixed

- preserve watch history after media file deletion (Hisham)

## [0.10.8] - 2026-08-18

### Fixed

- resolve UI type mismatch for folder dropdown and update IPC (Hisham)

## [0.10.7] - 2026-08-15

### Added

- integrate YouTube video download functionality and update database schema (Hisham)

### Fixed

- resolve sqliteTable deprecation warnings (Hisham)

### Other

- docs: update README to include features and screenshots sections (Hisham)

## [0.10.6] - 2026-08-13

### Added

- add TMDB API v4 Read Access Token support via GitHub Secrets (Hisham)
- add search on google option to media options menu (Hisham)

### Other

- UI: Reduce opacity of media options menu (Hisham)
- Remove item count from movie and series detail views (Hisham)
- Fix modal alignments and horizontal scrolling issue (Hisham)

## [0.10.5] - 2026-08-11

### Added

- enhance package:all script to refresh release manifest if configured (Hisham)

### Fixed

- configure mpv cache and hwdec to prevent playback freezing (Hisham)

### Other

- UI redesign and stability improvements (Hisham)

## [0.10.4] - 2026-08-09

### Added

- remove section title for files in movie detail view (Hisham)

## [0.10.3] - 2026-08-09

### Added

- modify selectMovie and selectShow to support manual playback control (Hisham)

## [0.10.2] - 2026-08-09

### Added

- update fullscreen handling in FloatingPlayer and MpvPlayer components (Hisham)
- enhance expand/collapse functionality and improve controls (Hisham)

### Other

- style(settings): increase settings nav header top padding (Hisham)

## [0.10.1] - 2026-08-09

### Added

- improve drag handling and video player styling (Hisham)
- integrate MpvPlayer and implement playback controls (Hisham)
- remove redundant pointer-events styles and simplify markup (Hisham)

### Other

- style(settings): add top padding to settings nav header (Hisham)
- style(modals): reduce modal z-index from 9000 to 1000 (Hisham)
- style(modals): reduce modal z-index from 100000 to 9000 (Hisham)

## [0.10.0] - 2026-08-09

### Added

- improve pointer events handling and refactor delete dialog (Hisham)
- convert dropdown to portal with fixed positioning (Hisham)
- enable fullscreen mode for desktop app (Hisham)
- add tooltips to navigation controls (Hisham)
- add browser-style navigation controls (Hisham)
- improve episode thumbnail fallback logic (Hisham)
- add keyboard shortcuts to floating player (Hisham)
- add file galleries and episode carousel pagination (Hisham)
- add media metadata to playback results (Hisham)
- add floating player component with playback controls (Hisham)
- add media options menu and metadata search dialog (Hisham)

### Fixed

- improve floating player drag calculation accuracy (Hisham)

### Other

- style(detail-pages): adjust spacing and padding in detail view (Hisham)
- refactor(ui): remove embedded player from banner and reposition floating player (Hisham)
- refactor(player): simplify floating player UI and remove placeholder controls (Hisham)
- refactor(detail-pages): unify movie and series detail layouts (Hisham)

## [0.9.6] - 2026-08-09

### Added

- conditionally render subtitles controls when tracks available (Hisham)
- add cursor auto-hide with controls (Hisham)
- add buffer progress tracking for torrent streams (Hisham)

### Fixed

- only reset pagination when list length actually changes (Hisham)
- improve reannounce error handling and clarity (Hisham)
- suppress non-critical WebRTC/peer connection errors (Hisham)

### Other

- style(torrent-stream): enhance header design with glassmorphism and hover animations (Hisham)

## [0.9.5] - 2026-08-09

### Added

- unify AI panel state management with menu system (Hisham)
- remove scroll wheel volume control (Hisham)

### Other

- style(player): improve player container layout and responsive sizing (Hisham)
- chore(scripts): fix git log range to exclude previous release commits (Hisham)

## [0.9.4] - 2026-08-09

### Added

- improve detail pages accessibility and layout consistency (Hisham)
- replace title attributes with Tooltip component across UI (Hisham)
- integrate tooltip for Last Watched button and remove unused hover state (Hisham)

### Other

- chore(release): publish Sky Movie 0.9.3 downloads from GitHub (Sky Movie)

## [0.9.3] - 2026-08-06

### Added

- add streaming functionality and cleanup handling in torrent components (Hisham)

### Other

- chore(release): publish Sky Movie 0.9.1 downloads from GitHub (Sky Movie)

## [0.9.2] - 2026-08-06

### Other

- Add selectable desktop build targets to release workflows (Hisham)

## [0.9.1] - 2026-08-06

### Changed

- streamline build process by adding manual platform builds and removing redundant configurations (Hisham)

## [0.9.0] - 2026-08-06

### Other

- Add direct torrent streaming with range support and progress persistence (Hisham)

## [0.8.5] - 2026-08-06

### Other

- Refine detail page layout and player styling (Hisham)
- Remove hover lift animation from last watched items (Hisham)
- chore(release): publish Sky Movie 0.8.4 downloads from GitHub (Sky Movie)

## [0.8.4] - 2026-08-04

### Added

- auto-suggest the download for the visitor's system (#58) (Hisham)

### Fixed

- clean vertical download stack + correct arch labels (#58) (Hisham)
- clean vertical download stack + correct arch labels (#58) (Hisham)

### Other

- Fix time display height to match button height in YouTube skin (Hisham)
- refactor(website): expose all builds as cards, highlight the detected one (#58) (Hisham)
- chore(release): publish Sky Movie 0.8.3 downloads from GitHub (Sky Movie)

## [0.8.3] - 2026-07-07

### Added

- hide adult content in torrent search behind an opt-in flag (#55) (Hisham)
- add clear option to torrent search history (#54) (Hisham)

### Fixed

- update check falsely reports "already on latest" on Linux (#update) (Hisham)

### Other

- chore(release): publish Sky Movie 0.8.2 downloads from GitHub (Sky Movie)

## [0.8.2] - 2026-07-06

### Added

- TMDB autosuggest on downloads search with keyboard control (#51) (Hisham)

### Other

- chore(release): publish Sky Movie 0.8.1 downloads from GitHub (Sky Movie)

## [0.8.1] - 2026-07-05

### Added

- search Hindi releases in the background on normal searches (Hisham)
- add Hindi movie/TV search provider and category chip (Hisham)

### Other

- chore(release): publish Sky Movie 0.8.0 downloads from GitHub (Sky Movie)

## [0.8.0] - 2026-07-05

### Added

- add first-time onboarding & guided setup experience (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.29 downloads from GitHub (Sky Movie)

## [0.7.29] - 2026-07-05

### Added

- add shared glassmorphism Tooltip component (Hisham)
- update AppShowcase with new tabs and images, remove outdated screenshots (Hisham)

### Changed

- memoize Tooltip and adopt it across app chrome (Hisham)

### Fixed

- persist Movies and TV Shows browse state across navigation (Hisham)
- make player sleep timer fire reliably and clean up on unmount (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.28 downloads from GitHub (Sky Movie)

## [0.7.28] - 2026-07-05

### Fixed

- modal size classes never applied, leaving dialogs at 90vw (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.27 downloads from GitHub (Sky Movie)

## [0.7.27] - 2026-07-04

### Added

- favorite toggle on media cards and detail pages (#30) (Hisham)

### Other

- refactor(renderer): feature-based component folders and typed queries layer (Hisham)
- chore(release): publish Sky Movie 0.7.26 downloads from GitHub (Sky Movie)

## [0.7.26] - 2026-07-04

### Other

- style: give the sidebar the full glassmorphism treatment (#34) (Hisham)
- chore(release): publish Sky Movie 0.7.25 downloads from GitHub (Sky Movie)

## [0.7.25] - 2026-07-04

### Changed

- use common GlassSelect/Switch everywhere, retire ui/ duplicates (#34) (Hisham)
- centralize glassmorphism design tokens (#34) (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.24 downloads from GitHub (Sky Movie)

## [0.7.24] - 2026-07-04

### Added

- add global keyboard shortcuts help overlay (#28) (Hisham)
- add Ctrl+H / Ctrl+J audio and subtitle cycling shortcuts (#27) (Hisham)

### Changed

- remove unused PlaylistView component (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.23 downloads from GitHub (Sky Movie)

## [0.7.23] - 2026-07-04

### Changed

- remove Malayalam category handling from TpbProvider (Hisham)

### Fixed

- make video/audio enhancer settings actually apply (#14) (Hisham)
- make playlist Play All actually start queued playback (#13) (Hisham)

### Other

- style: extend player glassmorphism to the YouTube skin (#17) (Hisham)
- style: apply glassmorphism to the video player UI (#17) (Hisham)
- chore(release): publish Sky Movie 0.7.22 downloads from GitHub (Sky Movie)

## [0.7.22] - 2026-07-04

### Other

- chore(release): publish Sky Movie 0.7.21 downloads from GitHub (Sky Movie)
- style: compact media cards with icon-only details action (#18) (Hisham)

## [0.7.21] - 2026-07-04

### Added

- modernize filter controls with React Select + glassmorphism (#16) (Hisham)
- remove the bottom status/logs bar (#15) (Hisham)
- resume series from the next unwatched episode (#12) (Hisham)
- auto-play next episode when the current one ends (#11) (Hisham)

### Fixed

- make player controls responsive on narrow widths (#10) (Hisham)
- update ReleaseArtifact interface to allow nullable sha256 and optional driveFileId (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.20 downloads from GitHub (Sky Movie)

## [0.7.20] - 2026-07-04

### Fixed

- update package installation commands and improve caching for Electron builds (Hisham)

### Other

- style: enhance button and modal styles with glass effects and color-mix adjustments (Hisham)
- chore(release): publish Sky Movie 0.7.19 downloads from GitHub (Sky Movie)

## [0.7.19] - 2026-07-04

### Added

- update build commands for CI and add update-release-manifest.sh script (Hisham)
- implement client-side paging for movie and TV show lists with load more functionality (Hisham)
- enhance UI with glassmorphism effects and improved transitions across styles (Hisham)
- implement video playback bandwidth throttling in TorrentManager and MpvService (Hisham)

### Changed

- release v0.7.18 (Hisham)
- release v0.7.17 (Hisham)
- release v0.7.16 (Hisham)
- remove dpkg-sig installation due to unavailability in Ubuntu 24.04 (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.17 downloads from GitHub (Sky Movie)
- chore(release): publish Sky Movie 0.7.16 downloads from GitHub (Sky Movie)

## [0.7.18] - 2026-07-04

### Changed

- Minor updates and improvements

## [0.7.17] - 2026-07-04

### Added

- update build commands for CI and add update-release-manifest.sh script (Hisham)
- implement client-side paging for movie and TV show lists with load more functionality (Hisham)
- enhance UI with glassmorphism effects and improved transitions across styles (Hisham)
- implement video playback bandwidth throttling in TorrentManager and MpvService (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.16 downloads from GitHub (Sky Movie)

## [0.7.16] - 2026-07-04

### Changed

- remove dpkg-sig installation due to unavailability in Ubuntu 24.04 (Hisham)

## [0.7.15] - 2026-07-03

### Changed

- comment out DEB package signing step in build workflow (Hisham)

## [0.7.14] - 2026-07-03

### Changed

- comment out DEB package signing step in release workflow (Hisham)

## [0.7.13] - 2026-07-03

### Fixed

- improve GPG signing process for DEB packages in release workflow (Hisham)

## [0.7.12] - 2026-07-03

### Added

- enhance playback functionality with resume support and additional metadata for last watched items (Hisham)
- enhance torrent providers with IMDb poster URL functionality and refactor poster rendering in search results (Hisham)

### Fixed

- prevent hero clipping by setting grid-auto-rows to max-content (Hisham)
- prevent search input click from bubbling to parent (Hisham)

### Other

- Refactor FFmpeg integration and remove outdated documentation (Hisham)

## [0.7.11] - 2026-07-03

### Other

- Enhance update download process with integrity checks and version management (Hisham)
- Refactor code structure for improved readability and maintainability (Hisham)
- chore(release): publish Sky Movie 0.7.10 downloads from GitHub (Sky Movie)

## [0.7.10] - 2026-07-03

### Other

- Fix progress bar color visibility (Hisham)
- Add SEO enhancements to website (Hisham)
- chore(release): publish Sky Movie 0.7.9 downloads from GitHub (Sky Movie)

## [0.7.9] - 2026-06-28

### Changed

- cap releases.json to 30 most recent entries (Hisham)

### Fixed

- use inline style for download progress bar color (Hisham)

### Other

- chore(release): publish Sky Movie 0.7.8 downloads from GitHub (Sky Movie)

## [0.7.8] - 2026-06-28

### Fixed

- use correct CSS variable for update and torrent UI accent colors (Hisham)
- use correct CSS variable for download progress bar color (Hisham)
- follow redirects when downloading update to prevent corrupted installer (Hisham)
- show active downloads on startup without requiring a new download (Hisham)
- fill poster grid width evenly, remove right-side whitespace (Hisham)
- apply torrent speed limits and auto-throttle during playback (Hisham)

### Other

- ci: use Sky Movie identity for release bot commits (Hisham)
- chore(release): publish Sky Movie 0.7.7 downloads from GitHub (github-actions[bot])

## [0.7.7] - 2026-06-27

### Changed

- reduce memory usage across renderer and backend (Hisham)

### Fixed

- use GH_PAT for release manifest push to bypass branch protection (Hisham)

## [0.7.6] - 2026-06-27

### Changed

- extract trackers to constants file and expand tracker list (Hisham)

### Fixed

- torrent settings two-column layout, scrollable body, sticky save bar (Hisham)
- persist active view across re-renders by stabilizing router instance (Hisham)
- movies page Show More button clip and sparse last row layout (Hisham)
- clamp formatBytes index to prevent undefined unit for sub-1-byte values (Hisham)

### Other

- ci: checkout main before release:github to avoid rebase-on-dirty-index error (Hisham)

## [0.7.5] - 2026-06-27

### Changed

- remove newer-version polling loop from version-bump script (Hisham)

### Other

- ci: fix detached HEAD push by checking out main before pushing manifest (Hisham)

## [0.7.4] - 2026-06-27

### Fixed

- torrent settings full-width layout, paths section stacking, responsive breakpoints (Hisham)

### Other

- ci: run release:github --skip-sha after release build to update website manifest (Hisham)
- chore(release): publish Sky Movie 0.7.1 downloads from GitHub (Hisham)

## [0.7.3] - 2026-06-27

### Added

- inject extra trackers for speed, auto-reannounce on 60s stall (Hisham)
- persist settings/torrent tabs to localStorage and add tab deep-links to search modal (Hisham)
- add torrent download manager section with screenshots (Hisham)

### Changed

- release v0.7.2 (Hisham)
- release v0.7.1 (Hisham)
- release v0.7.0 (Hisham)

### Fixed

- add pending-promise map, hash-based dedup, logs, and 10s metadata timeout for torrent engine (Hisham)
- use infoHash-based duplicate detection to prevent ERR_UNHANDLED_ERROR on re-add (Hisham)
- prevent ERR_UNHANDLED_ERROR crash when torrent fails by adding error listener and renaming event (Hisham)
- torrent settings scroll, 2-column layout, Malayalam auto-search, download persistence (Hisham)

## [0.7.2] - 2026-06-27

### Fixed

- add pending-promise map, hash-based dedup, logs, and 10s metadata timeout for torrent engine (Hisham)
- use infoHash-based duplicate detection to prevent ERR_UNHANDLED_ERROR on re-add (Hisham)

## [0.7.1] - 2026-06-27

### Fixed

- prevent ERR_UNHANDLED_ERROR crash when torrent fails by adding error listener and renaming event (Hisham)

## [0.7.0] - 2026-06-27

### Added

- persist settings/torrent tabs to localStorage and add tab deep-links to search modal (Hisham)
- add torrent download manager section with screenshots (Hisham)
- add torrent download manager with lazy-loaded WebTorrent engine (Hisham)

### Fixed

- torrent settings scroll, 2-column layout, Malayalam auto-search, download persistence (Hisham)
- resolve installer download promise only after file stream finishes flushing to disk (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.12 downloads from GitHub (Hisham)

## [0.6.12] - 2026-06-27

### Added

- add search and filter bar to movies and TV shows library pages (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.11 downloads from GitHub (Hisham)

## [0.6.11] - 2026-06-27

### Fixed

- fix installer corruption and persist downloaded update across restarts (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.10 downloads from GitHub (Hisham)

## [0.6.10] - 2026-06-27

### Added

- limit banner dots and add load-more pagination to library pages (Hisham)

## [0.6.9] - 2026-06-27

### Added

- separate update download and install, add two-column settings layout (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.8 downloads from GitHub (Hisham)

## [0.6.8] - 2026-06-27

### Changed

- optimise all renderer pages with memo, useMemo, useCallback and shared date utils (Hisham)

### Other

- add error routing (Hisham)
- add watch history to the application (Hisham)
- chore(release): publish Sky Movie 0.6.7 downloads from GitHub (Hisham)

## [0.6.7] - 2026-06-26

### Added

- implement SVG filter-based video enhancement; integrate AI sharpening and manual color adjustments (Hisham)
- implement AI video and audio enhancement features; add controls and UI for sharpness, denoise, and color boost (Hisham)
- add video and audio enhancement controls to YouTube skin; implement brightness, contrast, saturation, and audio boost features (Hisham)
- add Switch component for improved toggle functionality in SettingsPanel; update styles (Hisham)
- enhance AppShowcase with new detail tabs and improved image loading; add new screenshots (Hisham)

### Changed

- release v0.6.6 (Hisham)
- release v0.6.5 (Hisham)
- release v0.6.4 (Hisham)

### Other

- fix last watch styling (Hisham)
- add last watched option (Hisham)
- chore(release): publish Sky Movie 0.6.4 downloads from GitHub (Hisham)

## [0.6.6] - 2026-06-26

### Other

- fix last watch styling (Hisham)

## [0.6.5] - 2026-06-26

### Other

- add last watched option (Hisham)
- chore(release): publish Sky Movie 0.6.4 downloads from GitHub (Hisham)

## [0.6.4] - 2026-06-26

### Added

- implement SVG filter-based video enhancement; integrate AI sharpening and manual color adjustments (Hisham)
- implement AI video and audio enhancement features; add controls and UI for sharpness, denoise, and color boost (Hisham)
- add video and audio enhancement controls to YouTube skin; implement brightness, contrast, saturation, and audio boost features (Hisham)
- add Switch component for improved toggle functionality in SettingsPanel; update styles (Hisham)
- enhance AppShowcase with new detail tabs and improved image loading; add new screenshots (Hisham)
- replace img with next/image for optimized image loading and caching (Hisham)

### Fixed

- update GitHub icon SVG for improved rendering in footer (Hisham)
- ensure safe slide index for AppShowcase component (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.3 downloads from GitHub (Hisham)

## [0.6.3] - 2026-06-26

### Added

- add AppShowcase component and integrate app screenshots for enhanced user experience (Hisham)
- implement custom window controls and integrate IPC for minimize, maximize, and close actions (Hisham)
- add Platforms section to showcase supported operating systems (Hisham)
- add hideSidebar setting and implement sidebar visibility control (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.2 downloads from GitHub (Hisham)

## [0.6.2] - 2026-06-26

### Added

- implement PlayerCarousel component and integrate it into the homepage (Hisham)
- add YouTube player style and corresponding skin (Hisham)
- update build commands for CI and add caching for dependencies (Hisham)

### Other

- chore(release): publish Sky Movie 0.6.1 downloads from GitHub (Hisham)

## [0.6.1] - 2026-06-26

### Added

- add player style selection to settings panel (Hisham)

### Other

- update document (Hisham)
- chore(release): publish Sky Movie 0.6.0 downloads from GitHub (Hisham)

## [0.6.0] - 2026-06-25

### Added

- implement synchronous mpv session close on page unload to stop audio immediately (Hisham)
- enhance catalog service to include media file IDs in movie details (Hisham)
- implement dynamic quality tier detection based on CPU and RAM (Hisham)
- integrate mpv player with IPC and UI enhancements (Hisham)
- add loading screen shown during app initialization (Hisham)
- create landing page with product showcases and download links for Sky Movie (Hisham)
- initialize Next.js website project with custom metadata and layout configuration (Hisham)
- implement documentation page and add supporting screenshot assets (Hisham)
- implement settings UI with IPC integration for library, metadata, and update management (Hisham)

### Changed

- optimize video player, streaming, and UI rendering (Hisham)

### Other

- update player controls (Hisham)
- chore(release): publish Sky Movie 0.5.1 downloads from GitHub (Hisham)

## [0.5.1] - 2026-06-24

### Added

- implement Artplayer integration with playback progress tracking and resume functionality (Hisham)
- implement library UI components and styles for browsing movies and TV shows (Hisham)
- implement application layout, search modal, and navigation toolbar components (Hisham)
- implement browse playlists page and associated styling (Hisham)
- add stylesheet for library view with hero backdrop and poster grid components (Hisham)
- implement library page layout and BannerHero component with associated styles (Hisham)
- implement library layout with hero banner, custom styling, and navigation components (Hisham)
- implement TMDB metadata provider with movie search, application, and local image caching functionality (Hisham)

### Changed

- release v0.4.3 (Hisham)

### Other

- chore(release): publish Sky Movie 0.4.3 downloads from GitHub (Hisham)

## [0.5.0] - 2026-06-24

### Added

- implement Artplayer integration with playback progress tracking and resume functionality (Hisham)

### Other

- chore(release): publish Sky Movie 0.4.3 downloads from GitHub (Hisham)

## [0.4.3] - 2026-06-24

### Added

- implement library UI components and styles for browsing movies and TV shows (Hisham)
- implement application layout, search modal, and navigation toolbar components (Hisham)
- implement browse playlists page and associated styling (Hisham)
- add stylesheet for library view with hero backdrop and poster grid components (Hisham)
- implement library page layout and BannerHero component with associated styles (Hisham)
- implement library layout with hero banner, custom styling, and navigation components (Hisham)
- implement TMDB metadata provider with movie search, application, and local image caching functionality (Hisham)

### Other

- chore(release): publish Sky Movie 0.4.2 downloads from GitHub (Hisham)

## [0.4.2] - 2026-06-24

### Added

- implement MKV streaming support via bundled FFmpeg, streaming server, and comprehensive documentation (Hisham)
- implement adaptive buffering and streaming strategies (Hisham)

### Other

- chore(release): publish Sky Movie 0.4.1 downloads from GitHub (Hisham)

## [0.4.1] - 2026-06-21

### Added

- enhance video and audio codec support with hardware acceleration (Hisham)

### Fixed

- move hardware acceleration setup before app ready and improve audio handling (Hisham)

### Other

- style(modal): enhance backdrop blur and reduce modal width constraints (Hisham)
- refactor(playlist): move edit modal into detail page and fix routing (Hisham)
- refactor(playlist): extract modals to use common Modal components (Hisham)
- refactor(components): extract common Button and Modal components (Hisham)
- chore(version-bump): auto-push releases.json after GitHub release (Hisham)
- refactor(version-bump): switch to GitHub API for version checking (Hisham)
- chore(release): publish Sky Movie 0.4.0 downloads from GitHub (Hisham)

## [0.4.0] - 2026-06-21

### Added

- add backdrop collage and poster grid to playlist detail page (Hisham)
- add item reordering and improve playlist management UI (Hisham)
- add ignore/unignore toggle and improve file navigation (Hisham)
- add year extraction and filtering to metadata search (Hisham)
- refactor hero banner layout and toolbar styling for improved responsive design (Hisham)
- implement browse TV shows page with auto-rotating banner hero and responsive grid layout (Hisham)
- implement video player component with Artplayer, progress tracking, and track selection (Hisham)
- implement library module with browse views and media display components (Hisham)
- add UnrecognizedDrawer component for manual media metadata matching and file management (Hisham)
- implement video playback component using Artplayer with progress tracking and custom styling (Hisham)
- implement SettingsPanel component with library, metadata, and theme management configurations (Hisham)
- implement browse library page with dynamic header and media grid views (Hisham)
- implement LibraryScanner service for automated file discovery, metadata parsing, and database synchronization (Hisham)
- add BrowseLibraryPage component and implement libraryScanner service for local media discovery (Hisham)
- implement library navigation and playlist management UI components (Hisham)
- initialize electron-builder configuration and packaging scripts for desktop app distribution (Hisham)
- implement persistent routing with session history and centralized library navigation view (Hisham)
- implement persistent router history and global keyboard navigation shortcuts in the renderer application (Hisham)
- implement application routing, layout, and view structure for the desktop renderer (Hisham)
- initialize desktop-app renderer with routing, hooks, and library controller logic (Hisham)
- configure electron-builder and add favicon assets for website and desktop app (Hisham)
- initialize SQLite database schema and implement Playlist management UI components (Hisham)
- implement library controller hook and UI components for media management (Hisham)
- implement playlist UI styles and initialize database schema for library management (Hisham)
- implement global keyboard shortcuts for navigation and application control (Hisham)
- implement preload script to expose SkyMovieApi via contextBridge (Hisham)
- implement playlist management system and integrate IPC handlers for CRUD and reordering operations (Hisham)
- implement App component with navigation, keyboard shortcuts, and library view management (Hisham)
- implement electron IPC layer and initial renderer UI for movie library management (Hisham)
- implement core IPC handlers and service wiring for library management, metadata, and media playback (Hisham)
- add automated version bumping and release script (Hisham)

### Fixed

- disable autoplay by default in PlayerPanel component (Hisham)

### Other

- style(playlist): improve spacing and layout hierarchy in playlist content (Hisham)
- style(layout,library): enhance toolbar, search, and hero section styling with improved visual hierarchy (Hisham)
- style(layout,library): adjust toolbar positioning and hero section dimensions (Hisham)
- chore(release): publish Sky Movie 0.3.1 downloads from GitHub (Hisham)

## [0.3.1] - 2026-06-20

### Added

- implement UpdateService to handle periodic version checking, download, and installation for desktop app (Hisham)
- add automated version bumping, changelog generation, and release script (Hisham)

### Other

- chore(release): publish Sky Movie 0.3.0 downloads from GitHub (Hisham)

## [0.3.0] - 2026-06-20

### Added

- implement IPC communication layer and backend services for library management and app updates (Hisham)
- implement IPC definitions and update service for desktop application architecture (Hisham)
- implement library scanning service to index video files and synchronize media metadata with the database (Hisham)
- implement database pruning utility, library scanning services, and media detail page styling (Hisham)
- add application layout styles and initialize React renderer entry point (Hisham)
- remove placeholder navigation buttons (Hisham)
- persist sidebar navigation path in localStorage (Hisham)
- support creating new movies/shows from unmatched files and fix type errors (Hisham)
- add unrecognized files drawer with TMDB matching workflow (Hisham)
- make toolbar transparent with backdrop blur (Hisham)

### Changed

- split styles into organized CSS files (Hisham)

### Fixed

- add missing API methods to preload and fix posterUrl property (Hisham)

### Other

- style: reduce width of unrecognized drawer and search modal (Hisham)
- style(toolbar): remove poster-first library badge (Hisham)
- docs(website): remove API Reference and Community Support cards from homepage (Hisham)
- chore(release): publish Sky Movie 0.2.1 downloads from GitHub (Hisham)

## [0.2.1] - 2026-06-20

### Added

- add search modal with Ctrl+K shortcut and movie/show listing (Hisham)
- remove title text from header toolbar (Hisham)
- make toolbar header transparent (Hisham)
- remove title and badge from toolbar header (Hisham)
- reduce sidebar width from 280px to 220px (Hisham)
- add beta version detection and badge display (Hisham)
- dynamically load releases from manifest and display in landing page (Hisham)
- add client-side whats-new page with release history (Hisham)

### Changed

- disable TypeScript auto-closing tags in VSCode (Hisham)

### Other

- Update What's New page styling with modern glass-panel design (Hisham)
- docs: add code signing guide and update build configuration (Hisham)
- chore(release): publish Sky Movie 0.2.0 downloads from GitHub (Hisham)

## [0.2.0] - 2026-06-20

### Added

- add 6 new theme options (Hisham)
- redesign scan page with modern UI (Hisham)
- add rotating banner and episode play buttons (Hisham)
- improve card navigation - add view details button (Hisham)
- auto-load first file and clear player on navigation (Hisham)
- add design system and Tailwind configuration (Hisham)

### Other

- chore(release): publish Sky Movie 0.1.6 downloads from GitHub (Hisham)

## [0.1.6] - 2026-06-20

### Other

- chore(version-bump): reorder git operations and include author in changelog (Hisham)

## [0.1.5] - 2026-06-20

### Fixed

- remove duplicate closing brace syntax error

### Other

- chore(version-bump): add confirmation prompt and automate git operations
- chore(version-bump): automate changelog generation from git commits
- chore(release): bump version to 0.1.4 and add changelog
- chore(release): publish Sky Movie 0.1.4 downloads from GitHub

## [0.1.4] - 2026-06-20

### Added
- Initial desktop application release
- SQLite database for movie and TV show library management
- Folder scanning with automatic metadata matching
- Built-in media player with progress tracking
- Support for Windows (x64, ARM64), macOS (x64, ARM64), and Linux (x64, ARM64)
- Multiple install formats: NSIS installer for Windows, DMG/ZIP for macOS, AppImage/DEB/tar.gz for Linux
- Dark theme UI with modern design
- GitHub Releases and Cloudflare R2 distribution support
- Automated build and release workflows via GitHub Actions

### Features
- Scan local folders for movies and TV shows
- Automatic filename parsing and TMDB metadata matching
- Play media files with built-in video player
- Track watch progress and history
- Organize library with favorites and collections
- Search and filter library content
- Settings panel for scan configuration
- Console-style scan logging

### Technical
- Electron-based desktop application
- React 19 with TypeScript
- Vite for fast development builds
- TailwindCSS for styling
- Better-SQLite3 for local database
- Secure IPC between main and renderer processes
- Cross-platform native module support

[0.1.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.1.4
[0.1.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.1.5
[0.1.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.1.6
[0.2.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.2.0
[0.2.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.2.1
[0.3.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.3.0
[0.3.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.3.1
[0.4.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.4.0
[0.4.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.4.1
[0.4.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.4.2
[0.4.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.4.3
[0.5.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.5.0
[0.5.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.5.1
[0.6.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.0
[0.6.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.1
[0.6.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.2
[0.6.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.3
[0.6.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.4
[0.6.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.5
[0.6.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.6
[0.6.7]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.7
[0.6.8]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.8
[0.6.9]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.9
[0.6.10]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.10
[0.6.11]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.11
[0.6.12]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.6.12
[0.7.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.0
[0.7.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.1
[0.7.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.2
[0.7.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.3
[0.7.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.4
[0.7.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.5
[0.7.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.6
[0.7.7]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.7
[0.7.8]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.8
[0.7.9]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.9
[0.7.10]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.10
[0.7.11]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.11
[0.7.12]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.12
[0.7.13]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.13
[0.7.14]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.14
[0.7.15]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.15
[0.7.16]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.16
[0.7.17]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.17
[0.7.18]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.18
[0.7.19]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.19
[0.7.20]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.20
[0.7.21]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.21
[0.7.22]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.22
[0.7.23]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.23
[0.7.24]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.24
[0.7.25]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.25
[0.7.26]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.26
[0.7.27]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.27
[0.7.28]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.28
[0.7.29]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.7.29
[0.8.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.0
[0.8.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.1
[0.8.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.2
[0.8.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.3
[0.8.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.4
[0.8.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.8.5
[0.9.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.0
[0.9.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.1
[0.9.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.2
[0.9.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.3
[0.9.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.4
[0.9.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.5
[0.9.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.9.6
[0.10.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.0
[0.10.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.1
[0.10.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.2
[0.10.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.3
[0.10.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.4
[0.10.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.5
[0.10.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.6
[0.10.7]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.7
[0.10.8]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.8
[0.10.9]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.9
[0.10.10]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.10
[0.10.11]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.10.11
[0.11.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.11.0
[0.11.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.11.1
[0.11.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v0.11.2
[1.0.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.0
[1.0.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.1
[1.0.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.2
[1.0.3]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.3
[1.0.4]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.4
[1.0.5]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.5
[1.0.6]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.0.6
[1.1.0]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.1.0
[1.1.1]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.1.1
[1.1.2]: https://github.com/hisham-pp/sky-movie/releases/tag/v1.1.2
