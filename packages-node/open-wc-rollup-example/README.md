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

The output is split by `manualChunks` in `server/rollup.config.js`, so the report can answer "how big is
Lion here" without guessing: `lion-*` is `@lion/ui`, `vendor-*` is everything else from `node_modules`,
`app` is this app's own code.

Measured on this checkout (`rollup 3.30.0`, `@open-wc/building-rollup 3.0.2`):

| bundle               | bytes  | what                           |
| -------------------- | ------ | ------------------------------ |
| `lion-f4262d9b.js`   | 85,197 | `@lion/ui` and its own imports |
| `vendor-ee858ee5.js` | 18,733 | `lit`, `lit-html`, `@lit/*`, … |
| `0ab023df.js` (app)  | 457    | `client/app.js`                |
| `ef060af6.css`       | 210    | the stylesheet, extracted      |

`lion-input` and `lion-button` are in the Lion bundle, `lion-select` is **not** - it is never imported,
and `treeshake` drops it.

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

`client/app.js` imports two `@lion/ui` define modules and renders a `lion-input` plus a `lion-button` with
`lit`. Lion components are unstyled by design - a design system's skin lives outside the component - so the
page shows the browser's own input chrome; the wiring, the model value and the click handler are Lion's.

## Structure

```
client/            # the input: index.html + app.js, nothing to configure
server/rollup.config.js  # the build itself: rollup + the open-wc preset
server/build.js         # runs that config (three lines)
server/serve.js   # serves dist/
client/dist/       # the build output the browser loads
```
