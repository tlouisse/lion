#!/usr/bin/env node
/**
 * Copies the runner's browser files next to the import map a page will use.
 *
 * They have to be served as real files, not bundled: the fence document imports the engine by url and
 * the engine's own `./shims/*.js` imports must resolve to exactly the urls the import map uses for the
 * builtins. A shim reached by two urls is two module instances with two filesystems, which shows up as
 * `ENOENT` on a file that is demonstrably there.
 *
 * Usage: node src/cli/copyBrowserAssets.js --destination <dir>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'browser');

/** @param {string} name */
function getOne(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
}

/** @param {string} dir @returns {string[]} */
function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}

const destination = getOne('destination');
if (!destination) {
  // eslint-disable-next-line no-console
  console.error('Please provide a --destination folder');
  process.exit(1);
}

await fs.promises.rm(destination, { recursive: true, force: true });
await fs.promises.mkdir(destination, { recursive: true });
await fs.promises.cp(source, destination, { recursive: true });

// The browser mode of a demo is the share fence's document builder: extract the body markup, turn the demo's
// files into blob urls *inside* the sandbox and rewrite their relative imports, import the registry and the
// entry. Copying that one source keeps those rules in one place instead of growing a second, subtly different
// implementation here.
const shareDemoSource = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..',
  'lion-playground',
  'src',
  'browser',
  'shareDemo.js',
);
await fs.promises.copyFile(shareDemoSource, path.join(destination, 'shareDemo.js'));

// The playground page's "recommended" scoped-registry scenario needs the raw, vendored spec-1.x
// polyfill asset at runtime (read and re-served alongside the hybrid patch, not bundled) - same file
// @lion/ui's own test suite already vendors, so this copies the one source instead of growing a second.
const scopedRegistryV1Source = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..',
  '..',
  'packages',
  'ui',
  'components',
  'core',
  'test',
  'scoped-registry-v1',
  'scoped-custom-element-registry.min.js',
);
await fs.promises.copyFile(
  scopedRegistryV1Source,
  path.join(destination, 'scoped-registry-v1.min.js'),
);

// The hybrid patch (the actual fix this repo ships, appended to the vendored polyfill above and built
// separately so it can be esbuild-minified the same way the polyfill itself was) - built fresh here
// rather than committing its dist output, same convention as every other generated asset in this chain.
const { execFileSync } = await import('node:child_process');
const hybridPolyfillRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..',
  'scoped-registry-hybrid-polyfill',
);
execFileSync('node', ['scripts/build.mjs'], { cwd: hybridPolyfillRoot, stdio: 'inherit' });
await fs.promises.copyFile(
  path.join(hybridPolyfillRoot, 'dist', 'scoped-registry-hybrid.min.js'),
  path.join(destination, 'scoped-registry-hybrid.min.js'),
);
// The detach/reattach hydration module itself - deliberately a loose, unbundled ESM file (not folded
// into the minified polyfill bundle above) so a demo can import just this piece without the polyfill.
await fs.promises.copyFile(
  path.join(hybridPolyfillRoot, 'src', 'hydrate-declarative-registries.js'),
  path.join(destination, 'hydrate-declarative-registries.js'),
);

const count = listFiles(destination).length;
// eslint-disable-next-line no-console
console.log(
  `Copied ${count} browser files to ${destination} (incl. the share fence's document builder)`,
);
