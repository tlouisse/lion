/**
 * Which Node builtins the runner answers, and how faithfully.
 *
 * This registry is the honest boundary of "works for every package": the map below is what a package
 * may import, the coverage lists are what a package may rely on, and `getCompatibilityReport()` is
 * what the runner shows when a package asks for something that is not there — instead of failing
 * with a module-not-found somewhere deep in the bundle.
 *
 * Every entry is a *url*, because the browser resolves the package's own imports through an import
 * map: a shim is just another import-map target, so no bundler is involved and nothing is fetched
 * from outside the host.
 */
import * as events from './events.js';
import * as fs from './fs.js';
import * as fsPromises from './fs-promises.js';
import * as os from './os.js';
import * as path from './path.js';
import * as process from './process.js';
import * as test from './test.js';
import * as url from './url.js';
import * as util from './util.js';
import * as workerThreads from './worker-threads.js';

/** @type {Record<string, string>} specifier -> shim module file */
import { SHIM_FILES } from './shim-files.js';

export { SHIM_FILES };

/** @type {Record<string, object>} shim name -> the module behind it, for direct use in a host page */
export const shimModules = {
  fs,
  fsPromises,
  path,
  process,
  os,
  util,
  events,
  url,
  workerThreads,
  test,
};

/**
 * Builtins that work. Pure computation or a browser API with the same shape.
 */
export const COVERED = [
  'assert',
  'buffer',
  'console',
  'events',
  'fs',
  'fs/promises',
  'os',
  'path',
  'perf_hooks',
  'process',
  'querystring',
  'string_decoder',
  'test',
  'timers',
  'url',
  'util',
];

/**
 * Builtins that work with a documented limit.
 */
export const PARTIAL = {
  crypto:
    'WebCrypto behind the common hashes and random; no X509, key formats or ciphers beyond AES-GCM',
  fs: 'an in-memory filesystem: no watchers, streams, file descriptors, permissions or symlinks',
  process: 'argv/env/cwd/exit/stdout/stderr; no signals, no IPC, no real memory numbers',
  stream:
    'the browser has no streaming filesystem; a package that pipes files needs a real runtime',
  zlib: 'only if the package is bundlable with a browser zlib; not provided by this registry',
  // eslint-disable-line camelcase -- the real Node specifier name
  worker_threads:
    'a real module Web Worker behind the API: another thread, another realm. workerData travels in the worker url hash, the filesystem shim is per-realm rather than shared, there is no SharedArrayBuffer (needs cross-origin isolation) and no receiveMessageOnPort (needs a synchronous port read)',
};

/**
 * Builtins that cannot work in a browser, and why. A package needing one of these needs a real Node
 * runtime (a wasm syscall layer or a server-side container), not a shim.
 *
 * `worker_threads` used to sit here. It does not belong: the browser has the capability — a worker is a worker —
 * and what was missing was the API over it, which the shim now provides. A Web Worker still cannot open a socket or
 * spawn a process, so the rest of this list stands.
 */
export const UNCOVERED = [
  'child_process',
  'cluster',
  'dgram',
  'http',
  'http2',
  'https',
  'inspector',
  'module',
  'net',
  'readline',
  'repl',
  'tls',
  'tty',
  'v8',
  'vm',
];

/**
 * `child_process` moves from UNCOVERED to PARTIAL when a demo opts in to the kernel variant
 * (`useKernel: true` on `getShimImportMapEntries`/`getCompatibilityReport`): `spawn()` then works for a
 * program the demo registered with `registerProgram()`, running as a genuine Worker thread. It is still
 * not a real OS process - no external binary, no shell, no real signals - so it stays out of COVERED.
 * Opt-in because every other UNCOVERED entry still needs no shim loaded at all, and a demo that never
 * calls `registerProgram()` gets a plain ENOENT exactly like today.
 */
export const KERNEL_VARIANTS = {
  child_process: 'kernel/child-process.js', // eslint-disable-line camelcase -- the real Node specifier name
};

export const KERNEL_PARTIAL_NOTE =
  'spawn()/exec() only run a program this demo registered with registerProgram() - a bundled module, not an OS binary; exec() splits its command string itself (no real shell: no pipes/redirects/globbing); no fork() with a real shell, no real signals';

/**
 * Import-map entries for every builtin the runner answers, both the bare and the `node:` form.
 * @param {string} baseUrl url under which the shim files are served
 * @param {{useKernel?: boolean}} [options] `useKernel: true` swaps in `KERNEL_VARIANTS` for the
 *   builtins that have one, instead of leaving them unresolved.
 * @returns {Record<string, string>}
 */
export function getShimImportMapEntries(baseUrl, { useKernel = false } = {}) {
  const entries = {};
  const files = useKernel ? { ...SHIM_FILES, ...KERNEL_VARIANTS } : SHIM_FILES;
  for (const [specifier, file] of Object.entries(files)) {
    const target = `${baseUrl.replace(/\/$/, '')}/${file}`;
    entries[specifier] = target;
    entries[`node:${specifier}`] = target;
  }
  return entries;
}

/**
 * @param {{useKernel?: boolean}} [options]
 * @returns {{covered: string[], partial: string[], uncovered: string[], uncoveredReason: string}}
 */
export function getCompatibilityReport({ useKernel = false } = {}) {
  const kernelNames = Object.keys(KERNEL_VARIANTS);
  const partial = useKernel
    ? { ...PARTIAL, ...Object.fromEntries(kernelNames.map(name => [name, KERNEL_PARTIAL_NOTE])) }
    : PARTIAL;
  const uncovered = useKernel ? UNCOVERED.filter(name => !kernelNames.includes(name)) : UNCOVERED;
  return {
    covered: [...COVERED, ...Object.keys(SHIM_FILES).filter(name => !COVERED.includes(name))],
    partial: Object.entries(partial).map(([name, limit]) => `${name}: ${limit}`),
    uncovered: [...uncovered],
    uncoveredReason:
      'needs a real runtime (wasm syscall layer or a server-side container), not a shim',
  };
}

export default {
  shimModules,
  COVERED,
  PARTIAL,
  UNCOVERED,
  KERNEL_VARIANTS,
  getShimImportMapEntries,
  getCompatibilityReport,
};
