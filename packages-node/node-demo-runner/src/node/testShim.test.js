import assert from 'node:assert/strict';

// This test file uses real mocha `describe`/`it` (global, injected by the test runner) to verify the
// SHIM's own `describe`/`it`/`test`/`getResults` - each case loads a FRESH instance of the shim module
// (via freshModule(), below) rather than importing it at this file's top level, specifically so it
// never shadows mocha's own globals of the same name - which silently swallowed every assertion here
// the first time this file imported them under their real names.

// Each test below needs its OWN queue/results state (the shim's module-level state is NOT reset
// between calls - same contract a real page importing it once would have), so a fresh ESM instance is
// loaded per test via a cache-busting query string, rather than asserting against shared, growing state.
let counter = 0;
function freshModule() {
  counter += 1;
  return import(`../browser/shims/test.js?fresh=${counter}`);
}

describe('shims: test (node:test shim)', () => {
  it('runs a passing case and reports it in getResults()', async () => {
    const { describe: d2, it: it2, getResults: getResults2 } = await freshModule();
    d2('inner suite', () => {
      it2('a passing case', () => {
        assert.equal(1 + 1, 2);
      });
    });
    const results = await getResults2();
    assert.equal(results.length, 1);
    assert.equal(results[0].status, 'pass');
    assert.equal(results[0].fullName, 'inner suite > a passing case');
  });

  it('catches a thrown assertion and reports it as fail, not an unhandled rejection', async () => {
    const { describe: d2, it: it2, getResults: getResults2 } = await freshModule();
    d2('inner suite', () => {
      it2('a failing case', () => {
        assert.equal(1, 2, 'one is not two');
      });
    });
    const results = await getResults2();
    assert.equal(results[0].status, 'fail');
    assert.match(results[0].error, /one is not two/);
  });

  it('awaits an async case before moving to the next one', async () => {
    const { describe: d2, it: it2, getResults: getResults2 } = await freshModule();
    const order = [];
    d2('ordering', () => {
      it2('first', async () => {
        await new Promise(resolve => {
          setTimeout(resolve, 10);
        });
        order.push('first');
      });
      it2('second', () => {
        order.push('second');
      });
    });
    await getResults2();
    assert.deepEqual(order, ['first', 'second']);
  });

  it('test() is the same registration as it(), flat (no describe needed)', async () => {
    const { test: test2, getResults: getResults2 } = await freshModule();
    test2('a flat case', () => {
      assert.ok(true);
    });
    const results = await getResults2();
    assert.equal(results[0].fullName, 'a flat case');
  });

  it('does not throw when run outside a browser (no globalThis.dispatchEvent)', async () => {
    // Node (this mocha run) has no EventTarget-shaped globalThis - the shim's own `dispatchEvent?.()`
    // optional-chain is what makes that safe; this proves it, rather than asserting the browser-only
    // event itself, which a real browser page can observe directly instead.
    assert.equal(typeof globalThis.addEventListener, 'undefined');
    const { describe: d2, it: it2, getResults: getResults2 } = await freshModule();
    d2('no-event suite', () => {
      it2('a case', () => assert.ok(true));
    });
    const results = await getResults2();
    assert.equal(results[0].status, 'pass');
  });
});

describe('shims: test is wired into the registry like every other covered shim', () => {
  it('is in COVERED and resolves to test.js in both the bare and node: form', async () => {
    const { COVERED, getShimImportMapEntries } = await import('../browser/shims/registry.js');
    assert.ok(COVERED.includes('test'));
    const entries = getShimImportMapEntries('https://host/shims/');
    assert.equal(entries.test, 'https://host/shims/test.js');
    assert.equal(entries['node:test'], 'https://host/shims/test.js');
  });
});
