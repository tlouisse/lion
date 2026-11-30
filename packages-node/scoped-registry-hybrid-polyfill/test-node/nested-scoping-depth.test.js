// Documents a SEPARATE, currently unaddressed gap from the SSG/global-registry collision: this
// package's two-phase fix only ever walks ONE level. `detachScopedShadowRoots(root = document)` selects
// hosts with `root.querySelectorAll('[data-scoped-registry-host]')` - and `querySelectorAll` does not
// pierce shadow boundaries. A scoped host nested INSIDE another scoped host's shadow root (not light
// DOM) is never found by that single top-level call; nobody in this package calls it a second time,
// recursively, on a freshly-reattached host's own new shadow root.
//
// Measured (not assumed) consequence, confirmed against the real vendored polyfill bundle: it is WORSE
// than "wrongly scoped" - the nested declarative shadow root is LOST entirely. `shadow.innerHTML = html`
// re-parses the outer host's captured string, but assigning to `.innerHTML` does not materialize a
// NESTED `<template shadowroot shadowrootmode>` into a real shadow root the way the browser's initial
// HTML-document parse does (confirmed: `widget-a`'s own `shadowRoot` is `null` after reattach, not
// merely global-scoped) - the inner host ends up with NO shadow root at all, so its own declaratively-
// authored content (here, `icon-el`) never exists in the DOM to upgrade, correctly or otherwise. The
// outer level (this package's actual, working fix) is unaffected - `demo-card-a`/`demo-card-b` still
// correctly resolve `widget-a`/`widget-b` to their own class, same as every other test in this package.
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

// Two nesting levels, same `NextScopedElementsMixin`-shaped stand-in both times (see
// `real-polyfill-mixin-integration.test.js` for why this exact shape - per-class static registry,
// `attachShadow()` override whose own registry-derived keys win) - `widget` scopes `icon`, exactly the
// way `demo-card-a`/`demo-card-b` scope `action-button` one level up.
const ssrMarkup = (hostTag, widgetTag, iconImpl) => `
  <${hostTag} data-scoped-registry-host>
    <template shadowroot="open" shadowrootmode="open">
      <${widgetTag} data-scoped-registry-host>
        <template shadowroot="open" shadowrootmode="open">
          <icon-el data-impl="${iconImpl}"></icon-el>
        </template>
      </${widgetTag}>
    </template>
  </${hostTag}>
`;

test('nested scoping two levels deep: the outer level resolves correctly, the nested declarative shadow root is lost entirely (documents the actual, current result)', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.evaluate(() => {
      window.CustomElementRegistryPolyfill = { force: true };
    });
    await page.addScriptTag({ content: dist });
    await page.setContent(
      `<div id="root">${
        ssrMarkup('demo-card-a', 'widget-a', 'A') + ssrMarkup('demo-card-b', 'widget-b', 'B')
      }</div>`,
      { waitUntil: 'load' },
    );
    const result = await page.evaluate(async hydrateModuleSrc => {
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
      class WidgetA extends ScopedRegistryHostEl {}
      class WidgetB extends ScopedRegistryHostEl {}
      class IconA extends HTMLElement {
        connectedCallback() {
          this.textContent = '(icon A)';
        }
      }

      const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
      const mod = await import(URL.createObjectURL(blob));
      const pending = mod.detachScopedShadowRoots(document);

      // The real collision trigger at BOTH levels at once, exactly mirroring what app.js's own
      // top-level side effects do: 'icon-el' and 'widget-a'/'widget-b' are defined globally once,
      // before the module-level fix gets a chance to scope anything.
      customElements.define('icon-el', IconA);
      customElements.define('widget-a', WidgetA);
      customElements.define('widget-b', WidgetB);
      customElements.define('demo-card-a', CardAEl);
      customElements.define('demo-card-b', CardBEl);

      mod.reattachWithScopedRegistry(
        pending,
        tagName =>
          ({
            'demo-card-a': { 'widget-a': WidgetA },
            'demo-card-b': { 'widget-b': WidgetB },
          })[tagName],
      );

      await customElements.whenDefined('widget-a');
      await customElements.whenDefined('widget-b');
      // Give any native declarative-shadow-DOM parsing triggered by the innerHTML re-parse, and any
      // upgrade reactions it causes, a turn to settle.
      await new Promise(resolve => {
        setTimeout(resolve, 100);
      });

      const readWidget = (hostTag, widgetTag) =>
        document.querySelector(hostTag)?.shadowRoot?.querySelector(widgetTag)?.constructor?.name;
      const readWidgetHasShadow = (hostTag, widgetTag) =>
        Boolean(document.querySelector(hostTag)?.shadowRoot?.querySelector(widgetTag)?.shadowRoot);
      const readIcon = (hostTag, widgetTag) =>
        document
          .querySelector(hostTag)
          ?.shadowRoot?.querySelector(widgetTag)
          ?.shadowRoot?.querySelector('icon-el')?.textContent;

      return {
        cardAWidget: readWidget('demo-card-a', 'widget-a'),
        cardBWidget: readWidget('demo-card-b', 'widget-b'),
        cardAWidgetHasShadow: readWidgetHasShadow('demo-card-a', 'widget-a'),
        cardBWidgetHasShadow: readWidgetHasShadow('demo-card-b', 'widget-b'),
        cardAIcon: readIcon('demo-card-a', 'widget-a'),
        cardBIcon: readIcon('demo-card-b', 'widget-b'),
      };
    }, hydrateModule);
    await browser.close();

    // The OUTER level (this package's actual fix) works correctly: each card's own direct scoped child
    // resolves to its own class, one level deep - the thing every other test in this package proves.
    assert.equal(result.cardAWidget, 'WidgetA');
    assert.equal(result.cardBWidget, 'WidgetB');

    // The gap this test exists to pin down: the INNER declarative shadow root (widget-a's/widget-b's
    // own, meant to contain icon-el) never gets re-materialized by `shadow.innerHTML = html` at all -
    // confirmed via widgetAHasShadow/widgetBHasShadow being false, not merely wrongly-scoped. If this
    // ever starts reporting `true`, read it as "the gap closed one layer (re-materialization works
    // again)" and update the icon assertions below to check real scoping instead of absence.
    assert.equal(result.cardAWidgetHasShadow, false);
    assert.equal(result.cardBWidgetHasShadow, false);
    // Consequence: icon-el never exists in the DOM at all to read a textContent from - undefined, not a
    // wrong-but-present value. Once nested re-materialization is fixed, these should read
    // '(icon A)'/'(icon B)' respectively - not before.
    assert.equal(result.cardAIcon, undefined);
    assert.equal(result.cardBIcon, undefined);
  } catch (error) {
    await browser.close();
    throw error;
  }
});
