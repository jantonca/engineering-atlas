import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answers, taps, wet } from './counts.ts';
import { finish, scene } from './paint.ts';
import plan from './plates/plan.json' with { type: 'json' };

test('one outcome per tap', () => {
  assert.deepEqual([taps, answers, wet], [240, 216, 24]);
  assert.equal(answers + wet, taps);
  assert.equal(plan.crowd.length, answers);
  assert.equal(plan.group.length, wet);
});

test('What the server saw hides only the wet people and their reflections', () => {
  const paint = scene(plan, false);
  function picture(server: boolean) {
    const layers: string[] = [];
    paint((key, x, y) => layers.push(`${key} at ${x},${y}`), finish, server);
    return layers;
  }
  const square = picture(false);
  const server = picture(true);
  const count = (layers: string[], prefix: string) => layers.filter(layer => layer.startsWith(prefix)).length;
  assert.equal(count(square, 'soaked'), wet);
  assert.equal(count(server, 'soaked'), 0);
  assert.equal(count(server, 'tourEcho'), 0);
  assert.equal(count(server, 'jacket'), 0);
  assert.equal(count(server, 'shadow'), answers);
  assert.equal(count(server, 'open'), answers);
  assert.deepEqual(server, square.filter(layer => !/^(soaked|testerEcho|tourEcho|jacket)/.test(layer)
    && (!layer.startsWith('shadow') || server.includes(layer))));
});
