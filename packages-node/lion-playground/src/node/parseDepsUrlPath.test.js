/* eslint-disable import/no-extraneous-dependencies */
import { expect } from 'chai';
import { parseDepsUrlPath } from './parseDepsUrlPath.js';

describe('parseDepsUrlPath', () => {
  describe("this site's own import map shape (no version in the package segment)", () => {
    it('splits a scoped package + subpath', () => {
      expect(parseDepsUrlPath('@lit-labs/ssr/index.js')).to.deep.equal({
        packageName: '@lit-labs/ssr',
        rest: 'index.js',
      });
    });

    it('splits an unscoped package + nested subpath', () => {
      expect(parseDepsUrlPath('lit/directives/if-defined.js')).to.deep.equal({
        packageName: 'lit',
        rest: 'directives/if-defined.js',
      });
    });

    it('splits a bare package name with no subpath at all', () => {
      expect(parseDepsUrlPath('lit')).to.deep.equal({ packageName: 'lit', rest: '' });
    });
  });

  describe("<playground-project>'s own CDN-resolver shape (version baked into the package segment)", () => {
    // The bug this file exists to fix: `<playground-project>`'s own bare-specifier resolver falls back to
    // a CDN (unpkg.com by default) whenever its import map has no *exact* key for a specifier, and
    // requests the resolved file as `<pkg>@<version>/<path>` - this exact shape, not the version-less one
    // above. Pointing its `cdnBaseUrl` at this same `/deps` endpoint (done so every lookup resolves from
    // what is actually installed, not from a CDN that 404s on transitive files, instead of leaving the
    // CDN as the only path for specifiers the import map happens to miss) means this middleware receives
    // BOTH shapes, on the same running server, and has to resolve both to the same on-disk package.
    it('strips the version from a scoped package segment', () => {
      expect(parseDepsUrlPath('@lit-labs/ssr@4.1.0/index.js')).to.deep.equal({
        packageName: '@lit-labs/ssr',
        rest: 'index.js',
      });
    });

    it('strips the version from an unscoped package segment', () => {
      expect(parseDepsUrlPath('lit@3.3.3/index.js')).to.deep.equal({
        packageName: 'lit',
        rest: 'index.js',
      });
    });

    it('strips a pre-release version suffix too', () => {
      expect(parseDepsUrlPath('lit@3.3.3-pre.1/index.js')).to.deep.equal({
        packageName: 'lit',
        rest: 'index.js',
      });
    });

    it('strips the version from a scoped package with no subpath', () => {
      expect(parseDepsUrlPath('@lit-labs/ssr@4.1.0')).to.deep.equal({
        packageName: '@lit-labs/ssr',
        rest: '',
      });
    });

    // Regression guard for the actual failure this package's own render entry hit: a nested
    // (sub-dependency) file under a versioned scoped package, several path segments deep.
    it('resolves a deep nested subpath under a versioned scoped package', () => {
      expect(
        parseDepsUrlPath('@lit-labs/ssr@4.1.0/node_modules/node-fetch/src/index.js'),
      ).to.deep.equal({
        packageName: '@lit-labs/ssr',
        rest: 'node_modules/node-fetch/src/index.js',
      });
    });
  });

  describe('a scoped package name is never mistaken for one with a version suffix', () => {
    // `@lit-labs` on its own (the scope segment) must never be treated as "package `lit-labs` at version
    // `labs`" - only a literal `@` INSIDE the package-name segment (after the scope) means "version
    // follows", never the one that starts the scope itself.
    it('does not strip anything from an already version-less scoped package', () => {
      expect(parseDepsUrlPath('@open-wc/scoped-elements/lit-element.js')).to.deep.equal({
        packageName: '@open-wc/scoped-elements',
        rest: 'lit-element.js',
      });
    });
  });
});
