# Hybrid scoped-custom-element-registry polyfill (v0/v1)

Patches the vendored spec 1.x polyfill (`../../packages/ui/components/core/test/scoped-registry-v1`) so a
few DOM entry points that still take the 0.x shape keep working under it, for an _old_ (unmodified)
`ScopedElementsMixin` running against the new polyfill.

## What's actually missing

Read from the 1.x polyfill's own minified source (one `grep` away, not a guess): `Element.prototype.attachShadow`
already aliases the 0.x `registry`/`customElements` option keys to `customElementRegistry` -

```js
const { customElementRegistry: n, registry: o, customElements: s, ...i } = t,
  a = n !== void 0 ? n : o !== void 0 ? o : s;
```

- so that one 0.x call shape was kept on purpose, presumably for exactly this kind of transition.
  `Document.prototype.importNode`, `createElement` and `createElementNS` were **not** given the same aliasing -
  they only ever read `customElementRegistry`. An old mixin's `document.importNode(node, { registry })` (what
  `demo scoped b` in the node-demo-runner reproduces) silently falls through to the document's own global
  registry instead of the scoped one, which is the asymmetry this package patches - the same aliasing
  `attachShadow` already has, applied to the three methods that were missing it.

## Measured effect

With this patch applied on top of the forced 1.x polyfill, the _exact_ failure `demo scoped b` in the
playground's node-demo-runner reproduces (`TypeError` on `importNode`, empty hydrated shadow content) goes
away for that one call shape - see `test-node/hybrid-patch.test.mjs`, a direct Playwright reproduction of
the old mixin's `attachShadow`/`importNode` pair.

This does **not** mean a 0.x-shaped mixin is safe under the 1.x polyfill in general - only that these three
specific entry points now round-trip the registry. Anything the old mixin does that this patch doesn't
cover (reading `shadowRoot.customElements`/`.registry` back, for instance - properties the 1.x model dropped
in favour of `customElementRegistry`) is unaffected; the hybrid _mixin_ (`scopedC` in the demo) still
exists for a reason, and this package is a narrower, complementary fix at the polyfill layer rather than a
replacement for it.

## Building

```bash
npm run build   # rebuilds dist/scoped-registry-hybrid.min.js from the pinned v1 polyfill + src/hybrid-patch.js
```

Re-run it whenever `scripts/scoped-registry-polyfill.mjs --latest` moves the pinned v1 build (see that
script's own README) - this package has no separate pin of its own; it always builds against whatever is
currently vendored at `../../packages/ui/components/core/test/scoped-registry-v1`.

## Loading it

Like the plain 1.x polyfill, it is a _script_ (classic, not a module) that patches globals on load - load it
with `window.CustomElementRegistryPolyfill = { force: true }` set first, same as `polyfill-v1-forced.js`
elsewhere in this repo; it throws immediately if the 1.x polyfill it patches didn't load (`force: true`
guarantees that it did).
