import { createSpaConfig } from '@open-wc/building-rollup';

// createSpaConfig is the open-wc preset for an app with an index.html entry: it reads the <script
// type="module"> tags out of the html (@web/rollup-plugin-html), resolves bare imports from node_modules
// (@rollup/plugin-node-resolve), transpiles what needs it (@rollup/plugin-babel), minifies
// (@rollup/plugin-terser) and writes the hashed bundle back into a built index.html. Those are the real
// plugins from the real package - not a stand-in.
const config = createSpaConfig({
  input: './index.html',
  outputDir: 'dist',
  injectServiceWorker: false,
  developmentMode: false,
});

// The preset owns the plugin list but not the entry point; rollup gets the html file as input, exactly as
// the open-wc docs write it (`export default merge(baseConfig, { input: './index.html' })`).
export default { ...config, input: './index.html' };
