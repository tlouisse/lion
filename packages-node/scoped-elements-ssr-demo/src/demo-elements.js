/**
 * Shared child + two host flavours for the three SSR scenarios.
 *
 * `OldHost` is built on `@open-wc/scoped-elements@3` directly (the same mixin the published
 * `ScopedElementsMixin` on `origin/master` wraps): it only ever speaks the 0.x contract
 * (`shadowRoot.createElement`, `attachShadow({ customElements })`).
 *
 * `HybridHost` is built on this branch's `ScopedElementsMixinV4` (`packages/ui/components/core/src/
 * ScopedElementsMixinV4.js`): it detects which contract the environment implements at runtime and
 * speaks either one, so it is the "new ScopedElementsMixin" referred to in all three scenarios.
 */
import { LitElement, html, isServer } from 'lit';
import { ScopedElementsMixin as OpenWcScopedElementsMixinV3 } from '@open-wc/scoped-elements/lit-element.js';
import { ScopedElementsMixinV4 } from '../../../packages/ui/components/core/src/ScopedElementsMixinV4.js';
import {
  scopedRegistryHash,
  scopedRegistryMarkupAttributes,
} from '../../../packages/ui/components/core/src/scopedElementsHydration.js';

export class ChildEl extends LitElement {
  render() {
    return html`<span data-testid="child">child ok</span>`;
  }
}

export class OldHost extends OpenWcScopedElementsMixinV3(LitElement) {
  static scopedElements = { 'demo-ssr-child': ChildEl };

  render() {
    return html`<div data-testid="host">old-mixin host: <demo-ssr-child></demo-ssr-child></div>`;
  }
}

export class HybridHost extends ScopedElementsMixinV4(LitElement) {
  static scopedElements = { 'demo-ssr-child': ChildEl };

  render() {
    return html`<div data-testid="host">hybrid-mixin host: <demo-ssr-child></demo-ssr-child></div>`;
  }
}

export const OLD_HOST_TAG = 'demo-ssr-old-host';
export const HYBRID_HOST_TAG = 'demo-ssr-hybrid-host';

/** Stable per-build identity used by the hydration hash (see scopedElementsHydration.js). */
export const HYBRID_HOST_HASH = scopedRegistryHash({
  tagName: HYBRID_HOST_TAG,
  version: '1.0.0-demo',
});

/**
 * The attributes the "server" (our @lit-labs/ssr render call) puts on the hybrid host so the
 * client can claim its declarative shadow root for the right registry. Only the hybrid mixin
 * supports this (see ScopedElementsMixinV4's `attachShadow` reusing a server rendered root); the
 * old mixin has no hydration story, which is exactly scenario comparison point 3's trade-off.
 */
export const hybridHostMarkupAttributes = scopedRegistryMarkupAttributes(HYBRID_HOST_HASH);

export const isServerEnv = isServer;
