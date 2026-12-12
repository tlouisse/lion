/* eslint-disable import/no-extraneous-dependencies -- @lit-labs/ssr and @lion/ui resolve from the repo root
   node_modules: this example is outside the workspaces and is built against the checkout it lives in. */
import { readFileSync, writeFileSync } from 'node:fs';

// Runs the app's template in Node and writes the result into the built index.html, so the first paint has
// content. Invoked by server/rollup-plugin-lit-ssr.js in its own process: the DOM shim installs globals
// (document, window, customElements) and must do so before any component module is evaluated, which is also
// why every import below is dynamic - a static import would hoist above the shim.
const { render } = await import('@lit-labs/ssr/lib/render-with-global-dom-shim.js');
const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');

// The shim installs window/document/customElements but not the Node constructor on globalThis, and Lion's
// form-core reads Node.DOCUMENT_POSITION_* while its module evaluates.
const { Node: NodeShim } = await import('@lit-labs/ssr-dom-shim');
globalThis.Node ??= NodeShim;

// The shim copies window's enumerable members onto globalThis but never defines `window` itself, while
// @open-wc/scoped-elements reads window.scopedElementsVersions at module scope.
globalThis.window ??= globalThis;

// @lit-labs/ssr-dom-shim invokes listeners as `listener(event)`, while the DOM calls them with
// `this` set to the current target. Lion's form controls register methods in their constructor and
// dispatch during it, so without this binding the server render throws on `this === undefined`.
// Upstream fix belongs in the shim; this keeps the experiment honest about where the gap is.
const { EventTarget: EventTargetShim } = await import('@lit-labs/ssr-dom-shim');
const boundListeners = new WeakMap();
const addListener = EventTargetShim.prototype.addEventListener;
const removeListener = EventTargetShim.prototype.removeEventListener;
EventTargetShim.prototype.addEventListener = function addEventListener(type, listener, options) {
  if (typeof listener !== 'function') return addListener.call(this, type, listener, options);
  let perTarget = boundListeners.get(this);
  if (!perTarget) {
    perTarget = new Map();
    boundListeners.set(this, perTarget);
  }
  let perType = perTarget.get(type);
  if (!perType) {
    perType = new Map();
    perTarget.set(type, perType);
  }
  let bound = perType.get(listener);
  if (!bound) {
    bound = listener.bind(this);
    perType.set(listener, bound);
  }
  return addListener.call(this, type, bound, options);
};
EventTargetShim.prototype.removeEventListener = function removeEventListener(
  type,
  listener,
  options,
) {
  const bound = boundListeners.get(this)?.get(type)?.get(listener) ?? listener;
  return removeListener.call(this, type, bound, options);
};

// A browser element always has a `children` NodeList; the shim element only gets one once children are
// appended, which happens after the shadow render. Lion's templates read it while rendering, so the
// server would throw where the browser sees an empty list.
const { Element: ElementShim } = await import('@lit-labs/ssr-dom-shim');
if (!('children' in ElementShim.prototype)) {
  Object.defineProperty(ElementShim.prototype, 'children', {
    get() {
      return [];
    },
    configurable: true,
  });
}

// The definitions are the point of SSR here: the shimmed registry needs to know the elements, otherwise
// <lion-input> renders as an empty tag with no shadow root.
await import('@lion/ui/define/lion-input.js');
await import('@lion/ui/define/lion-button.js');
await import('@lion/ui/define/lion-dialog.js');
await import('@lion/ui/define/lion-tooltip.js');
await import('@lion/ui/define/lion-drawer.js');

const { appTemplate } = await import('../client/app-template.js');

const indexPath = process.argv[2];
if (!indexPath) throw new Error('usage: node server/prerender.js <built index.html>');

const markup = await collectResult(render(appTemplate()));
const marker = '<div id="app"></div>';
const html = readFileSync(indexPath, 'utf8');
if (!html.includes(marker)) {
  throw new Error(`lit-ssr: ${indexPath} has no ${marker} to render into`);
}
writeFileSync(indexPath, html.replace(marker, `<div id="app">${markup}</div>`));
