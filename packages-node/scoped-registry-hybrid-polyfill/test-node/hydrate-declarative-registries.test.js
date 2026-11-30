// Proves the fix the standing episode asked for: two hosts, SAME nested tag name ('action-button'),
// mapped to DIFFERENT classes each, SSR-serialized as declarative shadow DOM, then hydrated under the
// hybrid-*patched* 1.x polyfill forced (`CustomElementRegistryPolyfill = { force: true }`) - the exact
// failure mode the standing playground scenario documents ("card-b still shows '(impl A)' once
// hydrated... a v1-spec/polyfill gap, not something another @lit-labs/ssr patch can fix"). Without
// `detachScopedShadowRoots`/`reattachWithScopedRegistry`, this reproduces that gap; with them, both
// hosts resolve correctly.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = readFileSync(path.resolve(here, '../dist/scoped-registry-hybrid.min.js'), 'utf8');
const hydrateModule = readFileSync(
  path.resolve(here, '../src/hydrate-declarative-registries.js'),
  'utf8',
);

// Hand-built markup matching what @lit-labs/ssr's patched render-value.js emits for a
// NextScopedElementsMixin host MINUS the `shadowrootcustomelementregistry` attribute it also stamps on
// the <template> - this Playwright-bundled Chromium already supports that attribute natively (verified:
// a declarative shadow root with it reads back `customElementRegistry === null`), which would silently
// test the NATIVE fix path instead of the one this package exists for. Omitting it reproduces what an
// actually non-supporting engine (e.g. Safari 16, this fix's real target) leaves behind: a declarative
// shadow root whose registry already defaulted to global by the time any JS runs.
const ssrMarkup = (hostTag, implName) => `
  <${hostTag} data-scoped-registry-host>
    <template shadowroot="open" shadowrootmode="open">
      <action-button data-impl="${implName}"></action-button>
    </template>
  </${hostTag}>
`;

async function runScenario(page, { withFix }) {
  await page.evaluate(() => {
    window.CustomElementRegistryPolyfill = { force: true };
  });
  await page.addScriptTag({ content: dist });
  await page.setContent(
    `<div id="root">${ssrMarkup('demo-card-a', 'A') + ssrMarkup('demo-card-b', 'B')}</div>`,
    {
      waitUntil: 'load',
    },
  );
  // Chromium's native HTML parser already consumed the declarative <template shadowrootmode> tags
  // during setContent() (it supports DSD natively) - nothing left to do; this reproduces the real bug
  // exactly because a native declarative shadow root with no explicit `shadowrootcustomelementregistry`
  // attribute (the polyfill case: it never gets stamped, since the polyfill cannot know to) defaults its
  // registry to global, same as the polyfill-forced browser experiences.
  return page.evaluate(
    async ([withFixArg, hydrateModuleSrc]) => {
      class ActionButtonA extends HTMLElement {
        connectedCallback() {
          this.textContent = '(impl A)';
        }
      }
      class ActionButtonB extends HTMLElement {
        connectedCallback() {
          this.textContent = '(impl B)';
        }
      }
      const scopedElementsByTag = {
        'demo-card-a': { 'action-button': ActionButtonA },
        'demo-card-b': { 'action-button': ActionButtonB },
      };

      let pending;
      if (withFixArg) {
        const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
        const mod = await import(URL.createObjectURL(blob));
        pending = mod.detachScopedShadowRoots(document);
      }

      // The real bug trigger: globally defining the SAME tag name used inside every scoped host, once,
      // exactly as a scenario's `client/app.js` module body does for 'action-button'. First one in wins
      // the global registry slot (ActionButtonA here) - that is what card-b wrongly resolves to without
      // the fix.
      customElements.define('action-button', ActionButtonA);
      customElements.define('demo-card-a', class extends HTMLElement {});
      customElements.define('demo-card-b', class extends HTMLElement {});

      if (withFixArg) {
        const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
        const mod = await import(URL.createObjectURL(blob));
        mod.reattachWithScopedRegistry(pending, tagName => scopedElementsByTag[tagName]);
      }

      await customElements.whenDefined('action-button');
      const read = hostTag =>
        document.querySelector(hostTag)?.shadowRoot?.querySelector('action-button')?.textContent;
      return { cardA: read('demo-card-a'), cardB: read('demo-card-b') };
    },
    [withFix, hydrateModule],
  );
}

test('without the fix: card-b wrongly resolves to the globally-first-defined class', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runScenario(page, { withFix: false });
    await browser.close();
    assert.equal(result.cardA, '(impl A)');
    assert.equal(result.cardB, '(impl A)'); // the bug: should be '(impl B)'
  } catch (error) {
    await browser.close();
    throw error;
  }
});

test('detachScopedShadowRoots + reattachWithScopedRegistry: both hosts resolve to their own class', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runScenario(page, { withFix: true });
    await browser.close();
    assert.equal(result.cardA, '(impl A)');
    assert.equal(result.cardB, '(impl B)');
  } catch (error) {
    await browser.close();
    throw error;
  }
});
