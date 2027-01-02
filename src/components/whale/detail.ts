import type { Brush } from './batch.ts'
import { boy, person, type View } from './town.ts'
import { whale, type Body } from './whale.ts'
import { clock, replay } from './play.ts'
import { designer } from './cast.ts'
import { bend, corner } from './panels.ts'
import { mix, smooth } from './geometry.ts'
const { sin, cos, PI } = Math

// Each cut supplies the actual triangles, including its outside edge.
// A pulled fan has one fixed rim and one shared, moving point.
export function panels(
  b: Brush,
  body: Body,
  simple = false,
  lift = 0,
  light = 0,
  telescope = false,
) {
  for (const part of ['tail', 'body', 'fin'] as const) {
    const { points, positions, faces, glow } = bend(body, part, simple, lift, light)
    const cloth = simple
      ? 'cloth' + part
      : part === 'tail'
        ? 'fluke'
        : part === 'fin'
          ? 'near'
          : 'body'
    const pulling = lift > 0 && !simple && part === 'body'
    const fan = pulling ? faces.filter((face) => face.includes(corner)) : []
    const rest = pulling ? faces.filter((face) => !face.includes(corner)) : faces
    if (telescope && simple) {
      // Separate the planes at telescope scale. A continuous gradient
      // would erase the corners when the sailcloth is a pixel thick.
      for (const [i, face] of faces.entries()) {
        const tone = 1 + 0.38 * cos(i * 4)
        b.panels(
          cloth,
          face.map((j) => points[j]),
          face.map((j) => positions[j]),
          [[0, 1, 2]],
          face.map((j) => glow[j] * tone),
        )
      }
    } else b.panels(cloth, points, positions, rest, glow)
    if (!simple && !pulling) continue
    const strength = Math.min(1, lift / 46)
    for (const face of fan) {
      const [a, c] = face
        .filter((i) => i !== corner)
        .sort((i, j) => positions[i][0] - positions[j][0])
      const [x, y] = positions[corner]
      const bottom = (positions[a][1] + positions[c][1]) / 2 > y + lift
      const tone = bottom ? -0.69 : 0.82
      const base = face.map((i) => points[i])
      const onCloth = face.map((i) => positions[i])
      b.panels(
        cloth,
        base,
        onCloth,
        [[0, 1, 2]],
        face.map((i) => glow[i] + strength * tone * (i === corner ? 1.5 : 0.53)),
      )
      if (bottom) {
        // Cast an angular shadow on the underside of the lifted cloth.
        b.opacity(strength * 0.85)
        b.panels(
          'white',
          [
            [4, 4],
            [4, 4],
            [4, 4],
          ],
          [[x, y], [x - 28 * strength, y + lift * 1.24], positions[c]],
          [[0, 1, 2]],
          [0, 0, 0.03],
        )
        b.opacity()
      }
    }
    const edges = new Set<number>()
    for (const face of simple ? faces : fan)
      for (let j = 0; j < 3; j++) {
        const a = face[j],
          c = face[(j + 1) % 3],
          key = 256 * Math.min(a, c) + Math.max(a, c)
        if (edges.has(key)) continue
        edges.add(key)
        const pulled = !simple && (a === corner || c === corner)
        b.opacity(simple ? 0.85 : strength * (pulled ? 1 : 0.49))
        b.line(
          'gold',
          positions[a],
          positions[c],
          simple ? (telescope ? 7.4 : 2.7) : pulled ? 3.2 : 1.6,
        )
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
    b.sprite('slab', (i * w) / 5, y, w / 1196, 0, 1.13)
    b.sprite('slab', ((i - 0.5) * w) / 5, y + 168, w / 1196, 0, 1.13)
  }
}
function tailor(
  b: Brush,
  x: number,
  y: number,
  k: number,
  a: number,
  head: number,
  reach = 1,
  open = false,
) {
  const { sprite } = b
  b.group(x, y, k, () => {
    sprite('shadow', 63, 0, 3.2, 0.04, 1)
    sprite('tailor', 0, 0, 1, 0, 1, 707, 617)
    sprite(open ? 'surprise' : 'head', -41, -247, 1, head, 1, 666, 370)
    sprite('arms', -26, -220, reach, a, 1, 681, 397)
  })
}
function lift(v: View) {
  const { b, w, h, t, phone, p } = v
  const ground = h - 34,
    k = phone ? 0.96 : 1.22
  const tug = smooth((p - 0.04) / 0.42)
  const hit = smooth((p - 0.534) / 0.054)
  const release = smooth((p - 0.625) / 0.19)
  const amount = (tug - release) * (55 + 3 * sin(t * 3))
  const body = whale({ ...clock(replay()), swim: 1.9, quiet: 1 }, false)
  const [x, y] = body.point(576.47, 441.62)
  const u = w * 0.46,
    d = ground - 216 * k,
    zoom = phone ? 1.59 : 1.92
  b.group(u - x * zoom, d - y * zoom, zoom, () => panels(b, body, false, amount, 2))
  quay(v, ground - 19)
  const tip = d - amount * zoom
  const reach = (tip - ground) / k
  person(
    b,
    1,
    u - 117 * k,
    ground,
    k,
    [
      [-31, -119 - 13 * release],
      [117 - 57 * release, reach + 61 * release],
    ],
    { tilt: 0.12 + 0.15 * tug - 0.36 * release, nod: -0.26 - 0.24 * hit, effort: release },
  )
  // The cap follows the fingertip through its arc, including the recoil.
  const angle = -0.31 + 1.09 * smooth((p - 0.42) / 0.13) + 0.12 * hit - 1.15 * release
  const ax = u + k * 91
  tailor(b, ax + 26 * k, ground, k, angle, -0.09, 1.39)
  const fx = ax - 130 * k * cos(angle),
    fy = ground - 220 * k - 130 * k * sin(angle)
  b.sprite('thimble', fx, fy, 1.11 * k, angle - 1.4)
  if (hit > release) b.sprite('hit', u - 5, tip - 10, k * (hit - release) * 1.53)
}
function raft(
  b: Brush,
  x: number,
  y: number,
  k: number,
  t: number,
  simple: boolean,
  row: boolean,
  protest = false,
) {
  b.group(x, y, k, () => {
    b.sprite('raft', 0, 0)
    for (const u of [-165, -68, 56, 139]) b.line('rope', [u, -8], [u, -153], 5)
    const state = { ...clock(replay()), swim: t, t: 13 + 0.15 * sin(5 * t) }
    const body = whale(state, false)
    b.group(-308, -279, 0.301, () => {
      panels(b, body, simple, 0, 0, row)
      if (!simple && !protest) designer(b, state, body, false)
    })
    if (protest) {
      tailor(b, 16, 0, 0.628, 0.64 + 0.33 * sin(9 * t), 0.21, 1.25, true)
      b.sprite('hit', -46, -177, 0.73)
    }
    if (row)
      for (let i = 0; i < 2; i++) {
        const angle = 0.13 + 0.68 * sin(5 * t)
        const cx = i ? 119 : -117
        person(
          b,
          i,
          cx,
          -7,
          0.5,
          [
            [20 + 32 * sin(5 * t), -142],
            [68 + 32 * sin(5 * t), -133],
          ],
          { tilt: 0.31 * sin(5 * t), effort: 1, phase: t },
        )
        b.sprite('oar', cx + 27 + 16 * sin(5 * t), -74, 0.724, angle + PI)
      }
  })
}
function telescope(v: View) {
  const { b, h, w, p, phone, t, step } = v
  const swap = step === 2,
    pass = smooth((p - 0.04) / 0.63)
  const raise = smooth((p - 0.04) / 0.23)
  const lower = smooth((p - 0.69) / 0.19)
  const cover = swap ? 1 - pass : raise - lower
  const y = h * (phone ? 0.698 : 0.65),
    far = w * (phone ? 0.51 : 0.675)
  const radius = phone ? Math.min(h * 0.289, 166) : Math.min(263, h * 0.449)
  const cx = phone ? radius + 14 : 413,
    cy = phone ? radius + 13 : h * 0.46
  quay(v, h - 55)
  b.sprite('glass', cx, cy, radius / 200)
  const s = radius / 204
  if (swap) {
    raft(
      b,
      cx + (6 + 48 * pass) * s,
      cy + s * (22 - 82 * pass),
      s * (0.464 - 0.155 * pass),
      t,
      false,
      false,
      true,
    )
    raft(
      b,
      cx + (-63 + 61 * pass) * s,
      cy + s * (130 - 21 * pass),
      s * (0.25 + 0.298 * pass),
      t,
      true,
      true,
    )
  } else raft(b, cx, cy + 71 * s, 0.547 * s, t, false, false)
  b.sprite('rim', cx, cy, radius / 200)
  raft(b, far, y + 2 * sin(2 * t), phone ? 0.079 : 0.108, t, swap && pass > 0.5, false)
  const k = phone ? 0.81 : 1.23,
    px = phone ? w - 34 : w - 121,
    py = h - 15
  const look = swap ? 1 - pass : raise
  const arm = -154 - 36 * look + 29 * pass * Number(swap)
  const nod = look * 0.13 + (swap ? 0.13 * sin(pass * PI * 3) : 0)
  person(
    b,
    3,
    px,
    py,
    k,
    [
      [28, -99],
      [-108, arm],
    ],
    {
      look: -1,
      face: -1,
      tilt: -0.11,
      nod,
    },
  )
  if (look > 0.1) b.sprite('squint', px - 15.68 * k, py - 188 * k, k, nod - 0.11)
  b.sprite('measure', px - 108 * k, py + arm * k, k, -0.13)
  const thumb = phone ? 1.32 : 1.82
  b.sprite(
    'thumb',
    far + mix(phone ? -85 : -167, 6, cover),
    mix(h + 52, y - (phone ? 45 : 61), cover),
    thumb,
    -0.14 * (1 - cover),
    thumb * 0.83,
  )
  boy(v, phone ? 29 : 47, h - (phone ? 101 : 154), phone ? 0.75 : 1.1, 0, true)
}
function close(v: View) {
  const { b, w, h, phone, p, t } = v
  const ground = h - 18,
    k = phone ? 0.94 : Math.min(1.46, h / 399)
  quay(v, ground - 30)
  const turn = smooth((p - 0.09) / 0.39),
    shock = smooth((p - 0.42) / 0.16)
  const scale = phone ? 0.597 : Math.min(1.24, h / 448)
  const state = { ...clock(replay()), swim: 2.68 + turn * 1.46 + 0.13 * sin(t) }
  const body = whale(state, false)
  const [x0, y0] = body.tail(1322, 256)
  const top = phone ? 200 : scale * 281
  b.group((phone ? 196 : 628) - x0 * scale, top - y0 * scale, scale, () =>
    panels(b, body, true, 0, p * 9 + t * 0.31),
  )
  b.sprite('raft', w * 0.13, phone ? 399 : h - 29, phone ? 0.94 : 1.91)
  const x = w - (phone ? 67 : 121)
  const head = -0.25 + 0.62 * shock
  tailor(b, x, ground, k, -0.49, head, 1, true)
  const fall = smooth((p - 0.45) / 0.41)
  const nx = x - k * (41 + 30 * cos(head) + 31 + 70 * Math.sqrt(fall)),
    ny = ground - k * (246 + 30 * sin(head) - 4 - 203 * fall)
  const pitch = 1.44 + fall * 4.42
  const eyeX = nx + 31 * k * sin(pitch),
    eyeY = ny - 31 * k * cos(pitch)
  for (let i = 0; i < 20; i++) {
    const thread = (f: number): [number, number] => [
      eyeX + k * (34 * f + 12 * sin(f * 7) * sin(f * 4 + t * 3)),
      eyeY + k * (33 - 109 * fall) * f,
    ]
    b.line('gold', thread(i / 20), thread((i + 1) / 20), 1.6)
  }
  b.sprite('needle', nx, ny, k, pitch, 1.42 * k, 0, 22)
  b.sprite('spark', nx, ny, (0.53 + 0.19 * cos(t * 7)) * k)
  if (fall > 0.96) b.sprite('hit', nx, ny, 0.56 * k)
}
export function detail(v: View) {
  sunset(v)
  if (v.step === 0) lift(v)
  else if (v.step === 3) close(v)
  else telescope(v)
}
