/* eslint-disable import/no-extraneous-dependencies -- 'lit' resolves from the repo root node_modules; this
   example is outside the workspaces and builds against the checkout it lives in. */
import { html } from 'lit';

// The app's markup, in one place: the browser entry renders it, and server/prerender.js renders the same
// template in Node so the first paint has content (the markup arrives as declarative shadow DOM).
export function greet() {
  const input = document.querySelector('#name');
  const name = input.modelValue;
  document.querySelector('#output').textContent = name ? `Hello, ${name}!` : 'Type a name first.';
}

export const appTemplate = () => html`
  <lion-input id="name" label="Your name" .modelValue=${''}></lion-input>
  <p>
    <lion-button @click=${() => greet()}>Greet</lion-button>
  </p>
  <p id="output">Waiting for a name…</p>

  <h2>Overlays</h2>
  <!-- Not a <p>: the html parser closes it before the overlay panels' <div>s, which would take the
       content out of the dialog element and leave OverlayController without a .contentNode. -->
  <div class="row">
    <lion-dialog>
      <lion-button slot="invoker">Open dialog</lion-button>
      <div slot="content" class="panel">
        <p>A modal dialog, from the overlays system.</p>
        <lion-button @click=${event => event.target.closest('lion-dialog').close()}
          >Close</lion-button
        >
      </div>
    </lion-dialog>

    <lion-tooltip>
      <lion-button slot="invoker">Hover for a tooltip</lion-button>
      <span slot="content">Rendered in the overlay container, not in this subtree.</span>
    </lion-tooltip>

    <lion-drawer>
      <lion-button slot="invoker">Toggle drawer</lion-button>
      <div slot="content" class="panel">
        <p>A drawer, same overlay machinery, different placement.</p>
      </div>
    </lion-drawer>
  </div>
`;
