import { cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// The portal serves this example's build output at `<base>/open-wc-rollup/`. Dev reads `dist/` straight off
// disk (the astro middleware), and a static build has to carry a copy - this is the copy step, run from the
// portal's build. A checkout that never installed this example has no dist and is not a failure: the portal
// still builds, and the tab says how to produce it.
const dist = join(import.meta.dirname, 'client', 'dist');
const site = join(import.meta.dirname, '..', '..', '_site');

if (!existsSync(dist)) {
  console.warn(
    'open-wc-rollup: no client/dist/ - run `npm install && npm run build` in this folder to serve it.',
  );
  process.exit(0);
}
if (!existsSync(site)) {
  console.warn(`open-wc-rollup: ${site} does not exist yet - run the portal build first.`);
  process.exit(0);
}

cpSync(dist, join(site, 'open-wc-rollup'), { recursive: true });
console.log('open-wc-rollup: copied client/dist/ -> _site/open-wc-rollup/');

// The SSR build lives next to it (`npm run build:ssr`), so the two can be compared on the same host.
const distSsr = join(import.meta.dirname, 'client', 'dist-ssr');
if (existsSync(distSsr)) {
  cpSync(distSsr, join(site, 'open-wc-rollup-ssr'), { recursive: true });
  console.log('open-wc-rollup: copied client/dist-ssr/ -> _site/open-wc-rollup-ssr/');
}
