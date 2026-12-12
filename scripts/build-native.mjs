/**
 * build-native.mjs
 *
 * Builds the mpv_player N-API addon for the current platform.
 *
 * Windows: links against downloaded mpv.lib / mpv-2.dll
 * macOS:   links against system libmpv (brew install mpv)
 * Linux:   links against system libmpv (apt install libmpv-dev)
 */

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const require = createRequire(import.meta.url);

if (process.platform === 'win32') {
  const libPath = join(ROOT, 'desktop-app', 'native', 'mpv-player', 'lib', 'mpv.lib');
  if (!existsSync(libPath)) {
    console.error('build-native: mpv.lib not found — run `npm run prepare:libmpv` first.');
    process.exit(1);
  }
}

console.log(`build-native: compiling mpv_player addon for Electron (${process.platform})…`);
const appDir = join(ROOT, 'desktop-app');
const nativeDir = join(appDir, 'native', 'mpv-player');
const rebuildMain = require.resolve('@electron/rebuild', { paths: [appDir, ROOT] });
const rebuildBin = join(dirname(rebuildMain), 'cli.js');
execFileSync(process.execPath, [rebuildBin, '-f', '-m', '.'], {
  cwd: nativeDir,
  stdio: 'inherit'
});
execFileSync(process.execPath, [join(__dirname, 'copy-native.mjs')], {
  cwd: nativeDir,
  stdio: 'inherit'
});
console.log('build-native: done.');
