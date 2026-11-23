#!/usr/bin/env node
/**
 * Dev-only entry point for the portal: installs `portal/`'s own dependencies on first use and
 * then runs its dev server.
 *
 * `portal` is deliberately NOT a root npm workspace - keeping it out of workspace hoisting keeps
 * its (large, churny: Astro, CodeMirror, playground-elements, …) dependency tree off the main
 * repo's supply-chain attack surface. That is a feature, not an oversight: do not add it to the
 * root `workspaces` array. This script is the ergonomic fix for the one real cost of that
 * isolation - a `portal/node_modules` someone has to remember to install separately - without
 * touching the isolation itself.
 */
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const portalDir = path.join(repoRoot, 'portal');
const astroBin = path.join(portalDir, 'node_modules', '.bin', 'astro');

if (!existsSync(astroBin)) {
  console.log('portal/node_modules is missing or incomplete - installing (dev-only, not hoisted into the root tree)…');
  const install = spawnSync('npm', ['install'], { cwd: portalDir, stdio: 'inherit' });
  if (install.status !== 0) {
    process.exit(install.status ?? 1);
  }
}

const dev = spawnSync('npm', ['run', 'dev', ...process.argv.slice(2)], { cwd: portalDir, stdio: 'inherit' });
process.exit(dev.status ?? 0);
