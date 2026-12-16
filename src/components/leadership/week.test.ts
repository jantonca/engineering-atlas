import assert from 'node:assert/strict';
import { test } from 'node:test';
import { done, play, startWeek, type Action } from './week.ts';

const kiosk = 2;

test('switching before comparison leaves a way to investigate the three promises', () => {
  const week = startWeek();
  play(week, 'switch', kiosk);
  play(week, 'update', kiosk);
  assert.match(play(week, 'remove', kiosk), /Replay/);
  assert.equal(done(week, 'compare', kiosk), false);
  assert.equal(done(week, 'replay', kiosk), false);
  assert.match(play(week, 'replay', kiosk), /57 dates/);
  assert.match(play(week, 'remove', kiosk), /14 days/);
});

function* orders(rest: Action[]): Generator<Action[]> {
  if (!rest.length) yield [];
  for (const action of rest) {
    for (const tail of orders(rest.filter((item) => item !== action))) yield [action, ...tail];
  }
}

test('every kiosk action order can finish without resetting or losing the outage history', () => {
  for (const order of orders(['compare', 'replay', 'switch', 'update', 'remove'])) {
    const week = startWeek();
    const reader = week.readers[kiosk];
    const sequence = order.join(' → ');
    let outage = false;
    for (const action of order) {
      play(week, action, kiosk);
      if (action === 'remove') {
        assert.equal(reader.removed, reader.switched && week.fixed, sequence);
        outage = reader.removed && !week.updated;
      }
      if ((reader.compared || reader.switched) && !week.fixed) {
        assert.equal(done(week, 'replay', kiosk), false, sequence);
      }
    }
    // Retry an early replay or a refused removal after its prerequisites are met.
    if (!week.fixed) play(week, 'replay', kiosk);
    if (!reader.removed) play(week, 'remove', kiosk);
    assert.ok(reader.removed && week.updated && week.fixed, sequence);
    assert.equal(week.found.some((f) => f.text === '2 kiosks stopped selling'), outage, sequence);
    assert.equal(week.found.some((f) => f.text === 'Both kiosks resumed selling'), outage, sequence);
  }
});
