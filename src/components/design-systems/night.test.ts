import assert from 'node:assert/strict';
import { test } from 'node:test';
import { act, available, start, outcome, teams, type Action } from './night.ts';
test('a clean panel, then identical screenshots and four silent failures', () => {
  const initial = start('change');
  const screenshots = act(initial, 'screens');
  assert.equal(initial.found.length, 0);
  assert.ok(outcome(initial).every((b) => b.lamp === 'off'));
  assert.equal(outcome(screenshots).filter((b) => b.lamp === 'pass').length, 20);
  for (const n of [initial, screenshots]) {
    const result = act(n, 'break');
    const bays = outcome(result);
    assert.equal(bays.filter((b) => b.failed).length, 16);
    assert.equal(bays.filter((b) => b.lamp === 'shipped').length, 4);
    assert.ok(bays.every((b) => b.lamp !== 'pass'));
    assert.ok(bays.every((b) => !b.unsaved));
    assert.match(result.found.at(-1)!, /4 products saved the lock as off/);
    assert.deepEqual(
      teams.filter((_, i) => bays[i].open).map((t) => t.name),
      ['Portal', 'Dealer', 'App', 'Arc'],
    );
    assert.equal(teams.filter((t) => t.eligible).length, 19);
    assert.equal(result.found.length, n.found.length + 2);
    assert.equal(act(result, 'screens'), result);
  }
});
test('publish is additive, pilot + 5 + 14 move all 20', () => {
  const initial = start('add');
  assert.equal(act(initial, 'remove'), initial);
  let n = act(initial, 'publish');
  assert.ok(outcome(n).every((b) => !b.failed && !b.open && !b.moved));
  n = act(n, 'rewrite');
  assert.equal(outcome(n).filter((b) => b.wired).length, 16);
  for (let i = 0; i < 4; i++) n = act(n, 'pair');
  assert.equal(act(n, 'pair'), n);
  for (const [a, count] of [
    ['pilot', 1],
    ['five', 6],
    ['rest', 20],
  ] as const) {
    assert.equal(act(n, 'observe'), n);
    n = act(n, a);
    assert.equal(outcome(n).filter((b) => b.moved).length, count);
  }
  assert.ok(n.found.includes('✓ Portal · pointer, keyboard, one save, reopened On'));
  assert.equal(act(n, 'remove'), n);
  assert.equal(act(n, 'verify'), n);
  n = act(n, 'observe');
  assert.match(n.found.at(-1)!, /20 products reported 0 old calls for 14 days/);
  assert.equal(act(n, 'remove'), n);
  n = act(n, 'verify');
  assert.match(n.found.at(-1)!, /0 onChange references · All 20 products build against 4\.0\.0/);
  assert.equal(act(n, 'verify'), n);
  const done = act(n, 'remove');
  assert.ok(done.found.every((s) => s.startsWith('✓')));
  assert.match(done.found.at(-1)!, /4.0.0 removed onChange after 14 days at 0 calls/);
  assert.equal(act(done, 'pilot'), done);
});
test('a pilot on the old handler must be repeated after pairing, then observed', () => {
  let n = act(act(start('add'), 'publish'), 'pilot');
  assert.equal(n.pilotPassed, false);
  assert.equal(act(n, 'pilot'), n);
  for (const a of ['five', 'rest', 'rewrite', 'pair', 'pair', 'pair', 'pair'] as const) n = act(n, a);
  assert.equal(n.found.filter((s) => s.includes('without a pilot')).length, 1);
  assert.ok(outcome(n).every((b) => b.moved));
  assert.equal(act(n, 'remove'), n);
  assert.equal(act(n, 'observe'), n);
  n = act(n, 'pilot');
  assert.ok(n.pilotPassed);
  assert.equal(outcome(n).filter((b) => b.sent).length, 20);
  assert.equal(act(n, 'pilot'), n);
  assert.equal(act(n, 'remove'), n);
  n = act(n, 'observe');
  assert.equal(act(n, 'observe'), n);
  assert.ok(!available(n, 'remove'));
  n = act(n, 'verify');
  assert.ok(available(n, 'remove'));
  assert.equal(act(n, 'remove').actions.at(-1), 'remove');
});
test('early removal finds every unmoved caller for all edits and subsets of batches', () => {
  const batches: Action[] = ['pilot', 'five', 'rest'];
  for (let paired = 0; paired <= 4; paired++)
    for (const rewrite of [true, false])
      for (let mask = 0; mask < 8; mask++) {
        let n = act(start('add'), 'publish');
        // Exercise delivering compatibility first and editing later, in reverse order.
        for (let j = 2; j >= 0; j--) if (mask & (1 << j)) n = act(n, batches[j]);
        assert.equal(n.found.filter((s) => s.includes('without a pilot')).length, Number(mask >= 2));
        for (let j = 0; j < paired; j++) n = act(n, 'pair');
        if (rewrite) n = act(n, 'rewrite');
        assert.equal(act(n, 'verify'), n);
        const result = act(n, 'remove');
        const bays = outcome(result);
        const direct = rewrite ? (mask & 2 ? 2 : 0) + (mask & 4 ? 14 : 0) : 0;
        const safe = (paired > 0 && mask & 1 ? 1 : 0) + (mask & 2 ? Math.max(0, paired - 1) : 0);
        assert.equal(bays.filter((b) => b.unsaved).length, 4 - safe);
        assert.ok(
          bays.every(
            (b) => !b.open && b.unsaved === (b.lamp === 'shipped') && b.moved === (b.lamp === 'pass'),
          ),
        );
        assert.equal(bays.filter((b) => b.failed).length, 16 - direct);
        assert.equal(result.actions.includes('remove'), safe + direct < 20);
        assert.equal(
          result.found.some((s) => s.includes('0 calls') || s.includes('saved the lock as off')),
          false,
        );
        assert.equal(
          result.found.some((s) => s.includes('lock stays On')),
          safe < 4,
        );
      }
});
