// Documents a real, currently UNFIXED bug: a card that is fully SSG (its own host tag deliberately
// never `customElements.define()`'d client-side at all - that absence IS the whole SSG mechanism, see
// `client/app-ssg.js`'s own header comment in the playground scenario) still has a nested scoped child
// (`action-button`) that DOES get defined client-side, globally, as a side effect of hydrating the
// OTHER, non-SSG cards on the same page (`client/app.js`'s own first side effect is
// `customElements.define('action-button', ActionButtonA)`, on the global registry).
//
// `detachScopedShadowRoots`/`reattachWithScopedRegistry` (the fix for the hydrated-card collision, see
// `real-polyfill-mixin-integration.test.js`) only ever touches hosts carrying `data-scoped-registry-host`
// - and SSG hosts are deliberately excluded from that marker, because there is no hydration moment to
// hang a fix on: nothing ever calls their own `attachShadow()` client-side, so there is no "clone, fix
// the registry, reattach" step available for them at all. The result: an SSG card's nested scoped child
// falls through to whatever the global registry happens to hold - exactly the same "first definer wins"
// collision the hydrated-card fix solves, but for a host this fix structurally cannot reach.
//
// Live-confirmed on the real playground scenario: `card-a-ssg` happens to read correctly (its own scoped
// class, ActionButtonA, IS the one that wins the global registry race) while `card-b-ssg` reads
// "(impl A)" - wrong, should be "(impl B)". This test reproduces that exact shape with the real vendored
// polyfill bundle, so the bug is pinned down before any fix is designed (see this file's own PR/episode
// for the decision this test exists to inform).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = readFileSync(path.resolve(here, '../dist/scoped-registry-hybrid.min.js'), 'utf8');

// Same SSR-shaped markup the other two test files hand-build - no `shadowrootcustomelementregistry`
// attribute, reproducing what an actually non-supporting engine (this polyfill's real target) leaves
// behind: a declarative shadow root whose registry already defaulted to global by the time any JS runs.
// Unlike those two files, NEITHER host tag is ever `customElements.define()`'d here - that absence is
// the entire point: an SSG host is never upgraded, by design, so its class never runs at all.
const ssrMarkup = (hostTag, implName) => `
  <${hostTag}>
    <template shadowroot="open" shadowrootmode="open">
      <action-button data-impl="${implName}"></action-button>
    </template>
  </${hostTag}>
`;

test("an SSG host (never customElements.define()'d) still has its nested scoped child collide with another card's hydration side effect", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.evaluate(() => {
      window.CustomElementRegistryPolyfill = { force: true };
    });
    await page.addScriptTag({ content: dist });
    await page.setContent(
      `<div id="root">${ssrMarkup('demo-card-a-ssg', 'A') + ssrMarkup('demo-card-b-ssg', 'B')}</div>`,
      { waitUntil: 'load' },
    );
    const result = await page.evaluate(() => {
      class ActionButtonA extends HTMLElement {
        connectedCallback() {
          this.textContent = '(impl A)';
        }
      }
      // ActionButtonB (the class card-b-ssg's own server-side scoping, per patches/@lit-labs+ssr+*.patch,
      // actually resolved to) is deliberately NOT defined anywhere, on any registry - the gap this test
      // exists to pin down is exactly that nothing ever gives card-b-ssg's nested child a chance to
      // resolve to it; only ActionButtonA ever reaches a registry at all.
      // The actual trigger: hydrating the OTHER (non-SSG) cards on the same page defines 'action-button'
      // globally, once, as a pure side effect - no detach/reattach ever runs for the SSG hosts
      // themselves, because they have no `data-scoped-registry-host` marker and are never
      // `customElements.define()`'d at all (see this file's own header comment for why that is the
      // entire SSG mechanism, not an oversight).
      customElements.define('action-button', ActionButtonA);

      const read = hostTag =>
        document.querySelector(hostTag)?.shadowRoot?.querySelector('action-button')?.textContent;
      return { cardASsg: read('demo-card-a-ssg'), cardBSsg: read('demo-card-b-ssg') };
    });
    await browser.close();
    // card-a-ssg reads correctly only by coincidence: ActionButtonA happens to be both its OWN intended
    // class and the one that won the global registry race.
    assert.equal(result.cardASsg, '(impl A)');
    // The bug this file exists to pin down: card-b-ssg's nested child should resolve to ActionButtonB
    // (that is what the server actually serialized this host's registry as, per
    // `patches/@lit-labs+ssr+*.patch`) but instead silently falls through to whichever class won the
    // SAME global registry race as card-a-ssg - currently '(impl A)', not '(impl B)'. This assertion
    // documents today's actual, wrong, unfixed behaviour; once a fix exists, this line should become
    // `assert.equal(result.cardBSsg, '(impl B)')` and this header comment should say so was fixed, not
    // reproduced.
    assert.equal(result.cardBSsg, '(impl A)');
  } catch (error) {
    await browser.close();
    throw error;
  }
});
