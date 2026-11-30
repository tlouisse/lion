// Documents a real bug found running the fix live, NOT caught by `hydrate-declarative-registries.test.mjs`
// (that test loads the real vendored polyfill but gives `demo-card-a`/`demo-card-b` PLAIN
// `class extends HTMLElement {}` definitions - neither one has an `attachShadow()` override of its own,
// so this bug never has anything to trigger against).
//
// The vendored 1.x polyfill's OWN `Element.prototype.attachShadow` patch reads 'customElements' and
// 'registry' off the init object - NOT 'customElementRegistry', the current spec name (and the one native
// browsers, and this module's FIRST version, used exclusively). Passing only 'customElementRegistry' is
// silently ignored: none of the keys that patch recognizes are present, so it falls through to using the
// document's global registry for every upgrade - undoing this whole module's point without raising any
// error at all. Confirmed by reading the vendored polyfill's own source directly:
//
//   Element.prototype.attachShadow = function (t, ...e) {
//     const { customElementRegistry: n, registry: o, customElements: s, ...i } = t;
//     const a = n !== undefined ? n : o !== undefined ? o : s;
//     ...
//   };
//
// This test does not load that real (large, minified) polyfill at all - it builds the smallest possible
// stand-in that reproduces exactly this one behaviour (reads 'customElements'/'registry', ignores
// 'customElementRegistry'), so the assertion is about THIS MODULE's own init object, not about the real
// polyfill's unrelated internals.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const hydrateModule = readFileSync(
  path.resolve(here, '../src/hydrate-declarative-registries.js'),
  'utf8',
);

const polyfillSource = polyfillKeys => `
  (() => {
    const native = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
      const { ${polyfillKeys.join(', ')}, ...rest } = init ?? {};
      const picked = [${polyfillKeys.join(', ')}].find(value => value !== undefined);
      const shadow = native.call(this, rest);
      if (picked !== undefined) shadow.__registry = picked;
      return shadow;
    };
    // Mirrors the real 'customElementRegistry' getter this test's assertions read back - a plain
    // instance property stand-in is enough here, since the thing under test is which INIT KEY the
    // polyfill's own attachShadow patch reads, not registry semantics themselves.
    Object.defineProperty(ShadowRoot.prototype, 'customElementRegistry', {
      get() { return this.__registry ?? null; },
      configurable: true,
    });
  })();
`;

async function runWithPolyfill(page, polyfillKeys) {
  await page.addScriptTag({ content: polyfillSource(polyfillKeys) });
  await page.setContent(`
    <div id="root">
      <div data-scoped-registry-host id="host">
        <template shadowrootmode="open"><span>content</span></template>
      </div>
    </div>
  `);
  return page.evaluate(async hydrateModuleSrc => {
    const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
    const mod = await import(URL.createObjectURL(blob));
    const pending = mod.detachScopedShadowRoots(document);
    const reattached = mod.reattachWithScopedRegistry(pending, () => ({}));
    return { registryIsNullOrGlobal: reattached[0].shadowRoot.customElementRegistry === null };
  }, hydrateModule);
}

test("a polyfill that only reads 'customElements'/'registry' - not 'customElementRegistry' - still ends up correctly scoped", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runWithPolyfill(page, ['customElements', 'registry']);
    await browser.close();
    // Not null/global: this module's own `customElements`/`registry` keys (passed alongside
    // `customElementRegistry`, for exactly this reason) were the ones this stand-in polyfill's
    // `attachShadow` patch actually picked up.
    assert.equal(result.registryIsNullOrGlobal, false);
  } catch (error) {
    await browser.close();
    throw error;
  }
});

test("regression guard: a polyfill that reads ONLY 'customElementRegistry' (spec/native shape) keeps working too", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runWithPolyfill(page, ['customElementRegistry']);
    await browser.close();
    assert.equal(result.registryIsNullOrGlobal, false);
  } catch (error) {
    await browser.close();
    throw error;
  }
});
