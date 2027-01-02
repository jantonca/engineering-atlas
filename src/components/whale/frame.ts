import { whale } from './whale.ts'
import { parade } from './picture.ts'
import { clock, beat } from './play.ts'
import { frontShoe } from './crew.ts'
import { smooth, clamp, type Point } from './geometry.ts'
import { budget, caller as orders, crew, small, slow, quick, photo } from './numbers.ts'
import { boy, caller, drum, soles, street, type View } from './town.ts'

export function pose(index: number, every: number, t: number) {
  const state = clock({ time: every === 1 ? 1 : 12, paused: false })
  if (every !== 1) state.exits = []
  state.t = t
  state.swim = photo(index, every)
  state.jump = every === 1 ? 0 : Math.sin(Math.PI * smooth(((t / beat) % every) * 1.2))
  state.stitchAt = Infinity
  return state
}
// The balcony does not move. Project the same fluke into a fixed viewfinder.
export function viewfinder(i: number, every: number) {
  const body = whale(pose(i, every, i * beat), false)
  return (x: number, y: number): Point => {
    const [u, v] = body.tail(x, y)
    return [-54 + 108 * clamp(0.5 + (u - 1712) / 350), 6 + 63 * clamp(0.5 + (v - 134) / 203)]
  }
}
function exposure({ b }: View, i: number, every: number) {
  b.sprite('photo', 0, 0)
  b.mesh('fluke', 28, 14, viewfinder(i, every))
}
export function line(v: View, every = [1, slow, slow, quick][v.step]) {
  const { b, w, t, step, phone } = v
  const tick = Math.floor(t / beat),
    age = (t / beat) % 1
  const left = phone ? 118 : 170,
    right = w - (phone ? 7 : 126)
  const dx = (right - left) / (phone ? 3 : 6)
  const y = (x: number) =>
    (phone ? 18 : 14) +
    (phone ? 12 : step >= 2 ? 6 : 18) * Math.sin((Math.PI * (x - left)) / (right - left))
  const row = phone ? dx * 0.81 : 0
  const slab = step >= 2 ? crossing(v) : 0
  const edge = Math.round(slab)
  const click = flash(v)
  for (let j = -5; j < 10; j++) {
    const x = left + j * dx
    for (const z of phone ? [0, row] : [0])
      if (!phone || !z || j >= 0)
        b.line('rope', [x, y(x) + z], [x + dx, y(x + dx) + z], phone ? 1.5 : 2.6)
  }
  // Keep six physical pegs. Replace the oldest print at each click.
  for (let j = 0; j < 6; j++) {
    const i = tick - (((tick % 6) - j + 6) % 6)
    const x = left + ((phone ? j % 3 : j) + 0.5) * dx
    const fresh = Math.max(i === tick ? 1 - smooth(age / 0.67) : 0, j === edge ? click : 0)
    const k = dx / (step >= 2 && !phone ? 173 : 129)
    b.group(x, y(x) + (j >= 3 ? row : 0), k * (1 - 0.34 * fresh), () => {
      exposure(v, i, every)
      b.sprite('peg', 0, 2, 1, 0.1 * Math.sin(j))
      if (fresh) b.sprite('spark', 38, 16, fresh * 0.86)
    })
  }
}
function crossing({ step, p }: View) {
  return smooth(p / 0.64) * (step === 3 ? quick : slow)
}

function flash(v: View) {
  if (v.step < 2) return 0
  const slab = crossing(v)
  return (1 - smooth(Math.abs(slab - Math.round(slab)) * 7)) * (1 - smooth((v.p - 0.64) / 0.07))
}

