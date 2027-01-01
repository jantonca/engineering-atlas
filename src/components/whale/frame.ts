import { whale } from './whale.ts'
import { parade } from './picture.ts'
import { clock, beat } from './play.ts'
import { smooth } from './geometry.ts'
import { budget, caller as orders, crew, small, slow, quick, photo } from './numbers.ts'
import { boy, caller, drum, street, type View } from './town.ts'

function pose(index: number, every: number, t: number) {
  const state = clock({ time: every === 1 ? 1 : 12, paused: false })
  if (every !== 1) state.exits = []
  state.t = t
  state.swim = photo(index, every)
  state.jump = every === 1 ? 0 : Math.sin(Math.PI * smooth(((t / beat) % every) * 1.2))
  state.stitchAt = Infinity
  return state
}
function exposure({ b, t }: View, i: number, every: number, fresh: number) {
  b.sprite('photo', 0, 0, 1, 0.034 * Math.sin(2 * t + i) + fresh * 0.06)
  const body = whale(pose(i, every, t), false)
  b.group(-60, 10, 0.061, () => {
    b.mesh('fluke', 6, 3, body.tail)
    b.mesh('body', 16, 6, (_, v, n) => body.column(n * 4, v))
    b.mesh('tulle', 6, 3, (u, v) => body.fin(u, v, 2))
    b.mesh('lace', 6, 3, (u, v) => body.fin(u, v, 1))
    b.mesh('near', 6, 3, (u, v) => body.fin(u, v))
  })
}
function line(v: View) {
  const { b, w, t, step, phone } = v
  const every = [1, slow, slow, quick][step]
  const tick = Math.floor(t / beat),
    age = (t / beat) % 1
  const left = phone ? (step < 2 ? 126 : 22) : 183,
    right = w - (phone ? 7 : 126)
  const dx = (right - left) / (phone ? 3 : 6)
  const y = (x: number) =>
    (phone ? 22 : 18) + (phone ? 12 : 18) * Math.sin((Math.PI * (x - left)) / (right - left))
  const row = phone ? dx * 0.81 : 0
  for (let j = -5; j < 10; j++) {
    const x = left + j * dx
    for (const z of phone ? [0, row] : [0])
      if (!phone || step >= 2 || !z || j >= 0)
        b.line('rope', [x, y(x) + z], [x + dx, y(x + dx) + z], phone ? 1.5 : 2.6)
  }
  // Keep six physical pegs. Replace the oldest print at each click.
  for (let j = 0; j < 6; j++) {
    const i = tick - (((tick % 6) - j + 6) % 6)
    const x = left + ((phone ? j % 3 : j) + 0.5) * dx
    const fresh = i === tick ? 1 - smooth(age / 0.67) : 0
    const k = dx / 129
    b.group(x, y(x) + (j >= 3 ? row : 0), k * (1 - 0.34 * fresh), () => {
      exposure(v, i, every, fresh)
      b.sprite('peg', 0, 2, 1, 0.1 * Math.sin(j))
      if (fresh) b.sprite('spark', 38, 16, fresh * 0.86)
    })
  }
}
function race(v: View) {
  const { b, phone, h, p, t, step } = v
  const test = step === 3
  const x = phone ? 304 : 897,
    dx = (x - (phone ? 53 : 119)) / 3
  const base = h - (phone ? 126 : 107),
    height = phone ? 54 : 39
  const a = smooth(p / 0.55) * (test ? quick : slow)
  for (let row = 0; row < 2; row++) {
    const y = base + row * height
    const length = Math.min(a, (row ? orders : test ? small : crew) / budget)
    for (let j = -8; j < 11; j++) {
      b.shade(j >= 0 || j < -3 ? 0.68 : 1)
      b.sprite('slab', x + j * dx, y, dx / 250, 0, height / 85)
    }
    b.shade()
    b.line('gold', [x, y], [x, y + height], 4)
    for (let i = 0; i < length * 7 - 1; i++)
      b.sprite(
        'foot',
        x - (dx * (i + 0.5)) / 7,
        y + height * (i % 2 ? 0.39 : 0.64),
        phone ? 0.6 : 0.71,
        -1.53,
      )
  }
  const end = Math.min(a, (test ? small : crew) / budget)
  const k = phone ? 0.181 : 0.292
  const center = x - end * dx
  const turn = smooth((a - 1.48) / 0.42)
  // The carrier in front marks the distance. The whale trails behind.
  const start = center - 527 * k
  b.group(start, base + height * 0.62 - 943 * k, k, () =>
    parade(b, pose(Math.floor(t / beat), test ? quick : slow, t), false, (end * dx) / k),
  )
  const d = dx * Math.min(a, orders / budget)
  b.group(
    x - d,
    0,
    -1,
    () =>
      caller(v, 0, base + 1.9 * height, phone ? 0.735 : 0.94, d, turn, smooth((a - 1.35) / 0.22)),
    1,
  )
  if (test) {
    const m = phone ? 0.261 : 0.56
    b.sprite('sample', phone ? 26 : 189, h - (phone ? 95 : 166), m, 0.13)
  }
  drum(v, phone ? 34 : 96, base + height * 0.41, phone ? 0.33 : 0.63)
}
export function frame(v: View) {
  const { b, phone, p, h, w, t, step } = v
  street(v)
  if (step < 2) {
    const k = phone ? 0.215 : Math.min((h - 116) / 936, 0.54)
    const ground = h - (phone ? 66 : 9)
    b.group((w - 1960 * k) * 0.5 + (phone ? 0 : 34), ground - k * 951, k, () => {
      parade(b, pose(Math.floor(t / beat), step ? slow : 1, t), false)
    })
    drum(v, phone ? 60 : 171, h - 5, phone ? 0.43 : 0.8)
    const shake = step ? smooth(p / 0.36) : 0
    const x = phone ? 32 : 46,
      y = phone ? 97 : 119,
      size = phone ? 0.87 : 1.1
    boy(v, x, y, size, shake)
    const age = (t / beat) % 1
    const paper = 0.4 * Math.sin(Math.PI * smooth(age / 0.73))
    if (paper > 0.01 && shake < 0.2)
      b.group(x + 66 * size, y - 4 * size, size * paper, () =>
        exposure(v, Math.floor(t / beat), step ? slow : 1, 0),
      )
  } else race(v)
  line(v)
}
