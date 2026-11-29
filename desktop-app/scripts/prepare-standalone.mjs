import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const appDir = path.resolve(import.meta.dirname, '..');
const repoRoot = path.resolve(appDir, '..');
const standaloneDir = path.join(appDir, '.next', 'standalone');

function parseCliArgs(argv) {
  let targetArch = process.arch;
  let targetPlatform = process.platform;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--arch' && argv[i + 1]) {
      targetArch = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--arch=')) {
      targetArch = arg.slice('--arch='.length);
    } else if (arg === '--x64') {
      targetArch = 'x64';
    } else if (arg === '--arm64') {
      targetArch = 'arm64';
    } else if (arg === '--platform' && argv[i + 1]) {
      targetPlatform = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--platform=')) {
      targetPlatform = arg.slice('--platform='.length);
    }
  }

  return { targetArch, targetPlatform };
}

function resolveElectronVersion() {
  const electronPkgPath = require.resolve('electron/package.json', { paths: [appDir, repoRoot] });
  const electronPkg = JSON.parse(fs.readFileSync(electronPkgPath, 'utf8'));
  return electronPkg.version;
}

function isMatchingSharpPlatform(name, targetPlatform, targetArch) {
  const targetSuffix = `${targetPlatform}-${targetArch}`;
  if (name.endsWith(targetSuffix)) return true;
  if (targetPlatform === 'linux' && name.endsWith(`linuxmusl-${targetArch}`)) return true;
  return false;
}

function pruneStandaloneBloat(rootDir, targetPlatform, targetArch) {
  if (!fs.existsSync(rootDir)) return 0;
  let removed = 0;

  const buildToolNames = new Set([
    'nw-gyp',
    'node-gyp',
    'cmake-js',
    'typescript',
    'prebuild-install',
    'esbuild',
    '@esbuild',
    '@types',
    'jest',
    '@jest',
    'puppeteer',
    '@puppeteer'
  ]);
  const buildToolPnpmPrefixes = [
    'nw-gyp@',
    'node-gyp@',
    'cmake-js@',
    'typescript@',
    'prebuild-install@',
    'esbuild@',
    '@esbuild+',
    '@types+',
    'jest@',
    '@jest+',
    'puppeteer@',
    '@puppeteer+'
  ];
  const sharpPlatformPrefixes = ['sharp-linux', 'sharp-darwin', 'sharp-win32', 'sharp-libvips-'];

  const stack = [rootDir];
  while (stack.length > 0) {
    const current = stack.pop();
    const base = path.basename(current);
    const entries = fs.readdirSync(current, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);

      if (base === '.pnpm') {
        const isBuildTool = buildToolPnpmPrefixes.some((p) => entry.name.startsWith(p));
        const isForeignSharp =
          (entry.name.startsWith('@img+sharp-') || entry.name.startsWith('@img+sharp-libvips-')) &&
          !isMatchingSharpPlatform(entry.name.split('@')[1] ? entry.name.slice(0, entry.name.lastIndexOf('@')) : entry.name, targetPlatform, targetArch);
        if (isBuildTool || isForeignSharp) {
          fs.rmSync(fullPath, { recursive: true, force: true });
          removed += 1;
          continue;
        }
      } else if (base === 'node-datachannel' && entry.name === 'node_modules') {
        fs.rmSync(fullPath, { recursive: true, force: true });
        removed += 1;
        continue;
      } else if (base === 'node_modules' && buildToolNames.has(entry.name)) {
        fs.rmSync(fullPath, { recursive: true, force: true });
        removed += 1;
        continue;
      } else if (base === '@img') {
        const isSharpBinary = sharpPlatformPrefixes.some((p) => entry.name.startsWith(p));
        if (isSharpBinary && !isMatchingSharpPlatform(entry.name, targetPlatform, targetArch)) {
          fs.rmSync(fullPath, { recursive: true, force: true });
          removed += 1;
          continue;
        }
      } else if (base === 'prebuilds' && entry.isDirectory()) {
        const targetSubdir = `${targetPlatform}-${targetArch}`;
        if (entry.name !== targetSubdir && !(targetPlatform === 'darwin' && entry.name === 'darwin-x64+arm64')) {
          fs.rmSync(fullPath, { recursive: true, force: true });
          removed += 1;
          continue;
        }
      }

      if (entry.isDirectory() && !entry.isSymbolicLink()) {
        if (entry.name === '.next' || entry.name === 'build') continue;
        stack.push(fullPath);
      }
    }
  }

  return removed;
}

