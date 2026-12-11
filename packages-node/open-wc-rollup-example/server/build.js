/* eslint-disable import/no-extraneous-dependencies -- rollup arrives as @open-wc/building-rollup's peer
   rather than a declared dependency (see README: the repo's version linter allows one rollup version), and
   the preset is a devDependency because this build is a dev step. */
import { rollup } from 'rollup';
import config from './rollup.config.js';

// Runs the build in server/rollup.config.js. Keeping the two apart is the point: the config is the thing you
// read, and this is the three lines that execute it.
const bundle = await rollup(config);
await bundle.write(config.output);
await bundle.close();
