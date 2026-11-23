#!/usr/bin/env node
/**
 * Syntax-checks every inline `<script>` in every `.astro` file (git-tracked) the same way Astro's
 * own Vite pipeline does - an esbuild transform with the `ts` loader, because Astro permits
 * TypeScript-only syntax (`as HTMLDialogElement`, etc.) in any inline script regardless of
 * whether it declares `lang="ts"` - so a broken escape inside a page's client script (a missing
 * backslash before a backtick inside a nested template literal is the one that actually happened
 * here) fails `npm run lint` instead of only surfacing as a 500 on the compiled script URL once
 * the dev server is running.
 *
 * Skipped: `<script src="…">` (nothing inline to check) and
 * `<script type="application/json">` (data, not code). Astro does not template-interpolate inside
 * a plain `<script>` body (unlike the rest of the page), so the extracted text is exactly what the
 * browser receives - a real syntax error here is a real syntax error there.
 *
 * Usage: node scripts/check-inline-astro-scripts.mjs [file ...]   (defaults to every tracked .astro file)
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';

const SCRIPT_TAG = /<script(?![^>]*\bsrc=)(?![^>]*type=["']application\/json["'])[^>]*>([\s\S]*?)<\/script>/gi;

function trackedAstroFiles() {
  const output = execFileSync('git', ['ls-files', '*.astro'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return output.split('\n').filter(Boolean);
}

const files = process.argv.slice(2).length ? process.argv.slice(2) : trackedAstroFiles();
let failures = 0;

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  let match;
  let index = 0;
  SCRIPT_TAG.lastIndex = 0;
  while ((match = SCRIPT_TAG.exec(text))) {
    index += 1;
    const body = match[1];
    if (!body.trim()) continue;
    try {
      // eslint-disable-next-line no-await-in-loop
      await transform(body, { loader: 'ts', sourcefile: `${file}#script${index}` });
    } catch (error) {
      failures += 1;
      const message = (error.errors || [{ text: String(error.message) }])
        .map(e => (e.location ? `${file}:${e.location.line} - ${e.text}` : e.text))
        .join('\n');
      console.error(`\n${file} — inline <script> #${index} failed esbuild's TS/JS parse:\n${message}`);
    }
  }
}

if (failures) {
  console.error(`\n${failures} inline <script> block(s) failed a syntax check.`);
  process.exit(1);
}
console.log(`inline <script> blocks in ${files.length} .astro file(s): all syntactically valid.`);
