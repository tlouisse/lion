/**
 * The "server" side of the three scenarios: `@lit-labs/ssr`'s `render()`, run in plain Node (no
 * browser, no polyfill - that is the whole point of SSR). No scoped registry exists here, so both
 * mixins fall back to the global `customElements` registry while rendering (see each mixin's
 * `isServer` branch); the hybrid host additionally gets the hydration markers spliced onto its
 * opening tag, which is the client's only way to find out which registry a declarative shadow
 * root belongs to (see `scopedElementsHydration.js`).
 */
import { render } from '@lit-labs/ssr';
import { html } from 'lit';
import {
  ChildEl,
  OldHost,
  HybridHost,
  OLD_HOST_TAG,
  HYBRID_HOST_TAG,
  hybridHostMarkupAttributes,
} from './demo-elements.js';

customElements.define('demo-ssr-child', ChildEl);
customElements.define(OLD_HOST_TAG, OldHost);
customElements.define(HYBRID_HOST_TAG, HybridHost);

function renderToString(template) {
  let out = '';
  for (const chunk of render(template)) {
    out += chunk;
  }
  return out;
}

/** @returns {string} server rendered markup for the old-mixin host, no hydration markers. */
export function renderOldHostHtml() {
  return renderToString(html`<demo-ssr-old-host></demo-ssr-old-host>`);
}

/** @returns {string} server rendered markup for the hybrid-mixin host, with hydration markers. */
export function renderHybridHostHtml() {
  const markup = renderToString(html`<demo-ssr-hybrid-host></demo-ssr-hybrid-host>`);
  const attrs = Object.entries(hybridHostMarkupAttributes)
    .map(([name, value]) => `${name}="${value}"`)
    .join(' ');
  // lit-html has no dynamic-attribute-name interpolation; the attributes @lit-labs/ssr would need
  // a real server integration to add are spliced onto the already rendered opening tag instead -
  // this is the demo's stand-in for "the real server half", documented as still open in PR #2899.
  return markup.replace('<demo-ssr-hybrid-host', `<demo-ssr-hybrid-host ${attrs}`);
}
