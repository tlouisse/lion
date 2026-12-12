# A Lion app bundled with rollup and the real open-wc plugins

A client/server example in the literal sense. `client/` is the input - an `index.html` and the module it
names - and it is a plain folder with no build config in it. Everything rollup does happens in `server/`:
`server/build.js` runs rollup with the real `@open-wc/building-rollup` package, and `server/serve.js`
serves the output. The browser loads one bundle and nothing else. Nothing here imitates rollup.

## Run it

```bash
npm install          # isolated: this folder is excluded from the monorepo workspaces
npm run build        # server/build.js runs server/rollup.config.js: client/ -> client/dist/
npm start            # server/serve.js: serves dist/ on http://localhost:4321
```

## What the build actually is

`server/rollup.config.js` uses `createSpaConfig` from `@open-wc/building-rollup@3.0.2` - the preset that reads
the `<script type="module">` out of `client/index.html` and carries the real plugin stack:

| plugin                                | what it does here                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------- |
| `@rollup/plugin-node-resolve`         | resolves `lit` and `@lion/ui/...` from `node_modules`                                 |
| `@rollup/plugin-babel`                | transpiles with the open-wc browser targets                                           |
| `@rollup/plugin-terser`               | minifies                                                                              |
| `@web/rollup-plugin-html`             | takes `index.html` as input, writes the hashed script tag back into `dist/index.html` |
| `@web/rollup-plugin-polyfills-loader` | feature-detected polyfills for older browsers                                         |

The output is split by `manualChunks` in `server/rollup.config.js` **per Lion system**, so the report answers
"what does each one cost" instead of one number: `lion-forms`, `lion-overlays`, `lion-core`,
`lion-localize`, `lion-components` (the rest), `vendor` (everything else from `node_modules`) and `app`.

Measured on this checkout (`rollup 3.30.0`, `@open-wc/building-rollup 3.0.2`):

| bundle               |  bytes | what                                                                                         |
| -------------------- | -----: | -------------------------------------------------------------------------------------------- | -------------- |
| `vendor-*.js`        | 66,568 | `lit`, `lit-html`, `@popperjs`, `@bundled-es-modules/message-format`, `@lit-labs/ssr-client` |
| `lion-forms-*.js`    | 38,614 | form-core, input, button                                                                     |
| `lion-overlays-*.js` | 32,710 | the mixin, the manager and the configurations - not the controller                           |
| `lion-localize-*.js` |  9,715 | the localize system                                                                          |
| `lion-core-*.js`     |  8,111 | base classes and helpers                                                                     |
| app chunk            |  5,447 | `client/app.js` plus the definition shims                                                    |
| `*.css`              |    349 | the stylesheet, extracted                                                                    | eet, extracted |

Eager total 161,165 B (the hydration half of `@lit-labs/ssr-client` is 5.6 kB of it). 36 chunks / 22,987 B stay lazy: the overlay controller (19,248 B, fetched on the
first open - a dialog nobody opens never loads it) and 35 locale files (3,739 B, one per locale).

Nothing that is not imported is in there: `lion-select` has no import, so no chunk carries it.

## Why its own install

`@open-wc/building-rollup@3.0.2` peers `rollup ^3.21.0`; the monorepo carries rollup 2.80 (root) and 4.65
(portal). Rather than force one of those or add the whole babel/terser/workbox stack to every install, this
folder is excluded from the workspaces (`!packages-node/open-wc-rollup-example` in the root `package.json`)
and has its own lockfile. It is a dev example, installed on demand.

`rollup` is therefore not a direct dependency here: it arrives as the preset's peer (npm installs peers since
v7) and lands in `node_modules/.bin`. Declaring it would trip the repo's `scripts/lint-versions.js`, which
wants one rollup version across the repository and reads this folder too - the monorepo is on 4.x, the preset
wants 3.x. The lockfile pins `rollup@3.30.0`, so the install is still reproducible.

## The app

`client/app.js` imports two systems of `@lion/ui` - forms (`lion-input`, `lion-button`) and overlays
(`lion-dialog`, `lion-tooltip`, `lion-drawer`) - and renders them with `lit`. The overlays open on click and
render into Lion's own overlay container, so the demo exercises real overlay machinery, not just definitions. Lion components are unstyled by design - a design system's skin lives outside the component - so the
page shows the browser's own input chrome; the wiring, the model value and the click handler are Lion's.

## Running the build from the playground

The playground tab shows these files and has a **Run server/build.js** button. In dev that button POSTs to
`/open-wc-rollup/build`, an Astro dev-only endpoint that runs this same `server/build.js` and answers with the
report; the tab then refetches the generated files and reloads the preview. A static deploy has no Node, so
the endpoint answers 501 and the tab says so instead of pretending.

## Structure

```
client/            # the input: index.html + app.js, nothing to configure
server/rollup.config.js  # the build itself: rollup + the open-wc preset
server/build.js         # runs that config (three lines)
server/serve.js   # serves dist/
client/dist/       # the build output the browser loads
```

## SSR: `lit-ssr` as a rollup plugin

`npm run build:ssr` renders the app on the server and writes the result into the built `index.html` as
declarative shadow DOM; `npm run start:ssr` serves that build on port 4322 next to the normal one (4321).

There is no first-party `lit-ssr` rollup plugin, and there does not need to be one: SSR is a `render()`
call, so `server/rollup-plugin-lit-ssr.js` is a `writeBundle` hook that shells out to
`server/prerender.js`. It runs in a child process on purpose - the SSR DOM shim installs globals that must
not leak into rollup's process, and it has to be installed before any component module is evaluated.

Both entries render `client/app-template.js`; `client/app.js` hydrates when the container already has
markup (`hydrate()` from `@lit-labs/ssr-client`) and renders when it does not.

Measured (Chromium, 4x CPU throttle, 150 ms latency, 1.6 Mbit/s), content-of-`#app` present at:

| build               | content at |      DCL |     load |     html |
| ------------------- | ---------: | -------: | -------: | -------: |
| `npm run build`     |   1,412 ms | 1,504 ms | 1,509 ms |  1,248 B |
| `npm run build:ssr` | **220 ms** | 1,254 ms | 1,259 ms | 23,165 B |

The ssr page also has its content with JavaScript disabled (the text and the shadow roots are in the
HTML); the client build cannot.

What the server render needed beyond `@lit-labs/ssr`, all of it in `server/prerender.js`:

- `globalThis.Node` - the shim installs `document` but not the `Node` constructor, and form-core reads
  `Node.DOCUMENT_POSITION_*` while its module evaluates;
- `globalThis.window` - `@open-wc/scoped-elements` reads `window.scopedElementsVersions` at module scope;
- listener `this` - the shim calls listeners as `listener(event)`, the DOM uses the current target, and
  Lion dispatches form events during construction;
- `Element.prototype.children` - a browser element always has the list, the shim element only after
  children are appended.

`FormControlMixin.__getDirectSlotChild` was the one Lion-side fix (`this.children ?? []`).