function dereferenceSymlinks(rootDir) {
  if (!fs.existsSync(rootDir)) return 0;
  let count = 0;
  const stack = [rootDir];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isSymbolicLink()) {
        if (!fs.existsSync(fullPath)) {
          fs.rmSync(fullPath, { recursive: true, force: true });
          continue;
        }
        const realTarget = fs.realpathSync(fullPath);
        fs.rmSync(fullPath, { recursive: true, force: true });
        fs.cpSync(realTarget, fullPath, { recursive: true, dereference: true });
        count += 1;
        continue;
      }
      if (entry.isDirectory()) {
        if (entry.name === '.next' || entry.name === 'build' || entry.name === 'prebuilds') continue;
        stack.push(fullPath);
      }
    }
  }
  return count;
}

function hoistPnpmPackages(standaloneRoot) {
  const rootNodeModules = path.join(standaloneRoot, 'node_modules');
  const pnpmDir = path.join(rootNodeModules, '.pnpm');
  if (!fs.existsSync(pnpmDir)) return 0;

  let hoisted = 0;
  for (const storeEntry of fs.readdirSync(pnpmDir, { withFileTypes: true })) {
    if (!storeEntry.isDirectory()) continue;
    const storeNodeModules = path.join(pnpmDir, storeEntry.name, 'node_modules');
    if (!fs.existsSync(storeNodeModules)) continue;

    for (const pkgEntry of fs.readdirSync(storeNodeModules, { withFileTypes: true })) {
      if (pkgEntry.name === '.bin') continue;
      const srcPath = path.join(storeNodeModules, pkgEntry.name);

      if (pkgEntry.name.startsWith('@') && pkgEntry.isDirectory()) {
        const destScopeDir = path.join(rootNodeModules, pkgEntry.name);
        fs.mkdirSync(destScopeDir, { recursive: true });
        for (const scopedPkg of fs.readdirSync(srcPath, { withFileTypes: true })) {
          const destPkg = path.join(destScopeDir, scopedPkg.name);
          if (!fs.existsSync(destPkg)) {
            fs.cpSync(path.join(srcPath, scopedPkg.name), destPkg, { recursive: true, dereference: true });
            hoisted += 1;
          }
        }
      } else {
        const destPkg = path.join(rootNodeModules, pkgEntry.name);
        if (!fs.existsSync(destPkg)) {
          fs.cpSync(srcPath, destPkg, { recursive: true, dereference: true });
          hoisted += 1;
        }
      }
    }
  }
  fs.rmSync(pnpmDir, { recursive: true, force: true });
  return hoisted;
}

function findPackageDirs(rootDir, packageName) {
  const matches = [];
  if (!fs.existsSync(rootDir)) return matches;

  const stack = [rootDir];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const fullPath = path.join(current, entry.name);
      if (entry.name === packageName && path.basename(current) === 'node_modules') {
        if (fs.existsSync(path.join(fullPath, 'package.json'))) {
          matches.push(fullPath);
        }
        continue;
      }
      if (entry.name === '.next' || entry.name === 'build' || entry.name === 'prebuilds') continue;
      stack.push(fullPath);
    }
  }
  return matches;
}

function resolvePrebuildBin(pkgDir) {
  try {
    return require.resolve('prebuild-install/bin.js', {
      paths: [pkgDir, path.dirname(pkgDir), appDir, repoRoot]
    });
  } catch {
    const pnpmDir = path.join(repoRoot, 'node_modules', '.pnpm');
    if (fs.existsSync(pnpmDir)) {
      const match = fs.readdirSync(pnpmDir).find((name) => name.startsWith('prebuild-install@'));
      if (match) {
        const candidate = path.join(pnpmDir, match, 'node_modules', 'prebuild-install', 'bin.js');
        if (fs.existsSync(candidate)) return candidate;
      }
    }
    throw new Error('Cannot find prebuild-install/bin.js');
  }
}

function installPrebuild({ pkgDir, runtime, target, platform, arch }) {
  const prebuildBin = resolvePrebuildBin(pkgDir);
  const args = [prebuildBin, '--runtime', runtime];
  if (target) args.push('--target', target);
  args.push('--platform', platform, '--arch', arch, '--force');

  execFileSync(process.execPath, args, {
    cwd: pkgDir,
    stdio: 'inherit'
  });
}

const { targetArch, targetPlatform } = parseCliArgs(process.argv.slice(2));
const electronVersion = resolveElectronVersion();

const srcStatic = path.join(appDir, '.next/static');
const destStatic = path.join(standaloneDir, 'desktop-app/.next/static');

if (!fs.existsSync(srcStatic)) {
  throw new Error(`.next/static not found at ${srcStatic}. Run next build first.`);
}

