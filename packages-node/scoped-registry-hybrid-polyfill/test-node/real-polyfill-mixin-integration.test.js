// Closes the coverage gap flagged after the live fix: every existing test in this package proves its
// own mechanism in isolation -
//   - `hydrate-declarative-registries.test.js` proves detach/reattach works, but gives the host a PLAIN
//     `class extends HTMLElement {}` with no `attachShadow()` override of its own.
//   - `attach-shadow-init-key-compat.test.js` proves the init-key fallback works, but against a
//     deliberately tiny STAND-IN polyfill, not the real vendored bundle.
//   - `per-class-static-registry-override.test.js` proves the `clone.registry` override itself works,
//     but on NATIVE Chromium with no polyfill forced at all.
// None of them load the REAL vendored 1.x polyfill bundle AND a `NextScopedElementsMixin`-shaped host
// class (per-class static registry, `attachShadow()` override that spreads its own registry-derived
// keys after whatever init object is passed in) TOGETHER - exactly the combination that broke live in
// the `recommended` playground scenario (card-b resolving to "(impl A)" under the forced polyfill) and
// that `clone.registry = registry` in `reattachWithScopedRegistry` fixes. This test is that combination.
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

// Same SSR-shaped markup `hydrate-declarative-registries.test.js` hand-builds - no
// `shadowrootcustomelementregistry` attribute, reproducing what an actually non-supporting engine (this
// polyfill's real target) leaves behind: a declarative shadow root whose registry already defaulted to
// global by the time any JS runs.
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

      // Deliberately minimal stand-in for `NextScopedElementsMixin` - just enough of its real shape to
      // trigger the bug: a per-CLASS static registry (set the first time ANY instance of a class
      // exists, not per-instance), and an `attachShadow()` override whose own registry-derived keys
      // spread AFTER whatever init object this module passes in, so they win.
      class ScopedRegistryHostEl extends HTMLElement {
        static __registry;

        get registry() {
          return this.constructor.__registry;
        }

        set registry(value) {
          this.constructor.__registry = value;
        }

        constructor() {
          super();
          if (!this.shadowRoot && !this.registry) {
            this.registry = new CustomElementRegistry();
          }
        }

        attachShadow(options) {
          return Element.prototype.attachShadow.call(this, {
            ...options,
            customElementRegistry: this.registry,
            customElements: this.registry,
            registry: this.registry,
          });
        }
      }
      class CardAEl extends ScopedRegistryHostEl {}
      class CardBEl extends ScopedRegistryHostEl {}

      let pending;
      if (withFixArg) {
        const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
        const mod = await import(URL.createObjectURL(blob));
        pending = mod.detachScopedShadowRoots(document);
      }

      // The real bug trigger, exactly as the standing playground scenario's own `client/app.js` defines
      // things: a shared tag name ('action-button') defined globally once, AND two host classes whose
      // real polyfill-driven `cloneNode()`-upgrade (see `detachScopedShadowRoots`'s own clone, made
      // BEFORE this runs when withFixArg is true) has already triggered `CardAEl`'s constructor, which
      // already set the per-class static registry for every `CardAEl`/`CardBEl` instance that will ever
      // exist - including a later one meant for card-b.
      customElements.define('action-button', ActionButtonA);
      customElements.define('demo-card-a', CardAEl);
      customElements.define('demo-card-b', CardBEl);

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

test('real polyfill + NextScopedElementsMixin-shaped host, without the fix: card-b wrongly resolves to the per-class-static-shared registry', async () => {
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

test('real polyfill + NextScopedElementsMixin-shaped host, with detachScopedShadowRoots + reattachWithScopedRegistry: both hosts resolve to their own class', async () => {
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
