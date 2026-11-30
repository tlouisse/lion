// Direct reproduction of the exact 0.x call shape an old `ScopedElementsMixin` builds
// (`attachShadow({ registry })` + `importNode(node, { registry })`), against the hybrid-patched 1.x
// polyfill - the same failure `demo scoped b` in the node-demo-runner reproduces, without this patch.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = readFileSync(path.resolve(here, '../dist/scoped-registry-hybrid.min.js'), 'utf8');

test('old-mixin-shaped attachShadow + importNode hydrate correctly under the hybrid-patched 1.x polyfill', async () => {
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
    await page.evaluate(() => {
      class ChildEl extends HTMLElement {
        connectedCallback() {
          this.textContent = 'child ok';
        }
      }
      class HostEl extends HTMLElement {
        connectedCallback() {
          const registry = new CustomElementRegistry();
          registry.define('demo-child', ChildEl);
          // The 0.x call shape an unmodified ScopedElementsMixin builds: `registry`, not `customElementRegistry`.
          // This test exercises exactly the connectedCallback-time attachShadow() call the hybrid patch
          // has to support for an old mixin - not the constructor-time call the rule below expects.
          const root = this.attachShadow({ mode: 'open', registry }); // eslint-disable-line wc/attach-shadow-constructor
          const template = document.createElement('template');
          template.innerHTML = '<demo-child></demo-child>';
          const imported = document.importNode(template.content, { registry, selfOnly: false });
          root.appendChild(imported);
        }
      }
      customElements.define('demo-host', HostEl);
      document.getElementById('root').appendChild(document.createElement('demo-host'));
    });
    const shadowHtml = await page.evaluate(
      () => document.getElementById('root').firstElementChild.shadowRoot?.innerHTML,
    );
    await browser.close();
    assert.deepEqual(pageErrors, []);
    assert.equal(shadowHtml, '<demo-child>child ok</demo-child>');
  } catch (error) {
    await browser.close();
    throw error;
  }
});
