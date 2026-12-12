import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { VERSION as rollupVersion } from 'rollup';
import { createSpaConfig } from '@open-wc/building-rollup';
import { litSsr } from './rollup-plugin-lit-ssr.js';

// This file is the build, and it is a server file: rollup and the open-wc preset run in Node, reading
// client/ and writing client/dist/. The browser never sees any of it.
const input = './client/index.html';

// `OUT_DIR` lets a measurement build a second copy (SSR off / on) next to the normal one; `LIT_SSR=1`
// appends the prerender plugin, which turns the same template into the first paint.
const outputDir = process.env.OUT_DIR ?? 'client/dist';

// createSpaConfig is the open-wc preset for an app with an index.html entry: it reads the <script
// type="module"> tags out of the html (@web/rollup-plugin-html), resolves bare imports from node_modules
// (@rollup/plugin-node-resolve), transpiles what needs it (@rollup/plugin-babel), minifies
// (@rollup/plugin-terser) and writes the hashed bundle back into a built index.html. The preset's own
// plugin list is kept below and only extended - never replaced.
const preset = createSpaConfig({
  input,
  outputDir,
  injectServiceWorker: false,
  developmentMode: false,
});

// Which subsystem a file of @lion/ui belongs to. The bars in the playground's tree and the report's bundle
// list are these names: lion-core (the base classes and helpers), lion-forms (form-core and everything that
// builds on it), lion-overlays (dialog, drawer, tooltip, the overlay container itself), lion-localize, and
// lion-components for the rest (accordion, calendar, tabs, menu, …).
const LION_SYSTEMS = new Map([
  ['lion-core', ['core', 'helpers']],
  ['lion-localize', ['localize']],
  [
    'lion-forms',
    [
      'form-core',
      'form',
      'form-integrations',
      'input',
      'input-amount',
      'input-amount-dropdown',
      'input-date',
      'input-datepicker',
      'input-email',
      'input-file',
      'input-iban',
      'input-range',
      'input-stepper',
      'input-tel',
      'input-tel-dropdown',
      'fieldset',
      'checkbox-group',
      'radio-group',
      'select',
      'select-rich',
      'listbox',
      'combobox',
      'switch',
      'textarea',
    ],
  ],
  ['lion-overlays', ['overlays', 'dialog', 'drawer', 'tooltip']],
]);

