import lit from '@lion/astro-lit';
import { defineConfig } from 'astro/config';
import { mdjsParse, mdjsStoryParse, mdjsSetupCode } from '@mdjs/core';
import pagefind from 'astro-pagefind';
import { createReadStream, cpSync, existsSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, normalize } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { remarkProcessDemos } from './src/utils/remark-plugins/remark-process-demos.mjs';
import { remarkModifiedTime } from './src/utils/remark-plugins/remark-modified-time.mjs';
import { remarkRewriteMdLinks } from './src/utils/remark-plugins/remark-rewrite-md-links.mjs';
import { parseDepsUrlPath } from '@lion/playground/src/node/parseDepsUrlPath.js';

// The node-demo-runner's generated assets (host.js, the engine, the scoped-elements polyfills, …)
// live outside Astro's publicDir on purpose: Vite's dev server refuses to serve a publicDir file
// through its module graph ("Failed to load url ...; this file is in /public ... and therefore
// should not be imported from source code"), and the runner's own host.js does exactly that
// (`import(assetsBase + 'host.js')`). Keeping the source in `node-demo-assets/` sidesteps that
// restriction in dev (served below via a plain static middleware) while the build hook further
// down copies the same tree into `_site/lion-playground-node-demo/`, so the served URL
// (`${base}lion-playground-node-demo/...`) is identical in dev and in the built site.
const nodeDemoAssetsDir = fileURLToPath(new URL('./node-demo-assets', import.meta.url));
const nodeDemoAssetsUrlBase = '/lion-playground-node-demo';

/** @type {import('vite').Plugin} */
const serveNodeDemoAssets = {
  name: 'serve-node-demo-assets',
  configureServer(server) {
    server.middlewares.use(nodeDemoAssetsUrlBase, (req, res, next) => {
      const relative = normalize(decodeURIComponent(req.url.split('?')[0] || '/'));
      const filePath = join(nodeDemoAssetsDir, relative);
      if (!filePath.startsWith(nodeDemoAssetsDir) || !existsSync(filePath) || !statSync(filePath).isFile()) {
        next();
        return;
      }
      if (filePath.endsWith('.js') || filePath.endsWith('.mjs')) {
        res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
      }
      createReadStream(filePath).pipe(res);
    });
  },
};

/** @type {import('vite').Plugin} */
const copyNodeDemoAssetsOnBuild = {
  name: 'copy-node-demo-assets-on-build',
  apply: 'build',
  closeBundle() {
    if (!existsSync(nodeDemoAssetsDir)) return;
    const outDir = fileURLToPath(new URL('../_site/lion-playground-node-demo', import.meta.url));
    cpSync(nodeDemoAssetsDir, outDir, { recursive: true });
  },
};

// `/deps/<package>/<path>` is the node-demo-runner's and lion-playground's import-map url scheme for
// every vendored package (see `packages-node/lion-playground/src/cli/vendorImportMapTargets.js`'s own
// comment: a static deploy serves only the build output, so the entries resolve to `<destination>/deps/
// <package>/...` there). That copy only happens at build time (`prepare-node-demo:vendor`, writing into
// `_site/`) - `astro dev` never runs it, so every `/deps/...` url 404s in dev and an entry that imports
// a bare specifier through the map (`lit`, `@lit-labs/ssr`) fails to link. Chrome's own error for that
// - "Failed to fetch dynamically imported module" - reads exactly like the dynamic entry import itself
// failed over the network; it does not, and the network panel shows the entry's own request finishing
// at 200. The missing piece is one of its *static* imports, not the entry. This middleware serves the
// same url scheme straight from node_modules (raw files, not through package.json `exports` - the
// vendoring script copies whole package folders for the same reason: a subpath that is not an explicit
// export, like `@lit-labs/ssr/lib/render-result.js`, cannot otherwise be resolved at all), so dev needs
// no vendoring step and never 404s on a package this way.
const require = createRequire(import.meta.url);
const execFileAsync = promisify(execFile);

