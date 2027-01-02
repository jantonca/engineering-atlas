import { test } from 'node:test'
import assert from 'node:assert/strict'
import { detailChange, initial, keys, extras, hint, result, verdict } from './choices.ts'
import { directions, fish, calls, unpack, harbourTime } from './acts.ts'
import { memory, texture } from './numbers.ts'
import { veils } from './picture.ts'
import { whale } from './whale.ts'
import { clock, replay } from './play.ts'
import { shelves } from './shelves.ts'
import daylight from './plates/noon.json' with { type: 'json' }
import harbour from './plates/harbour.json' with { type: 'json' }
import paints from './plates/paints.json' with { type: 'json' }
import sunset from './plates/sunset.json' with { type: 'json' }
import shoal from './plates/fish.json' with { type: 'json' }

test('all 32 parades, including undoing either of two alternatives', () => {
  const routes = []
  for (let mask = 0; mask < 32; mask++) {
    const c = { ...initial }
    keys.forEach((k, i) => (c[k] = Boolean(mask & (1 << i))))
    const plan = result(c)
    const { crew, caller, beats, late } = plan
    const g = [40.51, 32.53, 17.18, 9.2, 27.17, 19.19, 13.84, 5.86][mask % 8]
    assert.ok(Math.abs(crew - g) < 0.01)
    assert.equal(+caller.toFixed(2), mask & 8 ? 4.44 : 24.4)
    const win = (n: number) => !!(n & 8) && !!(n & 2) && !!(n & 5)
    assert.equal(beats, win(mask) ? 1 : g > 100 / 3 ? 3 : 2)
    assert.equal(late, win(mask) ? 'Neither' : caller > g ? 'Caller' : 'Crew')
    const slower = caller > g ? 'caller' : 'crew'
    assert.equal(hint(plan, 3), win(mask) ? '' : ` Which change would help the ${slower}?`)
    assert.equal(hint(plan, 2), '')
    assert.equal(hint(plan, 4), '')
    assert.deepEqual(
      extras(c),
      keys.filter((key, i) => c[key] && win(mask ^ (1 << i))),
    )
    if (win(mask) && !extras(c).length) routes.push(mask)
    if (win(mask)) assert.match(verdict(c), /got the whale here/)
  }
  assert.deepEqual(routes, [11, 14])
})
test('the game draws every charged veil under the opaque fin', () => {
  const body = whale(clock(replay()), false)
  for (const veil of [true, false]) {
    const { layers } = result({ ...initial, veil })
    const fabric: string[] = []
    let alpha = 1
    veils({
      opacity(value = 1) { alpha = value },
      line(_, start, end) { assert.ok([...start, ...end].every(Number.isFinite)) },
      mesh(name) {
        if (name === 'veil') assert.ok(alpha > 0 && alpha < 1)
        else assert.equal(alpha, 1)
        fabric.push(name)
      },
    }, body, layers)
    assert.deepEqual(fabric, [...Array(veil ? 1 : 4).fill('veil'), 'near'])
  }
})

test('the turn, cloth, panel folds and passing lights finish near the end', () => {
  assert.equal(directions(2, 0.56).turn, 1)
  assert.equal(directions(2, 0.56).hat, 0)
  assert.equal(directions(2, 0.85).hat, 1)
  for (const f of [
    (p: number) => unpack(p).spill,
    (p: number) => unpack(p).stitch,
    (p: number) => unpack(p).replace,
    (p: number) => harbourTime(1, p, 0).flow,
  ]) {
    assert.ok(f(0.4) < f(0.65) && f(0.65) < f(0.8))
    assert.equal(f(0.92), 1)
  }
})
test('a change stays visible for a second, then settles', () => {
  assert.equal(detailChange(0).pulled, 0)
  assert.ok(detailChange(1.3).pulled < 1)
  assert.equal(detailChange(1.3).zoom, 1)
  assert.deepEqual(detailChange(Infinity), { zoom: 0, pulled: 1 })
  assert.equal(detailChange(2).zoom, 0)
})
test('orders reach the photo only after the last fish', () => {
  assert.equal(calls.together, calls.separate - fish + 1)
  for (let n = 0; n < 500; n++) {
    const r = directions(0, (n / 500) * 0.78)
    assert.ok(r.issued < fish && !r.finished)
  }
  assert.equal(directions(0, 0.78).issued, 500)
  assert.equal(directions(1, 0.7).issued, 1)
  assert.equal(directions(2, 0.5).hat, 0)
  assert.equal(directions(3, 0.3).answer, 0)
})
test('the upload includes mipmaps and the coarse shape is ready first', () => {
  assert.equal(texture.base, 64)
  assert.equal(texture.mipmaps.toFixed(1), '21.3')
  assert.deepEqual(
    [texture.rgba, texture.astc].map((x) => x.toFixed(1)),
    ['85.3', '21.3'],
  )
  assert.deepEqual([unpack(0.5).pop, unpack(0.5).replace], [1, 0])
})
test('museum totals include the mipmaps before rounding the twelve images', () => {
  const totals = [memory(4096), memory(4096, 4), memory(2048, 4)]
  assert.deepEqual(totals.map((mib) => Math.round(mib * 12)), [1024, 256, 64])
})
test('the list stutters on paper and a photo covers a loss', () => {
  assert.equal(harbourTime(0, 0, 1.4).instant, 1)
  assert.equal(harbourTime(1, 0, 1.4).instant, 1.4)
  assert.equal(harbourTime(3, 0.5, 7).instant, harbourTime(3, 0.5, 2).instant)
  for (let i = 0; i < 82; i++) {
    const a = harbourTime(3, i / 100, 1)
    if (a.keepsake > 0) assert.deepEqual([a.walk, a.drop], [1, 1])
  }
  assert.ok(harbourTime(3, 0.5, 7).keepsake > 0)
  assert.equal(harbourTime(3, 0.92, 1).keepsake, 1)
  for (const p of [0, 0.8, 1]) assert.equal(harbourTime(3, p, 7).keepsake, p === 0.8 ? 1 : 0)
})

test('a later arrival never overwrites art that was already on the shared canvas', () => {
  const seen = new Set<string>()
  const ends = [shelves.paints, shelves.sunset, shelves.harbour, shelves.height]
  let top = 0
  for (const [index, atlas] of [daylight, paints, sunset, harbour].entries()) {
    for (const [name, rect] of Object.entries(atlas)) {
      assert.ok(!seen.has(name), name + ' was already in use')
      seen.add(name)
      assert.ok(top + rect.v + rect.H + 7 <= ends[index], name + ' needs room on the sheet')
    }
    top = ends[index]
  }
  assert.equal(shoal.length, fish)
  assert.ok(shoal.every((row) => row.length === 11 && row.every(Number.isFinite)))
})