const lionSystemFor = id => {
  // `exports/define/lion-dialog.js` is a define shim, and it belongs with the thing it defines.
  const define = id.match(/exports\/define\/lion-([^/]+)\.js$/);
  const dir = define ? define[1] : id.match(/\/packages\/ui\/components\/([^/]+)\//)?.[1];
  if (dir) {
    for (const [system, dirs] of LION_SYSTEMS) {
      if (dirs.some(candidate => dir === candidate || dir.startsWith(`${candidate}-`)))
        return system;
    }
  }
  // Anything not in a system keeps rollup's own chunking: naming a catch-all here would pull every
  // dynamically imported module that matches nothing (the overlay controller, for one) into it.
  return undefined;
};

let moduleCount = 0;

/**
 * Writes what the build actually did next to its output (`client/dist/build-report.json`), so a page can
 * show real numbers instead of a claim about them: versions, the bundles and their sizes, module counts.
 * Timings are left out on purpose - they move with the machine and would make two builds of the same code
 * differ.
 */
const buildReport = {
  name: 'build-report',
  // `getModuleIds` belongs to the build phase: in `generateBundle` rollup has already handed the graph over.
  buildEnd() {
    moduleCount = [...this.getModuleIds()].length;
  },
  generateBundle(_options, bundle) {
    const require = createRequire(import.meta.url);
    const openWcVersion = JSON.parse(
      readFileSync(require.resolve('@open-wc/building-rollup/package.json'), 'utf8'),
    ).version;
    const chunks = Object.values(bundle).filter(item => item.type === 'chunk');
    const entryChunk = chunks.find(chunk => chunk.isEntry);
    // The split is the point of `manualChunks` below: lion-* is @lion/ui, vendor-* everything else external,
    // app this app's own code. Their sizes are what "how big is Lion here" actually means.
    // Only the named system chunks plus the entry: dynamic-import chunks (one locale each) are not what the
    // first load costs, and listing 35 of them would bury the numbers that matter.
    const isSystemChunk = chunk => chunk.isEntry || /^(lion-|vendor$)/.test(chunk.name ?? '');
    const lazilyLoaded = chunks.filter(chunk => !isSystemChunk(chunk));
    const bundles = chunks
      .filter(isSystemChunk)
      .map(chunk => ({
        name: chunk.isEntry ? 'app' : chunk.name,
        file: chunk.fileName,
        bytes: Buffer.byteLength(chunk.code),
      }))
      .sort((a, b) => b.bytes - a.bytes);
    const report = {
      rollup: rollupVersion,
      openWcBuildingRollup: openWcVersion,
      input,
      output: 'client/dist',
      entry: entryChunk ? entryChunk.fileName : null,
      entryBytes: entryChunk ? Buffer.byteLength(entryChunk.code) : 0,
      bundles,
      modules: moduleCount,
      chunks: chunks.length,
      // What stays off the critical path: every dynamic import the build kept dynamic, and its total.
      lazy: {
        chunks: lazilyLoaded.length,
        bytes: lazilyLoaded.reduce((total, chunk) => total + Buffer.byteLength(chunk.code), 0),
      },
      // Anything the build emitted that is not a chunk - the css the html plugin extracts, mostly. Named so
      // the tree can show them with their size like the bundles.
      assets: Object.values(bundle)
        .filter(item => item.type === 'asset' && item.fileName !== 'build-report.json')
        .map(item => ({ file: item.fileName, bytes: Buffer.byteLength(String(item.source)) })),
    };

    this.emitFile({
      type: 'asset',
      fileName: 'build-report.json',
      source: JSON.stringify(report, null, 2),
    });
    console.log(
      `built ${report.input} -> ${report.output}/${report.entry} (${report.entryBytes} bytes), ${bundles
        .map(item => `${item.name} ${item.bytes} B`)
        .join(', ')} - ${report.modules} modules, rollup ${report.rollup}, ` +
        `@open-wc/building-rollup ${report.openWcBuildingRollup}`,
    );
  },
};

export default {
  ...preset,
  input,
  output: {
    ...preset.output,
    // Readable chunk names, so the output folder says which is which.
    chunkFileNames: '[name]-[hash].js',
    manualChunks(id) {
      // Locale files are reached through `import()` (form-core's loader picks one at runtime). Giving them a
      // chunk name would move every locale into that chunk - 35 of them here - and defeat the lazy load: a
      // static number would then be honest about bytes and wrong about what the browser ever fetches.
      if (id.includes('/translations/')) return undefined;
      // The mixin imports the controller dynamically; a chunk name here would drag it back into the eager
      // overlays chunk and defeat exactly that (see OverlayMixin's `loadOverlayController`).
      if (id.endsWith('/overlays/src/OverlayController.js')) return undefined;
      // Per system, not one "lion" blob: @lion/ui is a monorepo of subsystems (packages/ui/components/<x>),
      // and a single number hides which of them costs what. A workspace package is reached through the
      // repo's own packages/ folder, not node_modules; a *dependency* reached through that folder's own
      // node_modules (packages/ui/node_modules/@bundled-es-modules/...) is third-party, not Lion.
      if (id.includes('/node_modules/@lion/')) return lionSystemFor(id);
      if (id.includes('/packages/ui/') && !id.includes('/node_modules/')) return lionSystemFor(id);
      if (id.includes('/node_modules/')) return 'vendor';
      return undefined;
    },
  },
  plugins: [...preset.plugins, buildReport, ...(process.env.LIT_SSR === '1' ? [litSsr()] : [])],
};