/** @type {import('vite').Plugin} */
const serveDepsFromNodeModules = {
  name: 'serve-deps-from-node-modules',
  configureServer(server) {
    server.middlewares.use('/deps', (req, res, next) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0] || '').replace(/^\//, '');
      // playground-elements' own bare-specifier resolver (used whenever a project's import map has no
      // *exact* key for a specifier - a package-root import with no subpath is common, see its
      // `_handleBareSpecifier` in the minified `playground-typescript-worker.js`) does not consult this
      // project's import map at all; it always falls back to fetching from a CDN (`cdnBaseUrl`, unpkg.com
      // by default) and stamps the resolved file in as `<pkg>@<version>/<path>` - WITH the version baked
      // into the package segment, unlike this middleware's own `/deps/<pkg>/<path>` scheme (no version).
      // Left unhandled, that mismatch sends every such lookup to the real unpkg.com instead of this dev
      // server's own node_modules, which 404s on any transitive file unpkg happens not to have at the
      // exact guessed subpath (measured: @lit-labs/ssr's own node-fetch dependency) - the render-entry's
      // own request still reports 200, so the only visible symptom is "Failed to fetch dynamically
      // imported module" against the entry, the same deceptive error the url-scheme comment above
      // documents for the plain missing-deps case. `parseDepsUrlPath` (unit-tested, see its own test
      // file) strips a trailing `@<version>` before this middleware's own, version-less, name lookup
      // runs, so `<playground-project>`'s `cdnBaseUrl` can be pointed at this same `/deps` endpoint
      // instead of unpkg - every lookup then always resolves from what is actually installed, whichever
      // of the two url shapes asked for it.
      const { packageName, rest } = parseDepsUrlPath(urlPath);
      let packageDir;
      try {
        // A package.json subpath export is often not declared (or the package has no root '.' export
        // at all - `require.resolve('@lion/ui')` itself throws for exactly that reason), so this uses
        // `resolve.paths` to find candidate node_modules directories instead of resolving any file -
        // then checks each candidate's own `package.json` name against the requested package, so
        // landing in the wrong node_modules (a workspace vs. a dependency's own nested copy) can't happen.
        for (const candidateRoot of require.resolve.paths(packageName) || []) {
          const candidate = join(candidateRoot, packageName, 'package.json');
          if (!existsSync(candidate)) continue;
          try {
            if (JSON.parse(readFileSync(candidate, 'utf8')).name === packageName) {
              const dir = dirname(candidate);
              // A package name can be installed twice - a workspace copy and the root copy - and the
              // import map may name a file that only one of them carries: `rollup` is 4.x in the portal
              // and 2.x at the root, and the node-demo map points at the 2.x browser build. Prefer the
              // installation that actually has the file the map asked for, and keep the first match as
              // the fallback for the subpath-export path below.
              if (existsSync(normalize(join(dir, rest)))) {
                packageDir = dir;
                break;
              }
              if (!packageDir) packageDir = dir;
            }
          } catch {
            // Not valid JSON / no name field: keep looking.
          }
        }
        if (!packageDir) throw new Error(`no matching package.json for ${packageName}`);
      } catch {
        next();
        return;
      }
      const filePath = normalize(join(packageDir, rest));
      if (filePath.startsWith(packageDir) && existsSync(filePath) && statSync(filePath).isFile()) {
        if (filePath.endsWith('.js') || filePath.endsWith('.mjs')) {
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
        }
        createReadStream(filePath).pipe(res);
        return;
      }
      // The generated import map can disagree with what is actually installed - a version dropped an
      // `esm/` subfolder a path still names, or moved a file out of it. Two fallbacks, tried in order:
      //  1. the same relative path with every `esm/` segment stripped (`dist/esm/x.js` -> `dist/x.js`)
      //     - this keeps the file's *own* relative imports to its siblings resolving correctly, which
      //     resolving through `exports` below cannot: serving a different file's bytes at the originally
      //     requested url leaves its sibling imports still asking for the old (missing) directory.
      //  2. resolving the url's file name (minus extension) as a subpath export (`entities/decode`, not
      //     `entities/dist/esm/decode.js`) - for a file genuinely moved to a different directory, not
      //     just missing one `esm/` segment.
      const strippedPath = normalize(join(packageDir, rest.replace(/(^|\/)esm\//, '$1')));
      if (strippedPath !== filePath && strippedPath.startsWith(packageDir) && existsSync(strippedPath) && statSync(strippedPath).isFile()) {
        res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
        createReadStream(strippedPath).pipe(res);
        return;
      }
      const guessedSubpath = rest.replace(/\.m?js$/, '').replace(/^.*\//, '');
      const guessedSpecifier =
        !guessedSubpath || guessedSubpath === 'index' ? packageName : `${packageName}/${guessedSubpath}`;
      try {
        const resolved = require.resolve(guessedSpecifier);
        if (resolved.startsWith(packageDir) && statSync(resolved).isFile()) {
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
          createReadStream(resolved).pipe(res);
          return;
        }
      } catch {
        // No such subpath export either - genuinely missing, fall through to 404 below.
      }
      next();
    });
  },
};

// The open-wc rollup example (`packages-node/open-wc-rollup-example`) builds with real rollup and the real
// `@open-wc/building-rollup` preset in Node, and its output is what the playground's `rollup (lion app)` tab
// shows. Dev serves `dist/` straight off disk; a static build carries a copy made by
// `prepare-open-wc-rollup:vendor` (`_site/open-wc-rollup/`). A checkout that never installed the example has
// no `dist/` and is not an error - the tab prints the two commands that produce it.
const openWcRollupExampleDir = fileURLToPath(new URL('../packages-node/open-wc-rollup-example', import.meta.url));
const openWcRollupDist = join(openWcRollupExampleDir, 'client', 'dist');
const openWcRollupTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.map', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
]);

