// Builds `dist/scoped-registry-hybrid.min.js`: the vendored spec 1.x polyfill
// (../../ui/components/core/test/scoped-registry-v1/scoped-custom-element-registry.min.js) with
// `src/hybrid-patch.js` appended, bundled as one classic script with esbuild - the same way the 1.x
// polyfill is built (see its own README): esbuild, not closure, so `Object.defineProperty(<obj>, 'name', …)`
// string keys survive minification.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as esbuild from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const v1Path = path.resolve(root, '../../packages/ui/components/core/test/scoped-registry-v1/scoped-custom-element-registry.min.js');

const v1 = readFileSync(v1Path, 'utf8');
const patch = readFileSync(path.join(root, 'src/hybrid-patch.js'), 'utf8');
// Force-enabled: this package exists to patch the polyfill, not to decide whether it loads - the demo
// (or whoever embeds this) sets `window.CustomElementRegistryPolyfill = { force: true }` before this
// script, same as the plain 1.x polyfill's own "forced" mode.
const combined = `${v1}\n;(() => {\n${patch}\n})();\n`;

const result = await esbuild.transform(combined, { minify: true, target: 'es2022' });

mkdirSync(path.join(root, 'dist'), { recursive: true });
writeFileSync(path.join(root, 'dist/scoped-registry-hybrid.min.js'), result.code);
console.log(`[hybrid-polyfill] built dist/scoped-registry-hybrid.min.js (${result.code.length} bytes) from v1 @ ${v1Path}`);
