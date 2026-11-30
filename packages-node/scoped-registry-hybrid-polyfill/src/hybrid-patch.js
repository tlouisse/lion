// Patches the spec 1.x scoped-custom-element-registry polyfill (vendored next to this package, see
// `scripts/build.mjs`) so a few DOM entry points that still take the 0.x shape (`registry`/`customElements`
// instead of `customElementRegistry`) keep working under it - run this script AFTER the 1.x polyfill has
// loaded; it reads and rewraps the methods the 1.x polyfill itself just installed.
//
// What's actually missing, found by reading the 1.x polyfill's own source (see ../README.md for the exact
// lines): `Element.prototype.attachShadow` already aliases `registry`/`customElements` to
// `customElementRegistry` - that one 0.x call shape was kept on purpose. `Document.prototype.importNode`,
// `createElement` and `createElementNS` were not given the same aliasing, so a 0.x-shaped
// `document.importNode(node, { registry })` (what the *old* ScopedElementsMixin builds) falls through to
// `customElementRegistry: undefined`, which resolves to the document's own (global) registry instead of the
// scoped one - the asymmetry this package patches.
if (!window.CustomElementRegistryPolyfill?.loaded) {
  throw new Error(
    'scoped-registry-hybrid-polyfill: the spec 1.x polyfill must be loaded first (it is what this patches)',
  );
}

const aliasRegistry = options => {
  if (typeof options !== 'object' || options === null) return options;
  if (options.customElementRegistry !== undefined) return options;
  const { registry, customElements, ...rest } = options;
  const alias = registry !== undefined ? registry : customElements;
  return alias !== undefined ? { ...rest, customElementRegistry: alias } : options;
};

const { importNode, createElement, createElementNS } = Document.prototype;
Object.defineProperties(Document.prototype, {
  importNode: {
    value(node, options) {
      return importNode.call(
        this,
        node,
        typeof options === 'boolean' ? options : aliasRegistry(options),
      );
    },
    enumerable: true,
    configurable: true,
  },
  createElement: {
    value(tagName, options) {
      return createElement.call(this, tagName, aliasRegistry(options));
    },
    enumerable: true,
    configurable: true,
  },
  createElementNS: {
    value(namespace, qualifiedName, options) {
      return createElementNS.call(this, namespace, qualifiedName, aliasRegistry(options));
    },
    enumerable: true,
    configurable: true,
  },
});

// The gap `Document.prototype` above closes is about which OPTION KEYS are read; this second gap is about
// WHICH OBJECT gets the call at all. `@open-wc/scoped-elements`'s `createRenderRoot()` sets
// `this.renderOptions.creationScope = shadowRoot` - lit-html's template-clone step then calls
// `creationScope.importNode(content, deep)` directly on the shadow root, never on `document`. The vendored
// 1.x polyfill's own `attachShadow` patch (unlike this one) does leave every shadow root it creates with a
// working `customElementRegistry` getter - it just never adds `ShadowRoot.prototype.importNode` (or
// `createElement`) to go with it, so that call throws "importNode is not a function" before the alias above
// is ever reached. Mirrors `NextScopedElementsMixin`'s own importNode override (same file, scopedC) for the
// options shape: `selfOnly: true` on a shallow import, omitted (so every descendant is re-scoped) on a deep
// one - this only adds the two entry points the 1.x spec itself never put on ShadowRoot, not a replacement
// for it.
if (!ShadowRoot.prototype.importNode) {
  Object.defineProperties(ShadowRoot.prototype, {
    importNode: {
      value(node, deep = true) {
        const { customElementRegistry } = this;
        if (customElementRegistry == null) return importNode.call(this.ownerDocument, node, deep);
        const options = deep
          ? { customElementRegistry }
          : { customElementRegistry, selfOnly: true };
        return importNode.call(this.ownerDocument, node, options);
      },
      enumerable: true,
      configurable: true,
    },
    createElement: {
      value(tagName, options) {
        const { customElementRegistry } = this;
        return createElement.call(
          this.ownerDocument,
          tagName,
          customElementRegistry == null
            ? options
            : aliasRegistry({ ...options, customElementRegistry }),
        );
      },
      enumerable: true,
      configurable: true,
    },
  });
}

window.CustomElementRegistryPolyfill.hybridPatched = true;
