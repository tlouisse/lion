/**
 * Opt-in loader for the Super Mario World overlay on this portal.
 *
 * The overlay ITSELF is deliberately not in this repository. It is Nintendo art extracted from a
 * ROM on the machine that runs it - see the separate `smw-lion-canvas` project, which generates
 * `assets-extracted/mario-overlay.user.js` locally (`tools/make_overlay.py`) and gitignores it.
 * This file only wires a URL up, so what is committed here keeps zero third-party assets.
 *
 * The switch is read here rather than in the layout, because the portal's pages are static: at
 * render time `Astro.url.search` is empty, so only the browser can see the query.
 *
 *   /next?mario        -> the default local overlay build
 *   /next?mario=<url>  -> an overlay served from somewhere else
 *
 * Controls: arrows/WASD move, space jumps, shift runs, X does the cape spin, F8 shows colliders.
 */
(() => {
  if (window.__marioOverlay) return;

  const params = new URLSearchParams(window.location.search);
  if (!params.has('mario')) return; // inert until asked for

  const url = params.get('mario') || 'http://localhost:5177/assets-extracted/mario-overlay.user.js';

  const script = document.createElement('script');
  script.src = url;
  document.documentElement.appendChild(script);
})();
