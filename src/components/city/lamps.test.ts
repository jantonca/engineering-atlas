import { test } from 'node:test';
import assert from 'node:assert/strict';
import { first, openingLight, recovery, rollout, rolloutAt, rolloutBeats, streets, understands } from './lamps.ts';
import bounds from './plates/bounds.json' with { type: 'json' };

test('all 24 streets have light, including both failed streets in the opening', () => {
  assert.equal(streets.length, 24);
  assert.deepEqual([...streets].sort(), Object.keys(bounds).filter(k => !k.startsWith('homes-')).sort());
});

test('the opening switches all 22 unaffected streets on together when the clock reads 18:30', () => {
  assert.ok(streets.every(s => openingLight(s, 89.49, true) === 0));
  for (let minute = 89.5; minute <= 120; minute += .5) {
    assert.equal(streets.filter(s => openingLight(s, minute, true) === 1).length, 22);
    assert.ok(first.every(s => openingLight(s, minute, true) === 0));
    assert.ok(streets.every(s => openingLight(s, minute, false) === 0));
  }
});

test('only the rule can be bypassed with the flag', () => {
  assert.equal(recovery('rule', 'flag'), 'at once');
  assert.equal(recovery('clock', 'flag'), 'dark');
  for (const fault of ['rule', 'clock'] as const) assert.equal(recovery(fault, 'version'), 'street by street');
});

test('both rules wait for dusk, and each release keeps the previous streets', () => {
  let previous: string[] = [];
  for (const count of [0, 2, 8, 24] as const) {
    assert.ok(streets.every(s => rollout(s, count, false) === 'off'));
    const fading = streets.filter(s => rollout(s, count, true) === 'fade');
    assert.equal(fading.length, count);
    assert.equal(streets.filter(s => rollout(s, count, true) === 'switch').length, 24 - count);
    if (count === 2) assert.deepEqual(fading, first);
    assert.deepEqual(fading.slice(0, previous.length), previous);
    previous = fading;
  }
});

test('only the new message with the old version leaves the bridge dark', () => {
  assert.ok(understands('18:30', false));
  assert.ok(understands('18:30', true));
  assert.equal(understands('sunset', false), false);
  assert.ok(understands('sunset', true));
});

test('each rollout evening starts in daylight and the first step at 18:30 already glows', () => {
  assert.equal(rolloutBeats.length, 6);
  for (const [beat, count] of [[2, 2], [4, 8], [5, 24]]) {
    const start = rolloutAt(rolloutBeats[beat]);
    assert.equal(start.released, count);
    assert.equal(start.time, '18:00');
    assert.equal(start.fade, 0);
    assert.equal(rolloutAt(start.dusk - .001).time, '18:29');
    assert.equal(rolloutAt(start.dusk - .001).fade, 0);
    const firstGlow = rolloutAt(start.dusk);
    assert.equal(firstGlow.time, '18:30');
    assert.ok(firstGlow.fade > .25 && firstGlow.fade < .5);
    assert.ok(rolloutAt(start.dusk + .05).fade > firstGlow.fade);
    assert.equal(rolloutAt(start.dusk + .12).fade, 1);
  }
});
