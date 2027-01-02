// node --test src/components/whale/play.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  beat,
  button,
  change,
  clock,
  drop,
  end,
  finish,
  five,
  park,
  phone,
  replay,
  text,
} from './play.ts'
import { whale, sockets, steepSockets, type Body } from './whale.ts'
import { crew } from './crew.ts'
import { poleAt } from './geometry.ts'

function cloth(body: Body) {
  const points: number[] = []
  for (let i = 0; i <= 64; i++)
    for (let y = 150; y <= 790; y += 20) points.push(...body.column(i, y))
  for (const fn of [body.fin, body.tail, body.far])
    for (const x of [450, 815, 1030, 1230, 1380])
      for (const y of [110, 470, 590, 634])
        points.push(...fn(x, y), ...body.fin(x, y, 1), ...body.fin(x, y, 2))
  assert(points.every(Number.isFinite))
  return points
}
for (const hill of [false, true]) {
  const shot = (time: number) => {
    const state = clock({ ...replay(), time }, hill),
      body = whale(state, hill)
    return { state, body, people: crew(state, body, hill) }
  }
  const view = hill ? 'hill' : 'street'
  test(view + ' • beat keys, continuous swimming, holds and one final drop', () => {
    let last = shot(0),
      fixed: number[] = []
    for (let i = 1; i <= 60 * (end + 6); i++) {
      const t = i / 60,
        f = shot(t),
        { state, body } = f
      const due = i % (60 * beat) === 0 && (t <= five || (t - five) % (3 * beat) === 0)
      assert.equal(state.pose !== last.state.pose, due)
      assert.equal(state.showPhone, t >= phone)
      assert.equal(state.count === 5, t >= five)
      if (t < five) assert.notDeepEqual(body.point(471, 499), last.body.point(471, 499))
      else {
        const now = cloth(body)
        if (due) {
          assert.notDeepEqual(now, fixed)
          if (t === button)
            now.forEach((v, k) => assert(Math.abs(v - fixed[k] - (k % 2 ? drop : 0)) < 1e-6))
          fixed = now
        } else {
          assert.deepEqual(now, fixed)
          assert.notDeepEqual(last.people[0].feet, f.people[0].feet)
        }
      }
      last = f
    }
  })
  test(view + ' • supports, hands, parking and reverse seeks', () => {
    const saved = new Map<number, string>()
    const wall = new Map<number, string>()
    for (let i = 0; i <= end * 60; i++) {
      const t = i / 60,
        f = shot(t)
      if (i % 7 === 0) saved.set(t, JSON.stringify(f))
      assert.equal(f.people.filter((c) => c.age < 0).length, f.state.count)
      for (const c of f.people) {
        const pole = c.poles[0]
        if (c.age < 0) {
          assert.deepEqual(pole.top, f.body.point(...(hill ? steepSockets : sockets)[c.i]))
          if (c.i === 3) assert.deepEqual(c.poles[1].top, f.body.second)
          for (const p of c.poles) assert(p.top[1] < p.bottom[1], c.i + ' at ' + t)
        }
        if (c.age <= park) {
          c.hands.forEach((p, k) =>
            assert.deepEqual(poleAt(c.poles.at(k ? 0 : -1)!, c.grips[k]), p),
          )
        } else {
          if (!wall.has(c.i)) wall.set(c.i, JSON.stringify(pole))
          assert.equal(JSON.stringify(pole), wall.get(c.i))
        }
      }
    }
    assert.equal(wall.size, 35)
    for (const [time, frame] of [...saved].reverse()) assert(JSON.stringify(shot(time)) === frame)
  })
}
test('head and fluke turn as rigid pieces and the fin clears the stem', () => {
  const shape = (body: Body) => {
    const distance = ([x, y]: number[], [u, v]: number[]) => Math.hypot(x - u, y - v)
    return [
      distance(body.point(217, 382), body.point(289, 426)),
      distance(body.point(185, 445), body.point(185, 610)),
      distance(body.tail(1084, 39), body.tail(1543, 126)),
      distance(body.tail(1084, 39), body.tail(1322, 256)),
    ]
  }
  const initial = shape(whale(clock(replay()), false))
  for (let i = 0; i < 60 * (end + 5); i++) {
    const body = whale(clock({ ...replay(), time: i / 60 }), false)
    shape(body).forEach((length, k) => assert(Math.abs(length - initial[k]) < 1e-6))
    assert(body.fin(1395, 407)[1] > body.tail(1322, 256)[1] + 75)
  }
})

test('an early send starts the ordinary departures and title together on the next beat', () => {
  for (const time of [0, 1.24, 3, 4.3, 4.99]) {
    const play = { ...replay(), time }
    const sent = change(play)
    const at = (Math.floor(time / beat) + 1) * beat
    assert.equal(clock(play).label, text.home)
    assert.equal(clock({ ...sent, time: at - 0.001 }).showPhone, false)
    assert.equal(clock({ ...sent, time: at - 0.001 }).count, 40)
    for (const elapsed of [0, 1.5, 4, 5.5, 9.99, 10]) {
      const early = clock({ ...sent, time: at + elapsed })
      const normal = clock({ ...play, time: phone + elapsed })
      assert(early.showPhone)
      assert.equal(early.label, text.back)
      assert.equal(early.count, normal.count)
      assert.equal(early.sewn, normal.sewn)
      if (early.sewn) assert.equal(early.stitchAt, at + elapsed)
      assert.deepEqual(early.exits, normal.exits)
    }
  }
})

test('return, send home, reduced motion and replay', () => {
  const initial = replay(),
    back = change(finish())
  assert.equal(clock(back).count, 5)
  assert.equal(clock({ ...back, time: end + beat + 3 }).status, text.result)
  const home = change({ ...back, time: end + beat + 3 })
  assert.equal(clock({ ...home, time: end + 8 }).count, 5)
  assert.equal(clock(change(finish(), true)).count, 40)
  assert.equal(clock(change(change(finish(), true), true)).count, 5)
  assert.deepEqual(clock(replay()), clock(initial))
})

test('reversing direction waits for the drum and keeps a clean replay', () => {
  const start = { ...finish(), time: 17.21 }
  const back = change(start)
  assert.deepEqual(clock(back).exits, clock(start).exits)
  const mid = { ...back, time: 18.63 }
  const home = change(mid)
  assert.deepEqual(clock(mid).exits, clock(home).exits)
  for (const play of [back, home]) {
    let previous = clock(play)
    for (let i = Math.ceil(play.time * 60); i <= Math.ceil((play.time + 4) * 60); i++) {
      const state = clock({ ...play, time: i / 60 })
      if (state.pose !== previous.pose) assert.equal(i % 30, 0)
      previous = state
    }
  }
  assert.equal(clock(replay()).status, '')
  assert.equal(clock(replay()).count, 40)
  assert.equal(clock(replay()).sewn, false)
})
