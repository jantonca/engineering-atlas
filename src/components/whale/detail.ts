import type { Brush } from './batch.ts'
import { boy, person, type View } from './town.ts'
import { whale, type Body } from './whale.ts'
import { clock, replay } from './play.ts'
import { designer } from './cast.ts'
import { bend, corner } from './panels.ts'
import { mix, smooth } from './geometry.ts'
const { sin, cos, PI } = Math

// The texture contains the original folds. The new cut changes the
// outline and the real shared edges, not the cloth printed on it.
function panels(b: Brush, body: Body, simple = false, lift = 0, light = 0) {
  for (const part of ['tail', 'body', 'fin'] as const) {
    const { points, positions, faces, glow } = bend(body, part, simple, lift, light)
    b.panels(
      part === 'tail' ? 'fluke' : part === 'fin' ? 'near' : 'body',
      points,
      positions,
      faces,
      glow,
    )
    if (!simple && !lift) continue
    const edges = new Set<number>()
    for (const face of faces)
      for (let j = 0; j < 3; j++) {
        const a = face[j],
          c = face[(j + 1) % 3]
        const key = 256 * Math.min(a, c) + Math.max(a, c)
        if (edges.has(key)) continue
        edges.add(key)
        const pulled = !simple && part === 'body' && face.includes(corner)
        b.opacity(pulled ? 1 : simple ? 0.66 : 0.42)
        b.line('gold', positions[a], positions[c], pulled ? 3.1 : simple ? 2.9 : 1.5)
      }
    b.opacity()
  }
}
function sunset({ b, w, h, t }: View) {
  const [x, y] = b.size(),
    k = Math.max(w / 1790, h / 922, ((x / y) * h) / 1790, ((y / x) * w) / 995)
  b.sprite('bay', w * 0.5, h * 0.53, k, 0, k, 900, 510)
  for (let j = 0; j < 55; j++) {
    const level = Math.max(0, sin(t * 2 + j * 173)) ** 7
    b.sprite(
      'sparkle',
      w * 0.5 + k * (266 + sin(74 * j) * (53 + j * 4)),
      h * (0.56 + j / 160),
      level * 0.55,
      0,
      0.58,
    )
  }
  for (let j = 0; j < 4; j++)
    b.sprite(
      'gull',
      w * (0.13 + 0.06 * j) + 12 * cos(t * 0.7 + j),
      h * 0.18 + 29 * sin(j * 2.1),
      0.58,
      0.05,
      0.44 + 0.23 * sin(3 * t + j),
    )
}
function quay(v: View, y: number) {
  const { b, w } = v
  for (let i = -10; i < 14; i++) {
    b.sprite('slab', (i * w) / 5, y, w / 1250, 0, 2)
    b.sprite('slab', ((i - 0.5) * w) / 5, y + 168, w / 1250, 0, 2)
  }
}
function tailor(b: Brush, x: number, y: number, k: number, a: number, head: number) {
  const { sprite } = b
  b.group(x, y, k, () => {
    sprite('shadow', 63, 0, 3.2, 0.04, 1)
    sprite('tailor', 0, 0, 1, 0, 1, 707, 617)
    sprite('head', -41, -247, 1, head, 1, 666, 370)
    sprite('arms', -26, -220, 1, a, 1, 681, 397)
  })
}
function lift(v: View) {
  const { b, w, h, t, phone, p } = v
  const ground = h - 34,
    k = phone ? 0.995 : 1.32
  const raise = smooth(p / 0.35)
  const hit = smooth((p - 0.33) / 0.12)
  const amount = raise * (54 + 5 * sin(t * 3)) - hit * 12
  const body = whale({ ...clock(replay()), swim: 1.9, quiet: 1 }, false)
  const [x, y] = body.point(576.47, 441.62)
  const u = w * 0.46,
    d = ground - (phone ? 210 : 289),
    zoom = phone ? 1.17 : 1.29
  b.group(u - x * zoom, d - y * zoom, zoom, () => panels(b, body, false, amount, 2 + p * 3))
  quay(v, ground - 19)
  const tip = d - amount * zoom
  const s = phone ? 0.93 : 1.32
  const left = u - 93 * s
  person(
    b,
    1,
    left,
    ground,
    s,
    [
      [-59, -113],
      [93, (tip - ground) / s],
    ],
    { tilt: 0.12, nod: -0.28 - 0.14 * hit },
  )
  const tx = u + 122 * k
  const angle = Math.asin(
    Math.max(-0.92, Math.min(0.92, (ground - 220 * k - tip) / 105 / k + 0.54 * (1 - hit))),
  )
  tailor(b, tx, ground, k, angle, -0.09)
  b.sprite('thimble', u, tip - 10 * k - (1 - hit) * 48 * k, k * 1.18, angle)
  if (hit > 0.1) b.sprite('hit', u - 11, tip - 10, k * (1.1 + 0.15 * cos(t * 5)))
}
function raft(b: Brush, x: number, y: number, k: number, t: number, simple: boolean, row: boolean) {
  b.group(x, y, k, () => {
    b.sprite('raft', 0, 0)
    const state = { ...clock(replay()), swim: t, t: 13 + 0.15 * sin(5 * t) }
    const body = whale(state, false)
    b.group(-308, -279, 0.301, () => {
      panels(b, body, simple)
      if (!simple) designer(b, state, body, false)
    })
    if (row)
      for (let i = 0; i < 2; i++) {
        const angle = 0.36 + 0.64 * sin(3 * t)
        const cx = i ? 119 : -117
        person(
          b,
          i,
          cx,
          -7,
          0.41,
          [
            [21, -142],
            [66, -133],
          ],
          { tilt: 0.15 * sin(3 * t) },
        )
        b.sprite('oar', cx + 15, -62, 0.56, angle + PI)
      }
  })
}
function telescope(v: View) {
  const { b, h, w, p, phone, t, step } = v
  const swap = step === 2,
    pass = smooth(p / 0.56),
    shrug = smooth((p - 0.46) / 0.21)
  const cover = swap ? 1 - 0.71 * shrug : Math.sin(PI * smooth(p / 0.89))
  const y = h * 0.71,
    far = w * (phone ? 0.73 : 0.71)
  const turn = swap ? shrug : cover
  const radius = phone ? 125 : Math.min(210, h * 0.427),
    cx = phone ? 137 : 430,
    cy = phone ? 149 : h * 0.46
  quay(v, h - 55)
  // A close view through the same brass telescope, above the actual raft.
  b.sprite('glass', cx, cy, radius / 200)
  const s = radius / 204
  if (swap) {
    // Keep both boats below the horizon inside the brass frame.
    raft(
      b,
      cx + (42 + 34 * pass) * s,
      cy + s * (49 - 39 * pass),
      s * (0.412 - 0.19 * pass),
      t,
      false,
      false,
    )
    raft(
      b,
      cx - (74 - 66 * pass) * s,
      cy + s * (105 + 19 * pass),
      s * (0.223 + 0.188 * pass),
      t,
      true,
      true,
    )
  } else raft(b, cx, cy + 72 * s, 0.55 * s, t, false, false)
  b.sprite('rim', cx, cy, radius / 200)
  raft(b, far, y + 2 * sin(2 * t), phone ? 0.094 : 0.132, t, swap && pass > 0.5, false)
  const pers = phone ? 0.71 : 1.24,
    px = phone ? w - 31 : w - 195
  person(
    b,
    3,
    px,
    h - 15,
    pers,
    [
      [66, -170 - 31 * turn],
      [-68, -148 - 30 * turn],
    ],
    { look: -1, face: -1, tilt: -0.11, nod: turn * 0.24 },
  )
  const thumb = phone ? 0.64 : 0.8
  b.sprite('thumb', far + mix(phone ? -44 : -118, 0, cover), y - 23, thumb, -0.08 + 0.12 * turn)
  boy(v, phone ? 31 : 51, h - (phone ? 126 : 173), phone ? 0.84 : 1.19, 0, true)
}
function close(v: View) {
  const { b, w, h, phone, p, t } = v
  const ground = h - 18,
    k = phone ? 0.84 : 1.01
  quay(v, ground - 30)
  const turn = smooth((p - 0.2) / 0.35),
    shock = smooth((p - 0.46) / 0.17)
  const scale = phone ? 0.56 : Math.min(0.644, h / 772)
  const right = w - (phone ? 21 : 233)
  const state = { ...clock(replay()), swim: 3.1 + turn * 1.13 + 0.17 * sin(t) }
  const body = whale(state, false)
  b.group(right - 1810 * scale, phone ? 24 : 13, scale, () =>
    panels(b, body, true, 0, p * 10 + t * 0.47),
  )
  b.sprite('raft', w * 0.23, phone ? 383 : h - 34, phone ? 0.95 : 1.87)
  const x = w - (phone ? 88 : 135)
  tailor(b, x, ground, k, -0.49, -0.25 + 0.62 * shock)
  const needleX = x - k * (69 + 53 * shock),
    needleY = ground - k * (272 - 243 * shock)
  b.sprite('needle', needleX, needleY, k * 1.35, 1.16 + shock * 3.96)
  b.sprite('spark', needleX, needleY, (0.39 + 0.21 * cos(t * 7)) * k)
  if (shock > 0.5) b.sprite('hit', x - 111 * k, ground - 22 * k, 0.64 * k)
}
export function detail(v: View) {
  sunset(v)
  if (v.step === 0) lift(v)
  else if (v.step === 3) close(v)
  else telescope(v)
}
