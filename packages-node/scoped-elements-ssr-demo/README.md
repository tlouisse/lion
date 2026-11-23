# ScopedElementsMixin SSR demo (`lion-next`)

Demoes the three scoped-custom-element-registry polyfill/mixin combinations for running
`@lion/ui` under SSR + declarative shadow DOM, built on PR #2899
(`poc/scoped-registry-spec-v1`), which left the real server half ("emitting the marker
attributes from a `@lit-labs/ssr` renderer, and hydration into a claimed root") open. This
package is that server half, plus a harness that renders with `@lit-labs/ssr` in real Node
and hydrates in a real headless Chromium per scenario.

Mixins compared:
- **old**: `@open-wc/scoped-elements@3`'s mixin directly (what `origin/master`'s published
  `ScopedElementsMixin` wraps) - speaks only the 0.x contract, no declarative-shadow-DOM
  awareness.
- **hybrid**: this branch's `ScopedElementsMixinV4`
  (`packages/ui/components/core/src/ScopedElementsMixinV4.js`) - detects 0.x vs 1.x at
  runtime, and reuses/claims an existing declarative shadow root instead of replacing it.

## Scenarios and measured results

Run with `npm run demo:a` / `demo:b` / `demo:c` / `demo:all` (needs `pnpm install` once).
Each scenario server-renders with `@lit-labs/ssr`, then loads the markup + polyfill(s) in
Chromium and reports what actually happened. Full pages are saved to `.tmp/*.html`.

### A - old polyfill (v0) + old mixin — today's baseline

```
hostCount: 1, childTexts: ["child ok"], consoleErrors: []
```
Works. This is the 0.x-only world everyone runs today, no declarative shadow DOM involved
(the old mixin's own module is not SSR-safe at all: `@open-wc/scoped-elements/html-element.js`
reads `window.scopedElementsVersions` unconditionally at module top level, so even calling
`@lit-labs/ssr`'s `render()` on it crashes with `ReferenceError: window is not defined` unless
`globalThis.window` is shimmed first - see `scripts/run-scenario.mjs`).

### B - new polyfill (v1, forced) + old mixin — scenario to avoid

```
hostCount: 0, childTexts: [], consoleErrors: [
  "TypeError: ((intermediate value) ?? l2).importNode is not a function"
]
```
Breaks, as predicted. The old mixin's `attachShadow` always builds a 0.x-shaped
`attachShadow({ customElements, registry })` call; under the 1.x polyfill the resulting root
has no `importNode`, and lit-html's custom-element binding throws the moment it tries to
clone the child's template into it.

### C - hybrid: new polyfill (v1, forced) + both mixins, one page

```
hydration: { ok: true, claimed: ["demo-ssr-hybrid-host-93337732"], unscoped: [], unknown: [] }
childTexts: ["child ok", "child ok"], consoleErrors: [ same importNode TypeError as B ]
```
- the **hybrid host**'s declarative shadow root is claimed via
  `hydrateScopedRegistries()`/`claimScopedRegistry` and renders correctly;
- the **old-mixin host**, placed on the very same page, still throws the identical
  `importNode` error as scenario B and its server rendered shadow content is silently wiped
  (`shadowRoot.innerHTML` comes back empty - platform `attachShadow` replaces a declarative
  root instead of erroring, measured by re-inspecting the saved page).

This is the exact trade-off from the brief: a polyfill/runtime that can serve *both* API
generations does not make an old-mixin component safe - the old mixin itself has no
declarative-shadow-DOM or 1.x-registry awareness, so every environment capable of native or
1.x support still has to detect "is this component on the old mixin" before it can safely
skip loading the (heavy) polyfill. Fixing that detection is a mixin-level job (already mostly
done on this branch, see `cf14eae87` "keep the 0.x-era public surface of ScopedElementsMixin"
and `ScopedElementsMixinV4`'s runtime contract detection), not a polyfill-level one.

## Layout

- `src/demo-elements.js` - the shared child + the two host flavours.
- `src/render.js` - the server render step (`@lit-labs/ssr`), plus splicing the hydration
  marker attributes onto the hybrid host's opening tag (the stand-in for a real server
  integration - `@lit-labs/ssr` itself has no hook to add attributes to a host from inside a
  mixin's `render()`, so a real integration would do this in the server's render pipeline).
- `scripts/run-scenario.mjs` - server render -> inline-polyfill HTML page -> Chromium -> report.
- `test-node/` - the same three scenarios as mocha assertions, for CI.
