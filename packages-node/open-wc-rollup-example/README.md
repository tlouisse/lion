# A Lion app bundled with rollup and the real open-wc plugins

A client/server example in the literal sense: `npm run build` is the server-side step (Node, real rollup,
the real `@open-wc/building-rollup` package), `node server.mjs` serves what it produced, and the browser
loads one bundle. Nothing here imitates rollup in the browser.

## Run it

```bash
npm install          # isolated: this folder is excluded from the monorepo workspaces
npm run build        # index.html + src/app.js -> dist/
npm start            # serves dist/ on http://localhost:4321
```

## What the build actually is

`rollup.config.mjs` uses `createSpaConfig` from `@open-wc/building-rollup@3.0.2` - the preset that reads
the `<script type="module">` out of `index.html` and carries the real plugin stack:

| plugin                                | what it does here                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------- |
| `@rollup/plugin-node-resolve`         | resolves `lit` and `@lion/ui/...` from `node_modules`                                 |
| `@rollup/plugin-babel`                | transpiles with the open-wc browser targets                                           |
| `@rollup/plugin-terser`               | minifies                                                                              |
| `@web/rollup-plugin-html`             | takes `index.html` as input, writes the hashed script tag back into `dist/index.html` |
| `@web/rollup-plugin-polyfills-loader` | feature-detected polyfills for older browsers                                         |

Measured on this checkout (`rollup 3.30.0`, `@open-wc/building-rollup 3.0.2`):

- entry bundle `dist/b28865f1.js`: **100,076 bytes** (minified), 37 files / 104 kB precached total;
- `lion-input` and `lion-button` are in the bundle, `lion-select` is **not** - it is never imported, and
  `treeshake` drops it.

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

`src/app.js` imports two `@lion/ui` define modules and renders a `lion-input` plus a `lion-button` with
`lit`. Lion components are unstyled by design - a design system's skin lives outside the component - so the
page shows the browser's own input chrome; the wiring, the model value and the click handler are Lion's.
