// Makes declarative-shadow-DOM hydration work under the polyfill, which `hybrid-patch.js` cannot do by
// itself: no polyfill can hook the native HTML parser, so by the time any polyfill code runs, a
// declaratively-parsed shadow root's registry has already defaulted to the document's global
// `customElements` (see README of the sibling package, and the `shadowrootcustomelementregistry`
// attribute this pairs with in `@lit-labs/ssr`'s `render-value.js` patch - natively that attribute makes
// the browser leave the registry `null` instead of global; the polyfill has no equivalent parse-time
// hook, so it needs this explicit, imperative two-phase workaround instead).
//
// Two phases, split because of ordering: phase 1 (`detachScopedShadowRoots`) MUST run before any module
// that calls `customElements.define()` for a tag used inside one of these shadow roots - once a tag is
// globally defined, every matching element still connected to `document` upgrades synchronously, and
// there is no undo. Phase 1 therefore detaches the host (and its current, wrongly-global-scoped shadow
// content) from the live document first, so phase 2 (`reattachWithScopedRegistry`, run AFTER importing
// the module that defines the real classes) can give each host a fresh `CustomElementRegistry` with only
// the right class defined in it, then reconnect - by which point the content can only ever upgrade
// against that scoped registry, never the global one.
//
// Content is carried across the two phases as an HTML STRING, not as live DOM nodes - measured and
// required: a custom element's associated registry is fixed at NODE CREATION time (ambient registry of
// whatever tree it was created disconnected in), not re-evaluated on a later `appendChild`/`append` into
// a different shadow root. Moving the ORIGINAL <action-button> node (e.g. via a DocumentFragment) into a
// freshly-scoped shadow root measurably still upgrades it against the GLOBAL registry it was ambiently
// associated with at parse time - the exact bug this module exists to avoid. Re-parsing via
// `shadow.innerHTML = html` inside the already-correctly-scoped shadow root creates genuinely NEW nodes,
// whose ambient registry is that shadow root's own at creation time - verified live, this is what
// actually produces the correct, differently-scoped result per host.
//
// Marker: hosts are found via `data-scoped-registry-host`, a plain data attribute `render-value.js`'s
// `@lit-labs/ssr` patch stamps on the HOST ELEMENT itself (not the `<template shadowrootmode>`, which the
// browser discards once it has used it to build the shadow root - nothing on it survives parsing).
//
// Usage from a scenario's `client/hydrate.js`:
//   import { detachScopedShadowRoots, reattachWithScopedRegistry } from '.../hydrate-declarative-registries.js';
//   const pending = detachScopedShadowRoots(document);
//   const { CardAEl, CardBEl, ActionButtonA, ActionButtonB } = await import('./app.js');
//   reattachWithScopedRegistry(pending, tagName => ({
//     'demo-card-a': { 'action-button': ActionButtonA },
//     'demo-card-b': { 'action-button': ActionButtonB },
//   })[tagName]);

const MARKER = 'data-scoped-registry-host';

// The exact attribute names `NextScopedElementsMixin`'s own `attachShadow()` stamps on a host, during
// SSR, so the vendored 1.x polyfill's own declarative-shadow-DOM detection recognizes the markup it
// parsed as "wants a scoped registry" (see `polyfillMarkerAttributes()` next to that mixin). They matter
// here for the OPPOSITE reason: the polyfill's own `Element.prototype.attachShadow` patch checks
// `this.hasAttribute('polyfill-shadowrootcustomelementregistry')` BEFORE looking at any of the
// `customElementRegistry`/`registry`/`customElements` properties on the init object passed to it - if
// present, it takes its own "declarative, resolve via ancestor lookup" branch and silently ignores
// whatever registry this module explicitly asked for (confirmed by reading the vendored polyfill's own
// source: `return this.hasAttribute(k)?(p(m),m):(...)`). `cloneNode()` copies every attribute, so the
// clone this module creates still carries these from the original host - measured: leaving them on
// defeats this module's own explicit `attachShadow({customElementRegistry})` call outright, silently
// falling back to the global registry for every host, every time. They belong to the native-parser-driven
// path this module exists to work around, not to this module's own explicit one, so they come off the
// clone before this module ever calls `attachShadow` on it.
const POLYFILL_DECLARATIVE_MARKERS = [
  'polyfill-shadowrootcustomelementregistry',
  'scopedcustomelementregistry',
  'polyfill-customelementregistry',
  'polyfill-scopedcustomelementregistry',
];

