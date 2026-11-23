/**
 * The three scoped-registry SSR scenarios, as assertions (see the package README for the
 * full measured read-out and context). Each test shells out to the real demo harness so CI
 * exercises the same server render + real Chromium path as `npm run demo:*`.
 */
import { expect } from 'chai';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function runScenario(key) {
  const out = execFileSync('node', ['scripts/run-scenario.mjs', key], {
    cwd: root,
    encoding: 'utf8',
  });
  const jsonStart = out.indexOf('{');
  return JSON.parse(out.slice(jsonStart, out.indexOf('\n}', jsonStart) + 2));
}

describe('ScopedElementsMixin SSR scenarios', () => {
  it('A: old polyfill + old mixin - works (baseline)', () => {
    const r = runScenario('a');
    expect(r.hostCount).to.equal(1);
    expect(r.childTexts).to.deep.equal(['child ok']);
    expect(r.consoleErrors).to.deep.equal([]);
  });

  it('B: new polyfill + old mixin - breaks (avoid this combination)', () => {
    const r = runScenario('b');
    expect(r.hostCount).to.equal(0);
    expect(r.consoleErrors.join(' ')).to.contain('importNode is not a function');
  });

  it('C: hybrid polyfill + hybrid mixin - hydrates and claims its registry', () => {
    const r = runScenario('c');
    expect(r.hydration.ok).to.equal(true);
    expect(r.hydration.claims.claimed).to.have.length(1);
    expect(r.hydration.claims.unknown).to.deep.equal([]);
  });

  it('C: the old mixin on the same page still breaks - polyfill alone does not fix it', () => {
    const r = runScenario('c');
    expect(r.consoleErrors.join(' ')).to.contain('importNode is not a function');
  });
});
