import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  budget,
  caller,
  crew,
  cpu,
  gpu,
  interval,
  coats,
  squares,
  ms,
  small,
  repaired,
  slow,
  quick,
  photo,
} from './numbers.ts'
import { viewfinder } from './frame.ts'
import { whale } from './whale.ts'
import { clock, finish } from './play.ts'

test('only completed work counts, including an exact tie at a beat', () => {
  assert.deepEqual([budget, caller, crew, small, repaired].map(ms), [
    '16.7',
    '24.4',
    '40.5',
    '12.9',
    '9.2',
  ])
  assert.deepEqual(
    [
      slow,
      quick,
      interval(caller, repaired),
      interval(cpu(61), crew),
      interval(cpu(61), gpu(60000, 1.5, 1)),
    ],
    [3, 2, 2, 3, 1],
  )
  assert.equal(interval(budget, budget), 1)
  assert.equal(interval(budget + 0.01, budget), 2)
})
test('the street is full size and each veil covers half the screen', () => {
  assert.deepEqual(
    [squares(3), squares(1.5), coats(3, 4), coats(3, 1), coats(1.5, 4)],
    [2962440, 740610, 10368540, 5924880, 2592135],
  )
})
test('three equal photos then a jump, including everything attached', () => {
  const exposure = (n: number) => {
    const w = whale({ ...clock(finish()), swim: photo(n, slow) }, false)
    return [w.point(544, 263), w.tail(1045, 106), w.fin(1020, 580, 2)]
  }
  assert.deepEqual(exposure(0), exposure(1))
  assert.deepEqual(exposure(2), exposure(0))
  assert.notDeepEqual(exposure(2), exposure(3))
  assert.equal(new Set(Array.from({ length: 6 }, (_, i) => photo(i, 1))).size, 6)
  assert.equal(photo(-1, quick), photo(5, quick))
})

test('the tail stays in shot and travels most of the way across the print', () => {
  const row = (every: number) =>
    Array.from({ length: 6 }, (_, i) => viewfinder(i, every)(1543, 126))
  for (const every of [1, slow, quick]) {
    const pictures = row(every)
    assert.equal(new Set(pictures.map((p) => p.join())).size, 6 / every)
    const heights = pictures.map(([, y]) => y)
    assert.ok(Math.max(...heights) - Math.min(...heights) > 38)
    if (every === quick) assert.ok(Math.abs(heights[2] - (heights[0] + heights[4]) / 2) < 3)
    assert.ok(pictures.every(([x, y]) => x > -54 && x < 54 && y > 6 && y < 69))
    for (const [i, point] of pictures.entries()) assert.deepEqual(point, pictures[i - (i % every)])
  }
})

import { panelCount, bend, corner } from './panels.ts'
test('only the shared vertex moves, every attached triangle follows', () => {
  assert.deepEqual([panelCount('fine'), panelCount('simple')], [229, 40])
  const w = whale(clock(finish()), false)
  const rest = bend(w, 'body', false, 0, 0)
  const raised = bend(w, 'body', false, 50, 0)
  const moved = raised.positions.flatMap((p, i) => (p[1] === rest.positions[i][1] ? [] : [i]))
  assert.deepEqual(moved, [corner])
  assert.ok(rest.faces.filter((f) => f.includes(corner)).length >= 4)
  for (const part of ['body', 'tail', 'fin'] as const)
    for (const simple of [false, true]) {
      const { positions, faces } = bend(w, part, simple, 0, 0)
      for (const f of faces) {
        assert.equal(new Set(f).size, 3)
        assert.ok(f.every((i) => positions[i].every(Number.isFinite)))
      }
    }
})
