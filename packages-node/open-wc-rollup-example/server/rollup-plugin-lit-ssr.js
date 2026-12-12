import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Renders the app with @lit-labs/ssr after rollup has written the bundle and injects the markup into the
 * emitted index.html as declarative shadow DOM. A rollup plugin is all this needs to be: rollup's job is
 * done by `writeBundle`, the SSR itself is one `render()` call, and it runs in a child process because the
 * SSR DOM shim installs globals that must not leak into rollup's own process.
 */
export function litSsr() {
  return {
    name: 'lit-ssr',
    async writeBundle(outputOptions) {
      const { dir } = outputOptions;
      if (!dir) throw new Error('lit-ssr: this plugin needs an output.dir');
      const indexPath = join(dir, 'index.html');
      execFileSync(
        process.execPath,
        [fileURLToPath(new URL('./prerender.js', import.meta.url)), indexPath],
        {
          stdio: 'inherit',
        },
      );
      console.log(`lit-ssr: prerendered ${indexPath}`);
    },
  };
}
