/* eslint-disable import/no-extraneous-dependencies -- @lion/ui is this monorepo's own package; it resolves
   through the repo root node_modules, which is the point: the example bundles the Lion in this checkout. */
import { html, render } from 'lit';

// The app is one entry with two imports. Everything these pull in - lit, the Lion base classes, the
// localize machinery, the validators - ends up in a single bundle, and nothing that is not imported does.
import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';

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
  `,
  document.querySelector('#app'),
);