/** @type {import('vite').Plugin} */
const serveOpenWcRollup = {
  name: 'serve-open-wc-rollup',
  configureServer(server) {
    server.middlewares.use('/open-wc-rollup', async (req, res, next) => {
      // The tab's Run button: dev is the only place a real build can happen on request (a static deploy has
      // no Node), so this endpoint lives here and nowhere else. It runs the same `server/build.js` the CLI
      // runs - not a second build path - and answers with the report the build wrote.
      if (req.method === 'POST' && (req.url.split('?')[0] || '') === '/build') {
        try {
          const { stdout } = await execFileAsync(process.execPath, ['server/build.js'], {
            cwd: openWcRollupExampleDir,
          });
          const report = JSON.parse(readFileSync(join(openWcRollupDist, 'build-report.json'), 'utf8'));
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: true, log: stdout.trim(), report }));
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, log: String(error.stdout || error.message).trim() }));
        }
        return;
      }
      const relative = decodeURIComponent(req.url.split('?')[0] || '').replace(/^\//, '') || 'index.html';
      const file = join(openWcRollupDist, relative);
      if (!file.startsWith(openWcRollupDist) || !existsSync(file) || statSync(file).isDirectory()) {
        next();
        return;
      }
      const extension = file.slice(file.lastIndexOf('.'));
      res.setHeader('Content-Type', openWcRollupTypes.get(extension) || 'application/octet-stream');
      createReadStream(file).pipe(res);
    });
  },
};

// The portal is published under a prefix: '/' for the production site (astro owns the site root,
// the legacy rocket site moved to '/prev'), and another prefix for a branch preview (see
// scripts/deploy-portal-preview.mjs). Everything inside the portal resolves its urls against
// import.meta.env.BASE_URL, so the prefix is a build time concern.
// Astro keeps BASE_URL as given, which is '/' at the root and '/next-preview/<branch>' (no
// trailing slash) for a preview, so every join below is written as `${base.replace(/\/$/, '')}/x`
// to be correct for both.
const base = process.env.ASTRO_BASE_URL || '/';

const mdjsSetupConfig = {
  simulationSettings: {
    simulatorUrl: `${base.replace(/\/$/, '')}/simulator`,
    languages: [
      { key: 'de-DE', name: 'German' },
      { key: 'en-GB', name: 'English (United Kingdom)' },
      { key: 'en-US', name: 'English (United States)' },
      { key: 'nl-NL', name: 'Dutch' },
    ],
  },
};

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'assets',
  },
  base,
  trailingSlash: 'never',
  // The portal is its own (non-workspace) package, yet it renders the repository's own site:
  // the pages are the library's `docs/` tree (see src/content.config.ts) and the built site lands
  // in the repository root, where the root deploy and the preview script expect it.
  outDir: '../_site',
  integrations: [lit(), pagefind()],
  vite: {
    plugins: [serveNodeDemoAssets, copyNodeDemoAssetsOnBuild, serveDepsFromNodeModules, serveOpenWcRollup],
    optimizeDeps: {
      // `playground-elements` creates its typescript worker with
      // `new Worker(new URL('./playground-typescript-worker.js', import.meta.url))`. Pre-bundling
      // rewrites that url into `.vite/deps/playground-typescript-worker.js`, where no such file
      // exists (404), so the package is served as source instead.
      exclude: ['playground-elements'],
    },
  },
  markdown: {
    // ing-web
    remarkPlugins: [
      mdjsParse,
      mdjsStoryParse,
      [mdjsSetupCode, mdjsSetupConfig],
      remarkProcessDemos,
      remarkModifiedTime,
      // The base goes in so image paths written from the site root survive a prefix deploy; see the plugin.
      [remarkRewriteMdLinks, { base: base.replace(/\/$/, '') }],
    ],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
