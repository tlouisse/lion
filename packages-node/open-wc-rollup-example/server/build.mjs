/* eslint-disable import/no-extraneous-dependencies -- rollup arrives as @open-wc/building-rollup's peer
   rather than a declared dependency (see README: the repo's version linter allows one rollup version), and
   the preset is a devDependency because this build is a dev step. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { rollup, VERSION as rollupVersion } from 'rollup';
import { createSpaConfig } from '@open-wc/building-rollup';

// The whole build is a server step: rollup and the open-wc preset run here, in Node, and the browser only
// ever receives the result. `client/` is the input (index.html plus the module it names); `dist/` is the
// output, served by server/serve.mjs.
const input = './client/index.html';

// createSpaConfig is the open-wc preset for an app with an index.html entry: it reads the <script
// type="module"> tags out of the html (@web/rollup-plugin-html), resolves bare imports from node_modules
// (@rollup/plugin-node-resolve), transpiles what needs it (@rollup/plugin-babel), minifies
// (@rollup/plugin-terser) and writes the hashed bundle back into a built index.html. Those are the real
// plugins from the real package - not a stand-in.
const config = createSpaConfig({
  input,
  outputDir: 'dist',
  injectServiceWorker: false,
  developmentMode: false,
});

let moduleCount = 0;

/**
 * Writes what the build actually did next to its output (`dist/build-report.json`), so a page can show real
 * numbers instead of a claim about them: versions, entry chunk and its size, module and asset counts. Timings
 * are left out on purpose - they move with the machine and would make two builds of the same code differ.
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
    const report = {
      rollup: rollupVersion,
      openWcBuildingRollup: openWcVersion,
      input,
      entry: entryChunk ? entryChunk.fileName : null,
      entryBytes: entryChunk ? Buffer.byteLength(entryChunk.code) : 0,
      modules: moduleCount,
      chunks: chunks.length,
      assets: Object.values(bundle).filter(item => item.type === 'asset').length,
    };

    this.emitFile({ type: 'asset', fileName: 'build-report.json', source: JSON.stringify(report, null, 2) });
    console.log(
      `built ${input} -> ${report.entry} (${report.entryBytes} bytes), ` +
        `${report.modules} modules, ${report.chunks} chunks - rollup ${report.rollup}, ` +
        `@open-wc/building-rollup ${report.openWcBuildingRollup}`,
    );
  },
};

const bundle = await rollup({ ...config, input, plugins: [...config.plugins, buildReport] });
await bundle.write(config.output);
await bundle.close();
