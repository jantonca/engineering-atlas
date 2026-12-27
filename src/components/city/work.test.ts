import { test } from 'node:test';
import assert from 'node:assert/strict';
import { affected, arrows, buildTime, day, elapsed, normalWait, order, schedule, shortBuild, shortWait, time, waitReading, type Part } from './work.ts';

test('every input is built before its users', () => {
  for (const [a, b] of arrows) assert.ok(order.indexOf(a) < order.indexOf(b));
});

const expected: Record<Part, Part[]> = {
  fade: ['fade', 'software', 'simulator'],
  clock: ['clock', 'software', 'control', 'simulator'],
  reader: ['reader', 'software', 'simulator'],
  software: ['software', 'simulator'],
  simulator: ['simulator'],
  map: ['map', 'control', 'repair'],
  control: ['control'],
  repair: ['repair'],
};
for (const part of order) {
  test(`rebuild only the results reached from ${part}`, () => {
    const { steps, count, minutes } = affected(part);
    assert.deepEqual(new Set(steps.keys()), new Set(expected[part]));
    assert.equal(steps.get(part), 0);
    assert.equal(count, expected[part].length);
    assert.equal(minutes, expected[part].length * 5);
  });
}

test('the change passes through the lamp software on its way to the simulator', () => {
  assert.deepEqual([...affected('fade').steps.values()], [0, 1, 2]);
  assert.equal(affected('clock').steps.get('control'), 1);
});

test('one minute of waiting takes as much of the day as one minute of work', () => {
  assert.deepEqual(day.at.map(time), ['09:00', '09:20', '14:40', '15:00', '15:40', '17:00']);
  assert.equal(day.lengths[1] / day.end, 2 / 3);
});

test('work and waiting never run ahead of the clock, including on rewind', () => {
  for (const minute of [0, 9, 20, 31, 80, 240, 340, 351, 388, 428, 480, 401, 372, 335, 7]) {
    const spent = day.lengths.map((_, i) => elapsed(minute, i));
    assert.equal(spent.reduce((sum, n) => sum + n), minute);
    spent.forEach((n, i) => {
      if (minute >= day.at[i + 1]) assert.equal(n, day.lengths[i]);
      if (minute <= day.at[i]) assert.equal(n, 0);
    });
  }
  assert.deepEqual([20, 31, 80, 240, 340].map(m => waitReading(elapsed(m, 1), true).join('')),
    ['0 min', '11 min', '1 h', '3 h 40 min', '5 h 20 min']);
  assert.equal(waitReading(shortWait).join(''), '1 hour');
});

for (const [build, wait, finish, saved] of [
  [buildTime, normalWait, '17:00', 0], [shortBuild, normalWait, '16:35', 25],
  [buildTime, shortWait, '12:40', 260], [shortBuild, shortWait, '12:15', 285],
] as const) {
  test(`repair finishes at ${finish}`, () => {
    const result = schedule(build, wait);
    assert.equal(time(result.end), finish);
    assert.equal(result.saved, saved);
    assert.equal(result.end + result.saved, 480);
    assert.deepEqual(result.lengths, [20, wait, 20, build, 80]);
  });
}
