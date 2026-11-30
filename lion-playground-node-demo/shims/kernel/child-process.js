/**
 * `child_process` — optional kernel variant (PARTIAL, opt-in).
 *
 * `spawn()` can only run a "program" this demo itself registered - a bundled JS module exporting
 * `main(argv, { stdout, stderr })` - via `registerProgram(name, moduleUrl)`. There is no way to launch
 * a real OS binary from a browser tab, with or without WASM: this does not emulate that. What it gives
 * is spawn()/EventEmitter/stdio semantics for code the demo bundles itself, running on an actual
 * separate thread - the same `Worker` primitive `worker_threads.js` already exposes, reused here
 * rather than reimplemented, so a kernel-spawned process is a genuine OS thread underneath, just one
 * that can only run code this runner already has a url for.
 *
 * Not in this file: `fork()` (that is `worker_threads.Worker` directly, not a child process) and
 * `execFile()` (same gap as `exec()` minus the string-splitting, trivial to add if a demo needs it).
 * `kill()` sends nothing other than terminating the worker (`SIGKILL`/`SIGTERM` are indistinguishable
 * here - a worker is terminated or it is not). `exec()`'s command string goes through this file's own
 * `parseCommandLine` (whitespace + simple quoting), not a shell - no pipes, redirects or globbing.
 */
import { EventEmitter } from '../events.js';
import { Worker } from '../worker-threads.js';

/** @type {Map<string, string>} program name -> module url */
const programs = new Map();

let nextPid = 1;

/**
 * @param {string} name the "command" a demo will pass to spawn()
 * @param {string | URL} moduleUrl a module exporting `main(argv, {stdout, stderr})`
 */
export function registerProgram(name, moduleUrl) {
  programs.set(name, String(moduleUrl));
}

/** @returns {ReadonlyArray<string>} every registered program name, for a demo that wants to list them */
export function listPrograms() {
  return [...programs.keys()];
}

class ChildProcess extends EventEmitter {
  constructor() {
    super();
    this.stdout = new EventEmitter();
    this.stderr = new EventEmitter();
    this.stdin = { write: () => false, end: () => {} };
    this.pid = nextPid;
    nextPid += 1;
    this.exitCode = null;
    this.killed = false;
    /** @type {import('../worker-threads.js').Worker | null} */
    this._worker = null;
  }

  /** @param {string} [_signal] unused - a worker is terminated or it is not; see the file header */
  kill(_signal = 'SIGTERM') {
    // eslint-disable-line no-unused-vars
    if (this.killed || this.exitCode !== null) return false;
    this.killed = true;
    this._worker?.terminate();
    queueMicrotask(() => {
      this.emit('exit', null, 'SIGTERM');
      this.emit('close', null, 'SIGTERM');
    });
    return true;
  }
}

/**
 * @param {string} command a name registered with `registerProgram`, not an OS binary
 * @param {string[]} [args]
 * @param {{env?: Record<string, string>}} [options]
 * @returns {ChildProcess}
 */
export function spawn(command, args = [], _options = {}) {
  // eslint-disable-line no-unused-vars
  // _options kept in the signature to match Node's real spawn(command, args, options) shape - this
  // shim has no env/cwd/stdio options to apply yet.
  const child = new ChildProcess();
  const modulePath = programs.get(command);
  if (!modulePath) {
    queueMicrotask(() => {
      const error = new Error(`spawn ${command} ENOENT`);
      // @ts-expect-error - matching Node's spawn error shape, not the base Error constructor
      error.code = 'ENOENT';
      // @ts-expect-error
      error.syscall = 'spawn';
      // @ts-expect-error
      error.path = command;
      child.emit('error', error);
    });
    return child;
  }

  const entryUrl = new URL('./child-process-worker-entry.js', import.meta.url);
  const worker = new Worker(entryUrl, { workerData: { modulePath, argv: [command, ...args] } });
  child._worker = worker;

  worker.on('message', data => {
    if (!data || typeof data !== 'object') return;
    if (data.stream === 'stdout') child.stdout.emit('data', data.chunk);
    else if (data.stream === 'stderr') child.stderr.emit('data', data.chunk);
    else if (data.type === 'exit') {
      if (child.killed) return; // kill() already reported the exit
      child.exitCode = data.code ?? 0;
      worker.terminate();
      child.emit('exit', child.exitCode, null);
      child.emit('close', child.exitCode, null);
    }
  });
  worker.on('error', error => child.emit('error', error));

  return child;
}

/**
 * Splits a command *string* the way `exec()` needs it, because there is no shell to hand it to.
 *
 * This only understands whitespace and a pair of matching `"`/`'` quotes around one argument - no
 * pipes, no redirects (`>`, `|`), no globbing, no environment-variable expansion, no chaining (`&&`,
 * `;`). A command that needs any of those needs a real shell, which a browser tab does not have.
 *
 * @param {string} command
 * @returns {string[]}
 */
export function parseCommandLine(command) {
  const matches = command.match(/"[^"]*"|'[^']*'|\S+/g) || [];
  return matches.map(part => part.replace(/^(["'])(.*)\1$/, '$2'));
}

/**
 * `exec()` — `spawn()` plus buffered stdout/stderr and a Node-shaped `(error, stdout, stderr)`
 * callback. The command is a single string split by `parseCommandLine`, not run through a shell: a
 * demo that writes `exec('registered-name --flag')` gets `spawn('registered-name', ['--flag'])`
 * underneath, nothing more. A non-zero exit becomes the callback's `error` (with `.code` and `.cmd`,
 * matching Node), exactly as real `exec()` does - `spawn()` alone leaves that to the caller.
 *
 * @param {string} command
 * @param {{env?: Record<string, string>} | ((error: Error | null, stdout: string, stderr: string) => void)} [optionsOrCallback]
 * @param {(error: Error | null, stdout: string, stderr: string) => void} [maybeCallback]
 * @returns {ChildProcess}
 */
export function exec(command, optionsOrCallback, maybeCallback) {
  const options = typeof optionsOrCallback === 'function' ? {} : optionsOrCallback || {};
  const callback = typeof optionsOrCallback === 'function' ? optionsOrCallback : maybeCallback;
  const [name, ...args] = parseCommandLine(command);
  const child = spawn(name, args, options);

  let stdoutBuffer = '';
  let stderrBuffer = '';
  child.stdout.on('data', chunk => {
    stdoutBuffer += chunk;
  });
  child.stderr.on('data', chunk => {
    stderrBuffer += chunk;
  });
  child.on('error', error => {
    callback?.(error, stdoutBuffer, stderrBuffer);
  });
  child.on('exit', code => {
    if (code === 0 || code === null) {
      callback?.(null, stdoutBuffer, stderrBuffer);
      return;
    }
    const error = new Error(`Command failed: ${command}\n${stderrBuffer}`);
    // @ts-expect-error - matching Node's exec error shape
    error.code = code;
    // @ts-expect-error
    error.cmd = command;
    callback?.(error, stdoutBuffer, stderrBuffer);
  });

  return child;
}

export default { spawn, exec, registerProgram, listPrograms, parseCommandLine };
