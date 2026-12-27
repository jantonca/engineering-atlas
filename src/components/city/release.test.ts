import { test } from 'node:test';
import assert from 'node:assert/strict';
import { streets } from './lamps.ts';
import { plan } from './art/roads.js';
import { Evening, evenings, duration, fading, outage, type Condition } from './release.ts';

test('the first evening fails, then every set of four covers every condition without repeats', () => {
  const order = evenings();
  let last;
  for (let i = 0; i < 100; i++) {
    const group = [];
    for (let j = 0; j < 4; j++) {
      const { value } = order.next();
      if (!i && !j) assert.equal(value, 'rule');
      assert.notEqual(value, last);
      group.push(value);
      last = value;
    }
    assert.deepEqual(group.sort(), ['clock', 'good', 'oldest', 'rule']);
  }
});

test('both drawings give every street a path and its own lamp plate', () => {
  for (const phone of [true, false]) {
    const { routes, sheetWidth, sheetHeight } = plan(phone);
    assert.deepEqual(routes.map(r => r.id).sort(), [...streets].sort());
    for (const { tile, shape } of routes) {
      assert.ok(shape.startsWith('M') && shape.includes('C'));
      assert.ok(tile.x + tile.w <= sheetWidth && tile.y + tile.h <= sheetHeight);
    }
  }
});

test('a release needs a street and can grow at 18:00', () => {
  const game = new Evening('rule');
  game.toggle('bridge');
  game.toggle('bridge');
  game.release();
  assert.equal(game.step, 'choose');
  game.toggle('cut');
  game.release();
  game.toggle('pass');
  assert.equal(game.chosen.size, 1);
  game.dusk(true);
  assert.equal(game.chosen.size, 24);
  assert.ok(streets.every(s => game.light(s) === 'off'));
  game.night();
  assert.equal(game.dark.length, 24);
});

const conditions: Condition[] = ['good', 'rule', 'oldest', 'clock'];
for (const condition of conditions) {
  for (const n of [1, 2, 12, 23, 24]) {
    for (const oldest of n === 24 ? [true] : [true, false]) {
      const selected = streets.slice(oldest ? 0 : 1, (oldest ? 0 : 1) + n);
      test(`${condition}, ${n} streets, oldest ${oldest ? 'included' : 'excluded'}`, () => {
        for (const method of ['flag', 'version'] as const) {
          const game = new Evening(condition);
          selected.forEach(s => game.toggle(s));
          game.release();
          game.dusk(false);
          game.night();
          const dark = condition === 'clock' ? [...streets] : condition === 'rule' ? selected :
            condition === 'oldest' && oldest ? ['pass'] : [];
          assert.deepEqual(game.dark, dark);
          for (const s of streets) {
            assert.equal(game.light(s), dark.includes(s) ? 'off' : selected.includes(s) ? 'fade' : 'switch');
          }
          if (!dark.length) {
            assert.equal(game.step, 'lit');
            game.finishFade();
            assert.equal(game.step, 'end');
            assert.equal(game.result().reason.includes('fault is still there'), condition === 'oldest');
            continue;
          }
          for (let i = 0; i < 5; i++) game.minute();
          game.repair(method);
          let waited = 5;
          if (method === 'flag') {
            game.minute();
            waited++;
            if (condition === 'clock') {
              assert.equal(game.step, 'dark');
              assert.equal(game.flagOff, true);
              assert.equal(game.dark.length, 24);
              game.repair('flag');
              assert.equal(game.step, 'dark');
              game.minute();
              waited++;
              game.repair('version');
            }
          }
          if (game.step === 'version') {
            for (let i = 1; i <= dark.length * 2; i++) {
              game.minute();
              assert.deepEqual(game.dark, dark.slice(Math.floor(i / 2)));
              waited++;
            }
          }
          assert.equal(game.minutes, waited);
          assert.equal(game.step, 'end');
          assert.ok(streets.every(s => game.light(s) !== 'off'));
          assert.ok(game.result().title.includes(duration(waited)));
          assert.equal(game.ticking, false);
        }
      });
    }
  }
}

test('the reader can still repair the city after the counter stops', () => {
  const game = new Evening('rule');
  game.toggle('pass');
  game.release();
  game.dusk(false);
  game.night();
  for (let i = 0; i < 70; i++) game.minute();
  assert.equal(game.minutes, 60);
  assert.equal(game.ticking, false);
  game.repair('version');
  game.minute();
  game.minute();
  assert.equal(game.minutes, 62);
  assert.equal(game.step, 'end');
});

test('only version playback speeds up, without shortening the outage', () => {
  const game = new Evening('clock');
  game.toggle('pass');
  game.release();
  game.dusk(false);
  game.night();
  assert.equal(game.tickMs, 1000);
  game.repair('flag');
  assert.equal(game.tickMs, 1000);
  game.minute();
  game.repair('version');
  let ms = 0;
  for (let i = 0; i < 48; i++) {
    ms += game.tickMs;
    game.minute();
    if (i === 1) assert.equal(ms, 2000);
  }
  assert.ok(ms >= 14500 && ms <= 15500);
  assert.equal(game.minutes, 49);
  assert.equal(game.step, 'end');
});

test('one street, one minute', () => {
  assert.equal(duration(1), '1 minute');
  assert.equal(fading(1), '1 street fades in.');
  assert.equal(outage(1), '1 street is dark.');
  const game = new Evening('rule');
  game.toggle('bridge');
  game.release();
  game.dusk(false);
  game.night();
  game.repair('flag');
  game.minute();
  assert.equal(game.result().title, '1 street was dark for 1 minute.');
});
