# @lion/node-demo-runner — known limitations

This runner lets a demo `import` real Node builtins in a browser tab. None of this is a real Node
process: every builtin is either a JS shim against an in-memory structure, a genuine browser primitive
wearing a Node-shaped API, or — for one builtin, opt-in — a genuine `Worker` thread running code this
runner already has a url for. Where it stops working, and why, is documented here rather than left to
be discovered as a silent wrong answer.

## Builtins

Call `getCompatibilityReport({ useKernel })` (`src/browser/shims/registry.js`) to get this as data — the
table below is a snapshot of running it.

| Builtin                                                                                                                                                       | Status                                   | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assert`, `buffer`, `console`, `events`, `fs`, `fs/promises`, `os`, `path`, `perf_hooks`, `process`, `querystring`, `string_decoder`, `timers`, `url`, `util` | **COVERED**                              | Pure computation, or a browser API with the same shape. `fs` is an in-memory filesystem (a JS object tree), not a real disk.                                                                                                                                                                                                                                                                                                                                                     |
| `worker_threads`                                                                                                                                              | **PARTIAL**                              | A genuine `Worker` behind the API — real capability, real thread. `workerData` travels via the worker's url hash (no other channel is ready before its first line runs). The filesystem shim is per-realm: a worker gets its _own_ empty in-memory filesystem, not the main thread's. No `SharedArrayBuffer` (needs COOP/COEP cross-origin isolation, which this deployment does not set), no `receiveMessageOnPort` (needs a synchronous port read, which a browser cannot do). |
| `child_process`                                                                                                                                               | **UNCOVERED by default, PARTIAL opt-in** | See [child_process](#child_process) below.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `crypto`                                                                                                                                                      | PARTIAL                                  | WebCrypto behind the common hashes and random; no X509, key formats or ciphers beyond AES-GCM.                                                                                                                                                                                                                                                                                                                                                                                   |
| `stream`                                                                                                                                                      | PARTIAL                                  | No streaming filesystem in a browser; a package that pipes files needs a real runtime.                                                                                                                                                                                                                                                                                                                                                                                           |
| `zlib`                                                                                                                                                        | PARTIAL                                  | Only if the package bundles its own browser-compatible zlib; not provided by this registry.                                                                                                                                                                                                                                                                                                                                                                                      |
| `net`, `tls`, `http`, `http2`, `https`, `dgram`                                                                                                               | **UNCOVERED, no opt-in possible**        | Need a raw socket, which no browser tab exposes — not a missing shim, a sandbox boundary. See [why no WASM fixes this](#why-not-wasm).                                                                                                                                                                                                                                                                                                                                           |
| `child_process` (real OS binary), `cluster`                                                                                                                   | **UNCOVERED, no opt-in possible**        | Need a real OS process fork, which the kernel variant below does not provide.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `inspector`, `v8`                                                                                                                                             | UNCOVERED                                | Need V8-embedder-level hooks a browser page never gets.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `vm`                                                                                                                                                          | UNCOVERED                                | Needs an isolated-context primitive Node gets from V8's embedder API. A browser's nearest equivalent (a separate-realm `Worker` or a sandboxed iframe) only gives _async_ cross-realm calls — real `vm.runInContext()` is synchronous. Not built here; see [Possible follow-up](#possible-follow-up).                                                                                                                                                                            |
| `module`, `readline`, `repl`, `tty`                                                                                                                           | UNCOVERED                                | `module`: no CommonJS loader in a browser. `readline`/`repl`/`tty`: no real terminal to attach to; a demo could get a cosmetic in-page terminal UI, not the real API.                                                                                                                                                                                                                                                                                                            |

## `child_process`

`spawn()`/`exec()` are **opt-in** (`getShimImportMapEntries(url, { useKernel: true })` /
`buildFenceImportMap(..., { useKernel: true })`): most demos never call `registerProgram()`, and get
today's plain `ENOENT` with no extra module loaded — the kernel variant is a deliberate swap, not a
silent default.

**What it is:** `spawn(name, args)` and `exec(command, callback)` run a program **this demo itself
registered** with `registerProgram(name, moduleUrl)` — a bundled JS module exporting
`main(argv, { stdout, stderr })` — as a genuine `Worker` thread (`src/browser/shims/kernel/`, reusing
`worker-threads.js`'s `Worker` class rather than reimplementing thread isolation).

**What it is not, and cannot become without a real OS process:**

- **No real OS binary.** `spawn('ffmpeg', ...)` will never work here — `ffmpeg` is not a url this
  runner has. A real OS binary needs a real OS process, full stop; WASM-compiling it is a separate,
  per-binary effort (see below), not something this layer unlocks generically.
- **No shell.** `exec()`'s command string is split by this file's own `parseCommandLine` — whitespace
  and a pair of matching quotes, nothing else. No pipes (`|`), no redirects (`>`), no globbing, no
  environment-variable expansion, no chaining (`&&`, `;`). A command that needs any of those needs a
  real shell, which a browser tab does not have.
- **No `fork()` with Node's IPC channel** — use `worker_threads.Worker` directly for that; a kernel
  "child process" is a `Worker`, nothing more.
- **No real signals.** `kill()` terminates the worker outright; `SIGTERM` vs `SIGKILL` are
  indistinguishable here.

## Why not WASM? {#why-not-wasm}

WASM does **not** grant a browser tab new OS capability. It runs inside the exact same sandbox as JS —
no raw socket, no process spawn, no filesystem beyond what the page already has, with or without WASM.
StackBlitz's WebContainers looks like it breaks this, but does not:

- Its _local_ part (process/filesystem/scheduling) is a from-scratch kernel compiled to WASM — genuinely
  more capable than this runner's plain-JS shims for things like process-tree semantics and a richer
  virtual filesystem (watchers, symlinks) — but still **no raw socket, no real OS binary**, same ceiling
  as here.
- Its _network_ access (`fetch`/`http` to a real external host) is **not** inside that WASM layer at
  all — it is proxied through StackBlitz's own cloud relay infrastructure, a server, not a browser
  trick. Reproducing it needs a server we would have to host and maintain, independent of WASM.
- Its _native binary_ support (e.g. a real `python`) only exists for binaries **StackBlitz itself**
  WASM-compiled in advance. A package that `spawn()`s an arbitrary system binary does not work there
  either — the ceiling is the same, only the list of "binaries someone already compiled" is longer.

Compiling a specific tool to WASM ourselves (Emscripten/wasi-sdk) is legitimate, general-purpose work
anyone can do for a _pure-computation_ binary — same category as StackBlitz's own effort, not a secret
they have and we lack. It was deliberately not pursued here: no net new builtin capability for the
`UNCOVERED` list above, only a possible future `registerProgram()` target.

## Possible follow-up {#possible-follow-up}

- **`vm` kernel variant**: an isolated realm via a sandboxed, `allow-same-origin`-disabled iframe,
  giving `createContext`/`runInContext` semantics — necessarily **async only** (no `SharedArrayBuffer`
  - `Atomics.wait` here, so no synchronous cross-realm call), a real semantic gap from Node's synchronous
    `vm.runInContext()`. Not built; flagged as the natural next PARTIAL candidate, same opt-in pattern as
    `child_process`.
- **Richer `fs`**: watchers and symlinks are pure data-structure work, no OS boundary — buildable without
  a kernel at all, just more shim code.

## A separate, non-shim limitation: scoped custom-element hydration

Not a shim gap — a declarative-shadow-DOM + custom-element-upgrade ordering problem, worth naming here
because it looks similar from the outside ("the demo gives a wrong answer") but has nothing to do with
Node compatibility:

A server-rendered page with two custom elements of the _same tag name_ but a _different_ implementation
per shadow root (via a scoped `CustomElementRegistry`) upgrades **both** to whichever implementation was
registered **globally first**, the moment the browser's HTML parser meets the tag inside a declarative
shadow root (`<template shadowrootmode="open">`) — strictly before any hydration JS runs. Custom-element
upgrade is a one-way operation per spec: there is no API to re-upgrade an element to a different
constructor afterward. There is currently no browser-level way to associate a declarative shadow root
with a specific `CustomElementRegistry` _before_ the parser upgrades the elements inside it — the real
v1 feature (`attachShadow({ customElements })`) is a JS call, too late for anything the parser already
decided. Fixing this needs a browser/spec capability that does not exist yet, not a shim.