fs.mkdirSync(destStatic, { recursive: true });
fs.cpSync(srcStatic, destStatic, { recursive: true });
console.log('✓ Copied .next/static to .next/standalone/desktop-app/.next/static');

const srcPublic = path.join(appDir, 'public');
const destPublic = path.join(standaloneDir, 'desktop-app/public');
if (fs.existsSync(srcPublic)) {
  fs.mkdirSync(destPublic, { recursive: true });
  fs.cpSync(srcPublic, destPublic, { recursive: true });
  console.log('✓ Copied public to .next/standalone/desktop-app/public');
}

const prunedCount = pruneStandaloneBloat(standaloneDir, targetPlatform, targetArch);
if (prunedCount > 0) {
  console.log(`✓ Pruned ${prunedCount} build-only / foreign-platform entries from .next/standalone`);
}

const derefCount = dereferenceSymlinks(standaloneDir);
if (derefCount > 0) {
  console.log(`✓ Dereferenced ${derefCount} symlink(s) in .next/standalone`);
}

const postDerefPruned = pruneStandaloneBloat(standaloneDir, targetPlatform, targetArch);
if (postDerefPruned > 0) {
  console.log(`✓ Pruned ${postDerefPruned} nested build-only / foreign-platform entries after dereference`);
}

const hoistedCount = hoistPnpmPackages(standaloneDir);
if (hoistedCount > 0) {
  console.log(`✓ Hoisted ${hoistedCount} pnpm package(s) into .next/standalone/node_modules`);
}

console.log(`Preparing native modules for Electron ${electronVersion} (${targetPlatform}-${targetArch})...`);

const betterSqliteDirs = findPackageDirs(standaloneDir, 'better-sqlite3');
if (betterSqliteDirs.length === 0) {
  throw new Error(`better-sqlite3 not found inside ${standaloneDir}`);
}

for (const sqliteDir of betterSqliteDirs) {
  try {
    installPrebuild({
      pkgDir: sqliteDir,
      runtime: 'electron',
      target: electronVersion,
      platform: targetPlatform,
      arch: targetArch
    });
    console.log(`✓ Installed Electron prebuild for better-sqlite3 in ${path.relative(standaloneDir, sqliteDir)}`);
  } catch (prebuildErr) {
    console.warn(`prebuild-install failed for better-sqlite3 (${prebuildErr.message}), falling back to electron-rebuild...`);
    const rebuildMain = require.resolve('@electron/rebuild', { paths: [appDir, repoRoot] });
    const rebuildBin = path.join(path.dirname(rebuildMain), 'cli.js');
    execFileSync(
      process.execPath,
      [rebuildBin, '-v', electronVersion, '-a', targetArch, '-w', 'better-sqlite3', '-m', path.resolve(sqliteDir, '../..'), '-f'],
      { cwd: appDir, stdio: 'inherit' }
    );
    console.log(`✓ Rebuilt better-sqlite3 via electron-rebuild in ${path.relative(standaloneDir, sqliteDir)}`);
  }
}

if (targetArch !== process.arch || targetPlatform !== process.platform) {
  const dataChannelDirs = findPackageDirs(standaloneDir, 'node-datachannel');
  for (const dcDir of dataChannelDirs) {
    try {
      installPrebuild({
        pkgDir: dcDir,
        runtime: 'napi',
        platform: targetPlatform,
        arch: targetArch
      });
      console.log(`✓ Installed N-API prebuild for node-datachannel (${targetPlatform}-${targetArch})`);
    } catch (err) {
      console.warn(`Warning: failed to install node-datachannel prebuild for ${targetPlatform}-${targetArch}: ${err.message}`);
    }
  }

  const targetPrebuildSubdir = `${targetPlatform}-${targetArch}`;
  for (const pkgName of ['fs-native-extensions', 'utp-native', 'bufferutil', 'utf-8-validate']) {
    const srcPrebuild = path.join(repoRoot, 'node_modules', pkgName, 'prebuilds', targetPrebuildSubdir);
    if (!fs.existsSync(srcPrebuild)) continue;
    for (const standalonePkgDir of findPackageDirs(standaloneDir, pkgName)) {
      const destPrebuild = path.join(standalonePkgDir, 'prebuilds', targetPrebuildSubdir);
      fs.mkdirSync(destPrebuild, { recursive: true });
      fs.cpSync(srcPrebuild, destPrebuild, { recursive: true });
      console.log(`✓ Copied ${pkgName}/prebuilds/${targetPrebuildSubdir}`);
    }
  }
}
