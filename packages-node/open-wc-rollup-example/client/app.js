/* eslint-disable import/no-extraneous-dependencies -- @lion/ui is this monorepo's own package; it resolves
   through the repo root node_modules, which is the point: the example bundles the Lion in this checkout. */
// Must come before lit is evaluated: it teaches LitElement to adopt the server-rendered shadow roots
// (declarative shadow DOM) instead of re-rendering them.
import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { hydrate } from '@lit-labs/ssr-client';
import { render } from 'lit';

// Two systems of @lion/ui, on purpose: the form side (input, button) and the overlays (dialog, tooltip,
// drawer). Each system ends up in its own chunk (see `manualChunks` in server/rollup.config.js), so the
// report says what each one costs instead of lumping them into one "lion" number.
import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-dialog.js';
import '@lion/ui/define/lion-tooltip.js';
import '@lion/ui/define/lion-drawer.js';
import { appTemplate } from './app-template.js';

// The same template the server rendered (server/prerender.js): the markup is already there, this either
// hydrates it or renders it from scratch when the page was served without SSR. `hydrate()` is the half of
// @lit-labs/ssr-client that walks lit's part markers; the hydrate support above covers the components'
// shadow roots.
const root = document.querySelector('#app');
const template = appTemplate();
if (root.firstChild) {
  hydrate(template, root);
} else {
  render(template, root);
}