function race(v: View) {
  const { b, w, phone, h, t, step } = v
  const test = step === 3
  const duration = test ? quick : slow
  const a = crossing(v)
  const depth = (h - (phone ? 205 : 151)) * 0.48
  const far = h - 2.21 * depth
  const start = phone ? 284 : 844,
    dx = phone ? 82 : 214
  // Both lanes have the same scale. The cross-street joints recede
  // towards the balcony, so ground contacts use the same projection.
  const incline = phone ? 0.12 : 0.31
  const x = (length: number, y: number) => start - length * dx + incline * (y - far - depth * 0.68)
  const spot = (length: number, y: number): Point => [x(length, y), y]
  for (let row = -3; row < 4; row++) {
    const top = far + row * depth
    const length = Math.min(a, (row ? orders : test ? small : crew) / budget)
    for (let j = -7; j < 10; j++) {
      b.shade(j >= 1 && j <= 3 && row >= 0 && row < 2 ? 1 : 0.79)
      b.mesh('limestone', 1, 1, (u, v) => spot(j - u / 240, top + ((depth + 1) * v) / 150))
    }
    b.shade()
    if (row < 0 || row > 1) continue
    for (let j = 0; j <= 3; j++) {
      b.shade(0.79 + 0.38 * smooth((a - j + 0.18) / 0.18))
      b.mesh('strip', 1, 1, (u, v) => spot(j - u / 240, top + (depth * v) / 150))
      b.shade()
    }
    for (let j = 0; j < 3; j++)
      b.sprite('mark' + j, ...spot(j + 0.22, top + depth * 0.882), phone ? 0.68 : 0.87, -0.08)
    for (let i = 0; i * 36 + 20 < length * dx; i++) {
      const y = top + depth * 0.68 + (i % 2 ? 1 : -1) * (phone ? 7 : 12)
      b.sprite('foot', ...spot((i * 36 + 19) / dx, y), phone ? 0.64 : 0.886, i % 2 ? 0.14 : -0.16)
    }
  }
  b.sprite('arcade', -6, -4, phone ? 0.44 : 1.38, 0, phone ? 1.16 : 1.49)
  b.sprite('arcade', w + 6, h + 18, phone ? -0.26 : -1.28, 0, phone ? -0.32 : -1.01)
  const end = Math.min(a, (test ? small : crew) / budget)
  const k = phone ? Math.min(0.165, (h - 322) / 1600) : Math.min(0.29, (h - 175) / 1470)
  const distance = (end * dx) / k
  const y = far + depth * 0.68
  b.group(x(end, y) - k * frontShoe(distance), y - 922 * k, k, () =>
    parade(
      b,
      pose(Math.floor(t / beat), duration, t),
      false,
      distance,
      test ? smooth((a - small / budget) / 0.51) : 0,
    ),
  )
  const d = Math.min(a, orders / budget)
  const c = phone ? 0.48 : Math.min(0.84, depth / 246)
  const front = Math.max(...soles((d * dx) / c).map(([x]) => x)) + 35
  b.group(
    x(d, y + depth) + front * c,
    0,
    -1,
    () => caller(v, 0, y + depth, c, d * dx, smooth((a - 1.49) / 0.37), smooth((a - 1.31) / 0.22)),
    1,
  )
  if (test)
    b.sprite('sample', w - (phone ? 75 : 166), h - (phone ? 91 : 121), phone ? 0.221 : 0.432, 0.11)
  drum(v, phone ? 33 : 105, h - 14, phone ? 0.36 : 0.62)
}
export function frame(view: View) {
  // Scroll through one wave even with the clock stopped. All exposures,
  // the boy, the drum and the whale still use the very same instant.
  const v = view.step < 2 ? { ...view, t: view.t + view.p * beat * 6 } : view
  const { b, phone, p, h, w, t, step } = v
  if (step < 2) {
    street(v)
    const k = phone ? 0.215 : Math.min((h - 116) / 936, 0.54)
    const ground = h - (phone ? 66 : 9)
    b.group((w - 1960 * k) * 0.5 + (phone ? 0 : 34), ground - k * 951, k, () => {
      parade(b, pose(Math.floor(t / beat), step ? slow : 1, t), false)
    })
    drum(v, phone ? 60 : 171, h - 5, phone ? 0.43 : 0.8)
  } else race(v)
  const shake = step === 1 ? smooth(p / 0.36) : 0
  const x = phone ? 32 : 46,
    y = phone ? 97 : 119,
    size = phone ? 0.87 : 1.1
  boy(v, x, y, size, shake)
  const light = flash(v)
  if (light > 0) b.sprite('spark', x + 43 * size, y - 41 * size, light * 2 * size)
  const age = (t / beat) % 1
  const paper = 0.4 * Math.sin(Math.PI * smooth(age / 0.73))
  if (paper > 0.01 && shake < 0.2)
    b.group(x + 66 * size, y - 4 * size, size * paper, () =>
      exposure(v, Math.floor(t / beat), [1, slow, slow, quick][step]),
    )
  line(v)
}
