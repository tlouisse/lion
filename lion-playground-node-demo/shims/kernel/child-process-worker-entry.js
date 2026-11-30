/**
 * The worker-side entry every kernel-spawned "process" runs. Not imported by demo code directly —
 * `spawn()` in `./child-process.js` starts a Worker from this exact file, which then dynamically
 * imports the registered program module and gives it `process`-shaped stdio.
 *
 * The import is done through `new Function(...)` rather than a literal `import(modulePath)`: Vite's
 * dev server statically detects a dynamic import call and rewrites the file to inject its own HMR
 * client (`import ... from "/@vite/client"`) even with `@vite-ignore` on the call — measured, not
 * theoretical: that import is a bare specifier Vite's own dev middleware resolves, which a page outside
 * Vite's module graph (a static build, or this worker fetched as a plain file) cannot. Building the
 * import call from a string keeps it invisible to that static analysis, in both environments.
 *
 * This file runs INSIDE a Worker's own global scope, where `self` is the correct, Worker-shaped
 * global (not `window`) — eslint's `no-restricted-globals` (which assumes a `window`-scoped browser
 * document) is disabled per use below for that reason, the same way `worker-threads.js` (the Worker
 * class this file is started by) already needs `self` throughout its own worker-side code.
 */
const dynamicImport = new Function('specifier', 'return import(specifier);'); // eslint-disable-line no-new-func -- see the header comment: hides the call from Vite's static dynamic-import detection, which otherwise injects an HMR client this worker's module graph can't load.

const hashParams = new URLSearchParams(self.location.hash.slice(1)); // eslint-disable-line no-restricted-globals
// Same convention `worker-threads.js`'s Worker class already encodes workerData with - this file is
// started through that exact class, so it decodes the one shape rather than inventing a second.
const workerData = JSON.parse(decodeURIComponent(hashParams.get('workerData') || '{}'));
const { modulePath, argv } = workerData;

/** @param {'stdout' | 'stderr'} stream @param {string} chunk */
function post(stream, chunk) {
  self.postMessage({ stream, chunk }); // eslint-disable-line no-restricted-globals
}

(async () => {
  try {
    const mod = await dynamicImport(modulePath);
    const main = mod.main ?? mod.default?.main ?? mod.default;
    if (typeof main !== 'function') {
      throw new Error(`${modulePath} does not export a main(argv, stdio) function`);
    }
    const code = await main(argv, {
      stdout: { write: chunk => post('stdout', String(chunk)) },
      stderr: { write: chunk => post('stderr', String(chunk)) },
    });
    self.postMessage({ type: 'exit', code: typeof code === 'number' ? code : 0 }); // eslint-disable-line no-restricted-globals
  } catch (error) {
    post('stderr', `${error?.stack || error?.message || error}\n`);
    self.postMessage({ type: 'exit', code: 1 }); // eslint-disable-line no-restricted-globals
  }
})();
