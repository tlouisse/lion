#!/usr/bin/env node
/**
 * Runs one or more of the three SSR scenarios for ScopedElementsMixin, each time:
 *  1. server rendering with @lit-labs/ssr in plain Node (shimmed `window`, see below - the old
 *     mixin crashes on import without it: `@open-wc/scoped-elements/html-element.js` reads
 *     `window.scopedElementsVersions` at module top level, unconditionally);
 *  2. loading that markup in a real headless Chromium with the scenario's polyfill(s) + a
 *     bundled client script that defines the custom elements and (scenario c) runs hydration;
 *  3. reporting whether the child upgraded, what threw, and whether that matches what the
 *     scenario predicts.
 *
 * Usage: node scripts/run-scenario.mjs a b c
 */
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repoRoot = path.resolve(root, '../..');
const outDir = path.join(root, '.tmp');
mkdirSync(outDir, { recursive: true });

// The old mixin's own module crashes without a global `window` (see module docstring above) -
// Node 20+ has no such global. Shimming it is the only way to exercise it under @lit-labs/ssr at
// all, and is itself part of the finding: the old mixin is not SSR-safe on its own.
globalThis.window = globalThis;
const { renderOldHostHtml, renderHybridHostHtml } = await import('../src/render.js');

const POLYFILL_V0 = path.join(
  repoRoot,
  'node_modules/@webcomponents/scoped-custom-element-registry/scoped-custom-element-registry.min.js',
);
const POLYFILL_V1 = path.join(
  repoRoot,
  'packages/ui/components/core/test/scoped-registry-v1/scoped-custom-element-registry.min.js',
);

// page.setContent() renders from an `about:blank` origin, which refuses `<script src="file://...">`
// ("Not allowed to load local resource") - inline the polyfill source instead of linking to it.
function inlineScript(absPath) {
  return `<script>${readFileSync(absPath, 'utf8')}</script>`;
}

async function bundleClient(entryContents) {
  const entry = path.join(outDir, `client-entry-${Date.now()}-${Math.random().toString(36).slice(2)}.js`);
  writeFileSync(entry, entryContents);
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format: 'iife',
    write: false,
    absWorkingDir: root,
  });
  return result.outputFiles[0].text;
}

const CLIENT_DEFINE_HOSTS = `
import { ChildEl, OldHost, HybridHost, OLD_HOST_TAG, HYBRID_HOST_TAG } from '../src/demo-elements.js';
if (!customElements.get('demo-ssr-child')) customElements.define('demo-ssr-child', ChildEl);
if (!customElements.get(OLD_HOST_TAG)) customElements.define(OLD_HOST_TAG, OldHost);
if (!customElements.get(HYBRID_HOST_TAG)) customElements.define(HYBRID_HOST_TAG, HybridHost);
`;

const CLIENT_HYDRATE = `
import { registerScopedRegistry, hydrateScopedRegistries } from '../../../packages/ui/components/core/src/scopedElementsHydration.js';
import { HYBRID_HOST_HASH } from '../src/demo-elements.js';
window.__hydrationResult = { ok: false, error: null };
try {
  registerScopedRegistry(HYBRID_HOST_HASH, customElements);
  window.__hydrationResult.claims = hydrateScopedRegistries(document);
  window.__hydrationResult.ok = true;
} catch (e) {
  window.__hydrationResult.error = String(e && e.message || e);
}
`;

function page(polyfillScript, bodyHtml, clientBundle) {
  return `<!doctype html>
<html><head><meta charset="utf-8">
${polyfillScript}
</head><body>
${bodyHtml}
<script>window.__pageErrors = [];
window.addEventListener('error', e => window.__pageErrors.push(String(e.error && e.error.stack || e.message)));
</script>
<script>${clientBundle}</script>
</body></html>`;
}

async function runInBrowser(html, label) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const pg = await ctx.newPage();
  pg.on('pageerror', err => pg.__errors?.push(String(err)));
  pg.__errors = [];
  pg.on('pageerror', err => pg.__errors.push(String(err.stack || err)));
  await pg.setContent(html, { waitUntil: 'load' });
  await pg.waitForTimeout(150);
  const outcome = await pg.evaluate(() => {
    function deepQueryAll(selector, root = document) {
      const out = [...root.querySelectorAll(selector)];
      for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot) out.push(...deepQueryAll(selector, el.shadowRoot));
      }
      return out;
    }
    return {
      pageErrors: window.__pageErrors || [],
      hydration: window.__hydrationResult || null,
      childTexts: deepQueryAll('[data-testid="child"]').map(el => el.textContent?.trim()),
      hostCount: deepQueryAll('[data-testid="host"]').length,
    };
  });
  outcome.consoleErrors = pg.__errors;
  const file = path.join(outDir, `${label}.html`);
  writeFileSync(file, html);
  await browser.close();
  return { outcome, file };
}

const scenarios = {
  async a() {
    // Old polyfill (v0) + old ScopedElementsMixin. Baseline: what everybody runs today.
    const html = page(
      inlineScript(POLYFILL_V0),
      renderOldHostHtml(),
      await bundleClient(CLIENT_DEFINE_HOSTS),
    );
    return runInBrowser(html, 'scenario-a-old-polyfill-old-mixin');
  },
  async b() {
    // New polyfill (v1, forced) + old ScopedElementsMixin. Scenario to AVOID.
    const html = page(
      [
        '<script>window.CustomElementRegistryPolyfill = { force: true };</script>',
        inlineScript(POLYFILL_V1),
      ].join('\n'),
      renderOldHostHtml(),
      await bundleClient(CLIENT_DEFINE_HOSTS),
    );
    return runInBrowser(html, 'scenario-b-new-polyfill-old-mixin');
  },
  async c() {
    // Hybrid: new polyfill (v1, forced) + BOTH mixins on one page, hybrid host hydrated.
    const html = page(
      [
        '<script>window.CustomElementRegistryPolyfill = { force: true };</script>',
        inlineScript(POLYFILL_V1),
      ].join('\n'),
      `${renderHybridHostHtml()}\n${renderOldHostHtml()}`,
      await bundleClient(`${CLIENT_DEFINE_HOSTS}\n${CLIENT_HYDRATE}`),
    );
    return runInBrowser(html, 'scenario-c-hybrid-polyfill-both-mixins');
  },
};

const labels = {
  a: 'A: old polyfill (v0) + old ScopedElementsMixin',
  b: 'B: new polyfill (v1) + old ScopedElementsMixin  [avoid]',
  c: 'C: hybrid (v1 forced) + hybrid mixin + old mixin on same page',
};

const requested = process.argv.slice(2).length ? process.argv.slice(2) : ['a', 'b', 'c'];
for (const key of requested) {
  if (!(key in scenarios)) {
    console.error(`Unknown scenario "${key}" (expected a, b or c)`);
    process.exitCode = 1;
    continue;
  }
  console.log(`\n=== Scenario ${labels[key]} ===`);
  try {
    const { outcome, file } = await scenarios[key]();
    console.log(JSON.stringify(outcome, null, 2));
    console.log(`page saved: ${file}`);
  } catch (e) {
    console.log(`THREW while building/running: ${e.stack || e}`);
  }
}