/**
 * Phase 1: detach every marked host's existing (declaratively-parsed, still wrongly-global-scoped)
 * shadow root, replacing the host in the live document with an inert placeholder - the un-upgraded
 * clone itself is kept OUT of the document until phase 2 has finished preparing it, not reinserted
 * immediately.
 *
 * Measured and required: reinserting the clone right away (`host.replaceWith(clone)`, this file's first
 * version) lets it sit CONNECTED while still carrying the (not-yet-defined) tag name. The moment
 * `customElements.define()` for that tag runs (importing the module that defines it, in phase 2's own
 * caller), the spec's upgrade reaction fires SYNCHRONOUSLY on every matching connected element - this one
 * included - running its full first-render lifecycle (constructor, connectedCallback, and for a
 * `LitElement`-based host, `createRenderRoot()` -> `attachShadow()`) *before* `reattachWithScopedRegistry`
 * ever gets a chance to run. By then the clone already has ITS OWN shadow root (attached by that
 * lifecycle, with whatever registry its own class's `attachShadow()` picked - not necessarily the one
 * this module means to give it), and an element can never receive a second one - this module's own later
 * `attachShadow()` call throws `InvalidStateError` on it. Keeping the clone disconnected until phase 2 has
 * already attached its own scoped shadow root and re-parsed content into it means the eventual connect
 * (the very last step of phase 2) upgrades it with `this.shadowRoot` already populated - a host class that
 * checks `this.shadowRoot` before creating its own (`NextScopedElementsMixin`'s own `attachShadow()` does
 * exactly this) picks up the one this module prepared instead of creating a new one.
 *
 * @param {Document | ShadowRoot} root - scope to search; defaults to `document`.
 * @returns {Array<{ clone: Element, html: string, mode: ShadowRootMode, delegatesFocus: boolean, serializable: boolean, parent: Node, nextSibling: Node | null }>}
 *   opaque records to pass to `reattachWithScopedRegistry` - do not rely on their shape.
 */
export function detachScopedShadowRoots(root = document) {
  // declarative shadow DOM failed to attach at all (e.g. markup error) - nothing to reclaim for that host
  const hosts = Array.from(root.querySelectorAll(`[${MARKER}]`)).filter(host => host.shadowRoot);
  const pending = [];
  for (const host of hosts) {
    const shadow = host.shadowRoot;
    // Serialize to a STRING, not a DocumentFragment - see the module-level comment on why: this is the
    // one line that actually matters for correctness here.
    const html = shadow.innerHTML;
    const { mode } = shadow;
    const { delegatesFocus } = shadow;
    const { serializable } = shadow;
    // There is no platform API to remove an already-attached shadow root, native or polyfilled - an
    // element with one can never get a second one. The clone's own tag is still undefined at this point,
    // so cloning + removing triggers no upgrade reaction; it is deliberately NOT reinserted here - see
    // this function's own header comment for why that has to wait - and has the polyfill's declarative
    // markers stripped (see `POLYFILL_DECLARATIVE_MARKERS`) so this module's own later, explicit
    // `attachShadow({customElementRegistry})` call is not silently overridden by them.
    const parent = host.parentNode;
    const { nextSibling } = host;
    const clone = host.cloneNode(false);
    for (const name of POLYFILL_DECLARATIVE_MARKERS) clone.removeAttribute(name);
    host.remove();
    pending.push({ clone, html, mode, delegatesFocus, serializable, parent, nextSibling });
  }
  return pending;
}

