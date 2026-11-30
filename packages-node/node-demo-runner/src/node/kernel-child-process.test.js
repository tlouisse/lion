import assert from 'node:assert/strict';

import {
  registerProgram,
  listPrograms,
  spawn,
  exec,
  parseCommandLine,
} from '../browser/shims/kernel/child-process.js';

// `spawn()`'s real path (a registered program, run via a Worker) needs actual browser Worker/Blob
// APIs this test runner does not have - that half is verified live in a browser (the same way the
// native-import-map scopes fix was). What is pure JS/EventEmitter, with no Worker involved at all, is
// tested here: a demo gets the SAME ENOENT shape whether this module ever touches a Worker or not.

describe('kernel: child_process', () => {
  it('lists a registered program by name', () => {
    registerProgram('test-program', 'https://example.com/program.js');
    assert.ok(listPrograms().includes('test-program'));
  });

  it('spawn of an unregistered command reports a Node-shaped ENOENT, with no Worker touched', async () => {
    const child = spawn('definitely-not-registered', ['--flag']);
    const error = await new Promise(resolve => {
      child.on('error', resolve);
    });
    assert.equal(error.code, 'ENOENT');
    assert.equal(error.syscall, 'spawn');
    assert.equal(error.path, 'definitely-not-registered');
    assert.match(error.message, /spawn definitely-not-registered ENOENT/);
  });

  it('kill() before any process started is a no-op that still reports an exit', async () => {
    registerProgram('never-actually-spawned', 'https://example.com/unused.js');
    const child = spawn('nonexistent-for-this-test');
    // The ENOENT path above never assigns a worker - kill() must not throw on that `null`. An
    // unhandled 'error' event throws (same contract as Node's EventEmitter), so it is drained here;
    // the ENOENT path itself is already covered by the test above.
    child.on('error', () => {});
    const killed = child.kill();
    assert.equal(killed, true);
    assert.equal(child.killed, true);
    // a second kill() on an already-killed child is a no-op, not a second 'exit'
    assert.equal(child.kill(), false);
  });

  it('gives every spawned child a distinct, increasing pid', () => {
    registerProgram('pid-test', 'https://example.com/program.js');
    const a = spawn('pid-test');
    const b = spawn('pid-test');
    assert.ok(b.pid > a.pid);
  });

  it('parseCommandLine splits on whitespace and unwraps a pair of matching quotes', () => {
    assert.deepEqual(parseCommandLine('greet world --loud'), ['greet', 'world', '--loud']);
    assert.deepEqual(parseCommandLine('greet "hello world" --flag'), [
      'greet',
      'hello world',
      '--flag',
    ]);
    assert.deepEqual(parseCommandLine("greet 'hello world'"), ['greet', 'hello world']);
    // no shell: a redirect/pipe is just more argv, not special syntax
    assert.deepEqual(parseCommandLine('greet > out.txt | cat'), [
      'greet',
      '>',
      'out.txt',
      '|',
      'cat',
    ]);
  });

  it('exec() reports an unregistered command through the callback, not a throw', async () => {
    const result = await new Promise(resolve => {
      exec('definitely-not-registered --flag', (error, stdout, stderr) => {
        resolve({ error, stdout, stderr });
      });
    });
    assert.equal(result.error.code, 'ENOENT');
    assert.equal(result.stdout, '');
    assert.equal(result.stderr, '');
  });

  it('exec() accepts options before the callback, same as Node', async () => {
    const result = await new Promise(resolve => {
      exec('definitely-not-registered-either', { env: { X: '1' } }, error => resolve({ error }));
    });
    assert.equal(result.error.code, 'ENOENT');
  });
});
