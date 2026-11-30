// `hybrid-patch.test.js` covers the call shape an old ScopedElementsMixin builds itself
// (`document.importNode(node, { registry })`) - but `@open-wc/scoped-elements`'s `createRenderRoot()` sets
// `this.renderOptions.creationScope = shadowRoot`, so it is lit-html, not the mixin, that calls
// `shadowRoot.importNode(content, deep)` directly (a boolean `deep`, never an options object) during its own
// template-clone step. The vendored 1.x polyfill leaves every scoped shadow root with a working
// `customElementRegistry` getter but never adds `ShadowRoot.prototype.importNode` to go with it - this
// reproduces that exact call shape (not lit-html itself, to keep this independent of its internals) against
// the hybrid-patched polyfill, the gap `demo scoped d` in the node-demo-runner hit before this patch.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = readFileSync(path.resolve(here, '../dist/scoped-registry-hybrid.min.js'), 'utf8');

test("shadowRoot.importNode(content, deep) - lit-html's own call shape - resolves against the scoped registry", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.setContent('<div id="root"></div>');
    await page.evaluate(() => {
      window.CustomElementRegistryPolyfill = { force: true };
    });
    await page.addScriptTag({ content: dist });
    const shadowHtml = await page.evaluate(() => {
      class ChildEl extends HTMLElement {
        connectedCallback() {
          this.textContent = 'child ok';
        }
      }
      class HostEl extends HTMLElement {
        connectedCallback() {
          const registry = new CustomElementRegistry();
          registry.define('demo-child', ChildEl);
          // The 0.x call shape attachShadow itself already aliases - this test is about what happens next.
          const root = this.attachShadow({ mode: 'open', registry }); // eslint-disable-line wc/attach-shadow-constructor
          const template = document.createElement('template');
          template.innerHTML = '<demo-child></demo-child>';
          // lit-html's exact call: `creationScope.importNode(content, true)` - a boolean, on the shadow root,
          // never on document and never with an options object.
          const imported = root.importNode(template.content, true);
          root.appendChild(imported);
        }
      }
      customElements.define('demo-host', HostEl);
      document.getElementById('root').appendChild(document.createElement('demo-host'));
      return document.getElementById('root').firstElementChild.shadowRoot?.innerHTML;
    });
    await browser.close();
    assert.deepEqual(pageErrors, []);
    assert.equal(shadowHtml, '<demo-child>child ok</demo-child>');
  } catch (error) {
    await browser.close();
    throw error;
  }
});