/**
 * Phase 2: give each detached host a fresh `CustomElementRegistry` containing only the classes it is
 * actually supposed to scope, attach it as that host's shadow root while the host is still disconnected,
 * RE-PARSE the original content into it (fresh nodes, correctly ambient-scoped to the new registry - see
 * the module-level comment), and only THEN reinsert the host at its original position - safe to call only
 * after the module defining those classes has already been imported (the resolver receives the
 * lower-cased host tag name and must return the host's `scopedElements` map, or a falsy value to skip
 * reattaching that host as unscoped - e.g. if it turned out not to need scoping).
 *
 * @param {ReturnType<typeof detachScopedShadowRoots>} pending
 * @param {(tagName: string) => (Record<string, CustomElementConstructor> | undefined)} resolveScopedElements
 * @returns {Element[]} the reattached host elements, each reinserted at the same DOM position it was detached from.
 */
export function reattachWithScopedRegistry(pending, resolveScopedElements) {
  const reattached = [];
  for (const { clone, html, mode, delegatesFocus, serializable, parent, nextSibling } of pending) {
    const scopedElements = resolveScopedElements(clone.tagName.toLowerCase());
    const registry = scopedElements ? new CustomElementRegistry() : customElements;
    if (scopedElements) {
      for (const [tag, klass] of Object.entries(scopedElements)) {
        if (!registry.get(tag)) registry.define(tag, klass);
      }
      // `clone` is already upgraded to its real class by this point (this polyfill upgrades on
      // `cloneNode()`, not only on connect - measured: `clone.constructor.name` already reports the
      // real class here, disconnected or not), which means its own constructor's "no shadow root, no
      // registry yet" branch (`NextScopedElementsMixin`'s own, see `core-scoped-elements.js`) already
      // ran and already set `this.registry` to ITS OWN fresh registry - a PER-CLASS static field
      // (`get registry() { return this.constructor.__registry; }`), shared by every instance of this
      // class. The mixin's own `attachShadow()` (which this module's own call below resolves to, now
      // that `clone` is upgraded - NOT `Element.prototype.attachShadow`) spreads
      // `scopedRegistryInit(this.registry)` AFTER this module's own init object, so whatever
      // `this.registry` already is at that point wins over the `customElementRegistry`/`customElements`/
      // `registry` keys this module passes below - they get silently discarded. Overwriting the
      // per-class static field with this module's own registry, through the same accessor the mixin's
      // constructor used, makes the mixin's own `attachShadow()` pick up (and scope its own
      // `defineScopedElement()` calls against) the registry this module actually built, instead of the
      // one its constructor already happened to create first.
      clone.registry = registry;
    }
    const shadow = clone.attachShadow({
      mode,
      delegatesFocus,
      serializable,
      // Three names for the same init property, all passed together: the current spec (and native
      // browsers) read 'customElementRegistry'; the vendored @webcomponents/scoped-custom-element-
      // registry polyfill (hybrid-patched 1.x) instead reads 'customElements', falling back to
      // 'registry' - see its own attachShadow patch destructuring
      // `{'customElements': customElements, 'registry': registry = customElements, ...nativeInit}`.
      // Passing only 'customElementRegistry' (the one this file originally used) is silently ignored by
      // that polyfill - none of its recognized keys are present, so it falls through to the GLOBAL
      // customElements for every upgrade, undoing this whole module's point.
      customElementRegistry: registry,
      customElements: registry,
      registry,
    });
    shadow.innerHTML = html;
    // Only now, with the shadow root already attached and populated, does this host rejoin the document
    // - connecting it is what triggers its upgrade reaction (once the caller's own tag-defining import has
    // run), and `this.shadowRoot` is already non-null by that point, which is what makes a host class that
    // checks for it first (`NextScopedElementsMixin`'s own `attachShadow()`) reuse this one instead of
    // creating its own.
    parent.insertBefore(clone, nextSibling);
    reattached.push(clone);
  }
  return reattached;
}
