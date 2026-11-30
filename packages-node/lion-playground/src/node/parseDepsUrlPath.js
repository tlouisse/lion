/**
 * Splits a `/deps/<package>/<path>` request URL (minus its leading `/deps`, decoded, query-stripped)
 * into the bare npm package name and the subpath requested inside it.
 *
 * Two different callers hit this exact URL space with two different shapes for the package segment,
 * and both have to resolve to the SAME installed package on disk:
 *
 * 1. This site's own generated import map uses the version-less form, `<pkg>/<path>` (see
 *    `packages-node/lion-playground/src/cli/vendorImportMapTargets.js`'s own url-scheme comment) -
 *    `parseDepsUrlPath('lit/index.js')` -> `{ packageName: 'lit', rest: 'index.js' }`.
 * 2. `<playground-project>`'s own bare-specifier CDN resolver (used whenever its import map has no
 *    *exact* key for a specifier it needs - a package-root import with no subpath is common) never
 *    consults this site's import map at all: it always resolves through a CDN (`cdnBaseUrl`) and
 *    requests the resolved file as `<pkg>@<version>/<path>` - WITH the version baked into the package
 *    segment. Measured: pointing `cdnBaseUrl` at this same `/deps` endpoint (instead of the default,
 *    unpkg.com, which 404s on transitive files it does not happen to carry at the exact guessed subpath
 *    - observed on `@lit-labs/ssr`'s own `node-fetch` dependency) sends every such lookup here in THIS
 *    shape - `parseDepsUrlPath('lit@3.3.3/index.js')` must ALSO resolve to `{ packageName: 'lit', rest:
 *    'index.js' }`, stripping the version, or every one of those lookups 404s against a package name
 *    that does not exist (`'lit@3.3.3'` is not an installed package).
 *
 * Both shapes exist, right now, in the same running dev server - not a hypothetical. Left unhandled,
 * the SAME confusing symptom appears either way: `require.resolve.paths(packageName)` finds nothing (the
 * literal, unstripped segment is never an installed package name), this file's own `configureServer`
 * middleware falls through to `next()`, the request 404s - but the *importing* module's own request
 * still reports 200 (it IS served correctly), so the only visible symptom is "Failed to fetch dynamically
 * imported module" against the importer, not against the actually-missing file.
 *
 * @param {string} urlPath - the `/deps` middleware's request path with its leading `/deps` and any query
 *   string already removed, decoded.
 * @returns {{ packageName: string, rest: string }}
 */
export function parseDepsUrlPath(urlPath) {
  const segments = urlPath.split('/');
  const versionedSegment = /^(@?[^@]+)@[^/]+$/;
  const packageName = segments[0].startsWith('@')
    ? `${segments[0]}/${(segments[1] || '').replace(versionedSegment, '$1')}`
    : segments[0].replace(versionedSegment, '$1');
  const rest = (segments[0].startsWith('@') ? segments.slice(2) : segments.slice(1)).join('/');
  return { packageName, rest };
}
