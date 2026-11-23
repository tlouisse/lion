#!/usr/bin/env node
/**
 * Content-hash gate for `prepare-node-demo`: skips the whole chain (copyBrowserAssets + three
 * generateImportMap traces over @lion/ui, @lit-labs/ssr, @lion/nodejs-helpers) when none of its
 * real inputs changed since the last successful run.
 *
 * This is deliberately NOT `packages-node/change-graph` (the repo's real import-graph/selection
 * engine): that package is in-flight on `feat/change-graph-local`, unmerged, and pulls in
 * oxc-parser native bindings pinned to a sibling package's exact version - too heavy a dependency
 * to take on here. This gate follows the same rule change-graph's own README documents ("key on a
 * content hash of every input, never on git status, write atomically") so swapping in the real
 * engine later is a like-for-like replacement, not a redesign.
 *
 * Usage: node scripts/node-demo-cache-gate.mjs -- <command> [args...]
 *   runs <command> only if the hash of its declared inputs differs from the stored one, then
 *   updates the stored hash. `--no-cache` / `NODE_DEMO_CACHE=0` forces a run.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(repoRoot, 'portal/public/lion-playground-node-demo');
const hashFile = path.join(outDir, '.prepare-node-demo.hash');

// The declared inputs: every package.json whose content decides what generateImportMap/
// copyBrowserAssets write, plus the vendored (hand-copied, not npm-tracked) polyfill fixtures
// those scripts do NOT regenerate but DO delete-and-recreate the directory around. A change to
// any of these - and only these - can change this task's output.
const INPUT_PATHS = [
  'package.json',
  'package-lock.json',
  'packages/ui/package.json',
  'packages-node/nodejs-helpers/package.json',
  'packages-node/node-demo-runner/src/cli/copyBrowserAssets.js',
  'packages-node/node-demo-runner/src/cli/generateImportMap.js',
  'node_modules/@lit-labs/ssr/package.json',
];
// A version constant for this gate's own logic: bump it to force every cache to miss once, the
// same escape hatch change-graph's `--no-cache` / a version bump on its selection logic gives.
const GATE_VERSION = 1;

function hashInputs() {
  const hash = createHash('sha256');
  hash.update(String(GATE_VERSION));
  for (const relativePath of INPUT_PATHS) {
    const absolute = path.join(repoRoot, relativePath);
    hash.update(relativePath);
    hash.update(existsSync(absolute) ? readFileSync(absolute) : '(missing)');
  }
  return hash.digest('hex');
}

function writeAtomic(filePath, content) {
  const tmp = `${filePath}.${process.pid}.tmp`;
  writeFileSync(tmp, content);
  renameSync(tmp, filePath);
}

const args = process.argv.slice(2);
const separator = args.indexOf('--');
const command = separator === -1 ? args : args.slice(separator + 1);
const forceFromFlag = args.includes('--no-cache');
const forceFromEnv = process.env.NODE_DEMO_CACHE === '0';

if (command.length === 0) {
  console.error('usage: node scripts/node-demo-cache-gate.mjs -- <command> [args...]');
  process.exit(2);
}

const currentHash = hashInputs();
const storedHash = existsSync(hashFile) ? readFileSync(hashFile, 'utf8').trim() : null;
const outputsExist = existsSync(path.join(outDir, 'importMapPerPackage.js'));

if (!forceFromFlag && !forceFromEnv && outputsExist && storedHash === currentHash) {
  console.log(`prepare-node-demo: inputs unchanged (${currentHash.slice(0, 12)}…) - skipping.`);
  process.exit(0);
}

console.log(
  outputsExist
    ? `prepare-node-demo: inputs changed (${storedHash ? storedHash.slice(0, 12) : 'none'}… -> ${currentHash.slice(0, 12)}…) - regenerating.`
    : 'prepare-node-demo: no cached output yet - generating.',
);
const result = spawnSync(command[0], command.slice(1), { cwd: repoRoot, stdio: 'inherit', shell: true });
if (result.status !== 0) {
  // A failed run must not cache: the next invocation has to try again, not trust a bad result.
  process.exit(result.status ?? 1);
}
mkdirSync(outDir, { recursive: true });
writeAtomic(hashFile, currentHash);
