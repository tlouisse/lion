import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

// The server half of the example: it serves what server/build.mjs built. It knows nothing about Lion or rollup -
// `npm run build` produced dist/, and this is the thing the browser talks to.
// DIST/PORT let a measurement serve two builds side by side (with and without SSR).
const root = join(import.meta.dirname, '..', process.env.DIST ?? 'client/dist');
const port = Number(process.env.PORT || 4321);
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.map', 'application/json; charset=utf-8'],
]);

if (!existsSync(join(root, 'index.html'))) {
  console.error('dist/index.html is missing - run `npm run build` first.');
  process.exit(1);
}

const server = createServer((request, response) => {
  const requested = normalize(
    decodeURIComponent(new URL(request.url, 'http://localhost').pathname),
  );
  let file = join(root, requested);
  if (!file.startsWith(root)) {
    response.writeHead(403).end('forbidden');
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) file = join(root, 'index.html');

  response.writeHead(200, {
    'content-type': types.get(extname(file)) || 'application/octet-stream',
  });
  createReadStream(file).pipe(response);
});

server.listen(port, () => {
  console.log(`serving dist/ on http://localhost:${port}`);
});
