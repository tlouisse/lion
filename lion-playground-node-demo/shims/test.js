/**
 * `node:test` - a minimal, dependency-free shim of Node's own built-in test runner, so a demo can
 * write real `describe`/`it`/`assert` unit tests and run them in the browser sandbox, not just read
 * about what passed from a console.log a human had to paste back out.
 *
 * What this covers: `describe(name, fn)` nests (fn runs synchronously, to register its own `it`s - the
 * same contract Node's real describe has), `it(name, fn)`/`test(name, fn)` register a case (sync or
 * async `fn`, awaited either way), assertion failures and thrown errors are both caught per-case so one
 * failing test does not abort the run. Tests queue during the module's synchronous top-level evaluation
 * and run afterwards, in registration order, awaited one at a time - deliberately not concurrent: a
 * demo asserting about DOM state (this is the point of the kernel) wants one test's side effects
 * finished before the next reads the DOM, not Node's real default of running files in parallel workers.
 *
 * What this does NOT cover, matching the registry's own "document the limit, do not pretend" rule:
 * no `before`/`after`/`beforeEach`/`afterEach` hooks, no `test.skip`/`test.only`/`test.todo`, no TAP
 * output format, no watch mode, no coverage. A demo needing any of those needs a real `node:test`
 * process, not this shim.
 */

/** @typedef {{fullName: string, status: 'pass'|'fail', error?: string, durationMs: number}} TestResult */

const describeStack = [];
/** @type {Array<{fullName: string, fn: Function}>} */
const queue = [];
/** @type {TestResult[]} */
const results = [];
let runScheduled = false;
let runPromise = null;

function currentPrefix() {
  return describeStack.length ? `${describeStack.join(' > ')} > ` : '';
}

function report() {
  const passed = results.filter(r => r.status === 'pass').length;
  const failed = results.length - passed;
  // eslint-disable-next-line no-console
  console.log(`\n# tests ${results.length}\n# pass ${passed}\n# fail ${failed}`);
  for (const r of results) {
    // eslint-disable-next-line no-console
    console.log(
      `${r.status === 'pass' ? 'ok' : 'not ok'} - ${r.fullName}${r.error ? ` (${r.error})` : ''}`,
    );
  }
}

async function runQueued() {
  for (const { fullName, fn } of queue) {
    const start = performance.now();
    try {
      await fn();
      results.push({ fullName, status: 'pass', durationMs: performance.now() - start });
    } catch (error) {
      results.push({
        fullName,
        status: 'fail',
        error: error instanceof Error ? error.message : String(error),
        durationMs: performance.now() - start,
      });
    }
  }
  report();
  globalThis.dispatchEvent?.(
    new CustomEvent('node:test:done', { detail: { results: [...results] } }),
  );
}

function scheduleRun() {
  if (runScheduled) return;
  runScheduled = true;
  // Queue the actual run as a microtask: every `describe`/`it` call in the importing module's
  // synchronous top-level body has to register first, exactly like Node's real test runner waits for
  // the whole file to load before it starts executing any case.
  runPromise = Promise.resolve().then(runQueued);
}

/** @param {string} name @param {() => void} fn */
export function describe(name, fn) {
  describeStack.push(name);
  try {
    fn();
  } finally {
    describeStack.pop();
  }
}

/** @param {string} name @param {() => void | Promise<void>} fn */
export function it(name, fn) {
  queue.push({ fullName: currentPrefix() + name, fn });
  scheduleRun();
}

/** Node's `test()` is the flat, non-nested form of `it()` - same registration, same runner. */
export const test = it;

/**
 * Not part of Node's real API - this shim's own hook for a host page to wait on the run and read
 * results back programmatically, since there is no process exit code to check in a browser tab.
 * @returns {Promise<TestResult[]>}
 */
export function getResults() {
  return (runPromise ?? Promise.resolve()).then(() => [...results]);
}

export default { describe, it, test, getResults };
