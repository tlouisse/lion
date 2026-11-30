// Documents a second real bug found running the fix live, NOT caught by the two existing test files:
//
// - `hydrate-declarative-registries.test.mjs` gives `demo-card-a`/`demo-card-b` PLAIN
//   `class extends HTMLElement {}` definitions - neither has an `attachShadow()` override.
// - `attach-shadow-init-key-compat.test.mjs` uses a bare `<div>` host with no custom element class at
//   all.
//
// Neither exercises what a REAL `NextScopedElementsMixin`-based host actually does, which is what
// triggers this bug: its constructor's own "no shadow root, no registry yet" branch sets `this.registry`
// to a FRESH `CustomElementRegistry` the first time ANY instance of that class is constructed - a static,
// PER-CLASS field (`get registry() { return this.constructor.__registry; }`), not per-instance. Measured
// live: the vendored 1.x polyfill upgrades a matching element on `cloneNode()` alone, not only on
// connect - `detachScopedShadowRoots`'s own clone is ALREADY an instance of the real class by the time
// `reattachWithScopedRegistry` gets to it, disconnected or not, so this constructor branch has ALREADY
// run and ALREADY set `this.registry` before this module calls `attachShadow()` on it.
//
// That host class's OWN `attachShadow()` override (not `Element.prototype.attachShadow` - the clone is
// already upgraded, so this is the one that actually runs when this module calls `clone.attachShadow()`)
// spreads its OWN registry-derived init keys AFTER whatever init object this module passes in:
//
//   attachShadow(options) {
//     ...
//     return Element.prototype.attachShadow.call(this, { ...options, ...scopedRegistryInit(this.registry) });
//   }
//
// `this.registry` at that point is whatever the constructor already created - NOT this module's own,
// freshly built, correctly-scoped registry. The fix (`clone.registry = registry;`, through the exact
// same per-class accessor the constructor used, before calling `attachShadow`) makes that already-run
// constructor's own choice irrelevant - the host class's own `attachShadow()` then reads back the
// registry THIS module built instead of the one it made for itself first.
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

// A deliberately minimal stand-in for `NextScopedElementsMixin` - just enough of its real shape to
// reproduce the bug: a per-CLASS static registry, a constructor that creates one eagerly the first time
// any instance exists, and an `attachShadow()` override whose own registry-derived keys win over
// whatever init object is passed to it.
const hostClassSource = `
  class ScopedRegistryHostEl extends HTMLElement {
    static __registry;
    get registry() { return this.constructor.__registry; }
    set registry(value) { this.constructor.__registry = value; }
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
`;

async function runScenario(page, { overwriteRegistry }) {
  await page.addScriptTag({ content: hostClassSource });
  await page.evaluate(() => {
    // ScopedRegistryHostEl is injected into the page's own global scope by the addScriptTag() call
    // above (hostClassSource), not a real identifier in this file.
    customElements.define('scoped-registry-host-el', ScopedRegistryHostEl); // eslint-disable-line no-undef
  });
  await page.setContent(`
    <div id="root">
      <scoped-registry-host-el data-scoped-registry-host>
        <template shadowrootmode="open"><probe-el></probe-el></template>
      </scoped-registry-host-el>
    </div>
  `);
  return page.evaluate(
    async ([hydrateModuleSrc, overwriteRegistryArg]) => {
      class Probe extends HTMLElement {}
      const blob = new Blob([hydrateModuleSrc], { type: 'text/javascript' });
      const mod = await import(URL.createObjectURL(blob));
      const pending = mod.detachScopedShadowRoots(document);

      if (!overwriteRegistryArg) {
        // Reproduces the bug this file exists to document: skip this module's own fix
        // (`clone.registry = registry`) by calling the SAME logic its `reattachWithScopedRegistry`
        // uses, minus that one line - the constructor's own, already-made registry (set by the time
        // `detachScopedShadowRoots` even ran, per this file's own header comment) is what the host
        // class's own `attachShadow()` ends up using instead.
        for (const {
          clone,
          html,
          mode,
          delegatesFocus,
          serializable,
          parent,
          nextSibling,
        } of pending) {
          const registry = new CustomElementRegistry();
          registry.define('probe-el', Probe);
          const shadow = clone.attachShadow({
            mode,
            delegatesFocus,
            serializable,
            customElementRegistry: registry,
            customElements: registry,
            registry,
          });
          shadow.innerHTML = html;
          parent.insertBefore(clone, nextSibling);
        }
      } else {
        mod.reattachWithScopedRegistry(pending, () => ({ 'probe-el': Probe }));
      }

      const host = document.querySelector('scoped-registry-host-el');
      const probe = host?.shadowRoot?.querySelector('probe-el');
      return {
        probeIsProbeClass: probe instanceof Probe,
        shadowRegistryIsHostsOwn: host?.shadowRoot?.customElementRegistry === host?.registry,
      };
    },
    [hydrateModule, overwriteRegistry],
  );
}

test("without overwriting the per-class static registry: the host class's own attachShadow() wins, this module's own registry is silently discarded", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runScenario(page, { overwriteRegistry: false });
    await browser.close();
    // The bug: Probe was only ever defined on THIS module's fresh registry, never on the constructor's
    // own earlier one - so the slotted <probe-el> never upgrades to it at all.
    assert.equal(result.probeIsProbeClass, false);
  } catch (error) {
    await browser.close();
    throw error;
  }
});

test("overwriting the per-class static registry before attachShadow(): the host class's own attachShadow() picks up this module's registry instead", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const result = await runScenario(page, { overwriteRegistry: true });
    await browser.close();
    assert.equal(result.probeIsProbeClass, true);
    assert.equal(result.shadowRegistryIsHostsOwn, true);
  } catch (error) {
    await browser.close();
    throw error;
  }
});
