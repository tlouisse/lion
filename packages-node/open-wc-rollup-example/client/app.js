/* eslint-disable import/no-extraneous-dependencies -- @lion/ui is this monorepo's own package; it resolves
   through the repo root node_modules, which is the point: the example bundles the Lion in this checkout. */
import { html, render } from 'lit';

// Two systems of @lion/ui, on purpose: the form side (input, button) and the overlays (dialog, tooltip,
// drawer). Each system ends up in its own chunk (see `manualChunks` in server/rollup.config.js), so the
// report says what each one costs instead of lumping them into one "lion" number.
import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-dialog.js';
import '@lion/ui/define/lion-tooltip.js';
import '@lion/ui/define/lion-drawer.js';

function greet() {
  const input = document.querySelector('#name');
  const name = input.modelValue;
  document.querySelector('#output').textContent = name ? `Hello, ${name}!` : 'Type a name first.';
}

render(
  html`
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
  `,
  document.querySelector('#app'),
);
