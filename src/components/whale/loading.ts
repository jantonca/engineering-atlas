import { unpack } from './acts.ts'
import { square } from './waterfront.ts'
import { person, type View } from './town.ts'
import { mix, smooth, type Point } from './geometry.ts'
import { panels } from './detail.ts'
import { whale } from './whale.ts'
import { clock, replay } from './play.ts'
import { unfold } from './unroll.ts'
const { sin, cos, PI } = Math

function crate({ b }: View, x: number, y: number, k: number, open = 0) {
  b.sprite('box', x, y, k)
  b.sprite('lid', x - 80 * k, y, k, open * -0.78, k, -80, 0)
}
function land(v: View, road: number) {
  const { b, w, h, t, p, phone } = v
  const { land, leap, approach, toss } = unpack(p)
  const boat = mix(w * 0.19, w * 0.504, land),
    deck = road - 36 + sin(t * 3) * 4
  b.sprite('boat', boat, deck + 25, phone ? 0.61 : 1.04, 0.04 * sin(3 * t))
  const k = phone ? 0.73 : Math.min((road - 52) / 271, 1.1)
  const x = mix(boat, w * 0.46, leap) - w * 0.064 * approach
  const floor = mix(deck - 10, h * 0.77, leap) + h * 0.14 * approach
  const jump = sin(PI * leap) * 43
  const up = sin(PI * toss),
    lift = smooth((p - 0.47) / 0.18)
  const reach = 67 + 32 * lift
  const hand = -114 - 46 * lift - 18 * up
  const flight = hand - 27 - up * (phone ? 197 : 154)
  b.group(x, floor - jump * k, k, () => {
    person(
      b,
      4,
      0,
      0,
      1,
      [
        [mix(33, -61, lift), -125 - 18 * lift],
        [reach, hand],
      ],
      { ground: jump, nod: -0.51 * up, tilt: 0.18 - 0.33 * up, hip: [0, -100 + 15 * sin(PI * leap)] },
      leap * 200 + approach * 175,
    )
    b.group(reach + up * 14, flight, 1, () => {
      b.sprite('box', 0, 0, 0.424, 2 * PI * toss)
      b.sprite('lid', 0, 0, 0.424, 2 * PI * toss)
    })
    b.sprite('hand', reach, hand, 1)
    if (toss > 0.95) b.sprite('spark', reach - 21, hand - 39, 0.71)
  })
  for (let j = 2; j >= 0; j--) {
    const k = phone ? 0.553 + j * 0.008 : 0.844 + 0.067 * j
    const X = w * (phone ? 0.675 + j * 0.099 : 0.565 + 0.116 * j)
    const Y = h * (phone ? 0.948 - j * 0.118 : 0.937 - j * 0.064)
    const offer = smooth((p - 0.34 - j * 0.064) / 0.29)
    person(
      b,
      [1, 2, 3][j],
      X,
      Y,
      k,
      [
        [-44 - 54 * offer, -114 - 48 * offer - 12 * up],
        [40, -99],
      ],
      { tilt: -0.14 * offer, face: -1, look: -1, nod: 0.41 * up, phase: t },
    )
  }
}

// Use the same paving from the moment the boat arrives. The long and short edges of
// the parcel stack are each half of the wet outline.
function stones({ w, h, phone }: View) {
  const width = w * (phone ? 0.9 : 0.79)
  return { left: (w - width) / 2, width, top: h * 0.53, height: h * 0.421 }
}
function paving(v: View) {
  const { b } = v
  const { left, width, top, height } = stones(v)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      b.shade(0.79 + 0.047 * sin(i * 27 + j * 8))
      b.sprite(
        'limestone',
        left + (i * width) / 4,
        top + (j * height) / 2,
        width / 958,
        0,
        height / 299,
      )
    }
  b.shade()
  for (let j = 0; j < 3; j++) {
    const x = left + (width * j) / 2,
      y = top + (height * j) / 2
    b.line('gold', [left, y], [left + width, y], 4)
    b.line('gold', [x, top], [x, top + height], 4)
  }
}
function cloth(v: View) {
  const { b, w, h, phone, p, t } = v
  const { spill, open } = unpack(p)
  const { left, width, height, top } = stones(v)
  const size = phone ? 0.53 : 0.814
  const x = w * 0.485,
    y = top + height - 69 * size
  const span = Math.max(w, (h * b.size()[0]) / b.size()[1])
  // A single continuous surface fans out from the lip of the chest.
  // The leading edge runs up both walls, the near edge rolls over the paving.
  function silk(f: number, d: number): Point {
    const u = f * 2 - 1,
      side = Math.abs(u)
    const bend = sin(d * PI)
    const radius = (0.053 + 0.995 * spill) * (1 - 0.13 * cos(PI * d))
    const X = x + u * (span * 0.719 * radius) + 14 * bend * sin(17 * f + t)
    const wall = smooth((Math.abs(X - x) / w - 0.29) / 0.17) * smooth((spill - 0.51) / 0.49)
    const ridge =
      sin(11 * f + 6 * d + 2.8 * spill) * 0.043 +
      sin(34 * f - 11 * d + t * 0.48) * 0.021 +
      cos(63 * f + d * 13) * 0.013
    const Y = mix(
      y - 12 * size,
      h * (0.313 + 0.714 * d + ridge * (0.66 + bend) - wall * 0.19 * (1 - d) - side * 0.017),
      spill,
    )
    return [X, Y - (1 - spill) * sin(d * PI) * size * 99 * open]
  }
  const heads = [0.19, 0.75, 0.5, 0.852]
  // Draw strips of the same surface either side of each swimmer.
  for (let r = 0; r < 5; r++) {
    const j = r - 1
    if (j >= 0) {
      const k = phone ? 0.47 : 0.71
      const u = left + width * heads[j]
      const z = 0.235 + j * 0.13
      const lift = smooth((spill - 0.15 - 0.11 * Math.abs(j - 1)) / 0.52)
      const at = silk(0.5 + (u - x) / (span * 1.36), z)
      const floor = mix(top + height * (0.095 + 0.175 * j), at[1] + k * 124, lift)
      const X = mix(u, at[0], lift)
      const arm = sin(6 * t + 3 * j)
      person(
        b,
        [2, 1, 3, 4][j],
        X,
        floor,
        k,
        [
          [-61, -143 - 109 * lift],
          [62, -139 - lift * (102 + 24 * arm)],
        ],
        { tilt: 0.16 * arm, nod: -0.23 * arm, look: j % 2 ? -1 : 1, phase: t, effort: lift },
      )
    }
    if (spill > 0.003) {
      const lo = r === 0 ? 0 : 0.235 + 0.13 * (r - 1),
        hi = r === 4 ? 1 : 0.235 + 0.13 * r
      const positions: Point[] = [],
        uv: Point[] = [],
        light: number[] = [],
        faces: number[][] = []
      for (let n = 0; n <= 52; n++)
        for (let m = 0; m <= 5; m++) {
          const f = n / 52,
            d = mix(lo, hi, m / 5)
          const i = positions.length
          positions.push(silk(f, d))
          uv.push([f * 500, d * 152])
          light.push(0.99 + 0.153 * cos(31 * f - 10 * d + t * 0.48) + 0.22 * sin(f * 62 + 13 * d))
          if (n && m) faces.push([i - 7, i - 6, i], [i - 7, i, i - 1])
        }
      b.panels('silk', uv, positions, faces, light)
    }
  }
  if (spill > 0.31) {
    const [u, d] = silk(0.651, 0.723 + 0.036 * sin(t))
    b.sprite('cap', u, d, phone ? 0.57 : 0.91, sin(t) * 0.19 + spill * 0.38)
  }
  const jump = smooth((spill - 0.71) / 0.26)
  b.sprite(
    'cat',
    w - (phone ? 50 : 118) + jump * (phone ? 19 : 40),
    h * (phone ? 0.16 : 0.226) - 12 * sin(jump * PI),
    phone ? 0.56 : 0.86,
    0.24 * jump,
  )
  crate(v, x, y, size, open)
  if (spill > 0.002) {
    // Turn the centre of the front hem back into the open box.
    b.mesh(
      'silk',
      16,
      8,
      (a, c) => {
        const d = c / 152,
          f = a / 500
        const [u, z] = silk(0.5 + (f - 0.5) * 0.144, 0.625)
        return [
          mix(u, x + (f - 0.5) * size * 122, d),
          mix(Math.min(z, y - 91 * size), y - 8 * size, d) - size * 24 * sin(PI * d),
        ]
      },
      0.85,
    )
  }
  person(
    b,
    0,
    x - 137 * size,
    h - 10,
    size,
    [
      [74, -132 - 27 * open],
      [90, -106 - 16 * sin(6 * t)],
    ],
    { tilt: 0.26 * spill, effort: spill, phase: t },
  )
}

function cargo(v: View) {
  const { b, w, h, p, t, phone } = v
  const { carry, lower, stack, stitch } = unpack(p)
  const { left, width, height, top } = stones(v)
  const s = phone ? 0.171 : Math.min(0.329, h * 0.00062),
    cx = w * 0.5
  const foot = h * 0.466
  const body = whale({ ...clock(replay()), swim: 1.42 + 0.18 * sin(t) }, false)
  for (let i = -1; i <= 1; i++)
    b.line('rope', [cx + i * 517 * s, foot - 251 * s], [cx + 517 * i * s, top], 4)
  b.group(cx - 971 * s, foot - 771 * s, s, () => panels(b, body))
  const walk = smooth((p - 0.505) / 0.352)
  const u = mix(left + width * 0.934, left + width * 0.111, walk)
  const k = phone ? 0.393 : 0.546
  person(
    b,
    4,
    u,
    top + height * 0.244,
    k,
    [
      [-46, -113 + sin(11 * walk) * 31],
      [33, -113],
    ],
    { look: -1, face: -1, nod: 0.21 },
    walk === 1 ? 0 : walk * width * 0.774,
  )
  const bx = mix(w * 0.457, left + width * 0.752, carry)
  const feet = top + height * 0.895
  const scale = phone ? 0.412 : 0.685
  const by = feet - scale * (153 - 81 * lower)
  for (const dir of [-1, 1]) {
    person(
      b,
      dir < 0 ? 1 : 2,
      bx + 125 * scale * dir,
      feet,
      scale,
      [
        [-dir * 56, -134 + 77 * lower],
        [-dir * 63, -149 + 76 * lower],
      ],
      {
        tilt: -dir * (0.21 + 0.17 * lower),
        phase: t,
        effort: 1,
        look: -dir,
        face: -dir,
        hip: [0, -101 + 42 * lower],
      },
      carry === 1 ? 0 : carry * width * 0.33,
    )
  }
  crate(v, bx, by, scale, stack * 0.57)
  for (let i = 0; i < 4; i++) {
    const out = smooth((stack - 0.144 * i) / 0.55)
    if (!out) continue
    const x = left + width * (0.125 + 0.25 * (i % 2)),
      y = top + height * (i < 2 ? 0.75 : 1)
    b.sprite(
      'parcel',
      mix(bx, x, out),
      mix(by, y, out) - 42 * sin(out * PI),
      (out * width) / 862,
      0,
      (out * height) / 348,
    )
  }
  // Two people lift the spare packet by its corners and unfold it at the whale.
  const lift = smooth(stitch * 1.49),
    spread = smooth((stitch - 0.29) / 0.66)
  const y = mix(top + height * 0.508, foot - 113 * s, lift)
  const middle = mix(left + 0.19 * width, cx - 101 * s, lift)
  const half = (63 + 137 * spread) * s
  const size = phone ? 0.414 : 0.621
  for (let j = 0; j < 2; j++) {
    const side = j ? 1 : -1,
      handX = middle + half * side
    const X = handX + side * size * 66
    const Y = mix(top + height * 0.65, foot + 85 * size, lift)
    const hand: Point = [(handX - X) / size, (y - Y) / size]
    person(
      b,
      j ? 3 : 0,
      X,
      Y,
      size,
      [hand, [hand[0] * 0.73, hand[1] - 15]],
      { look: -side, face: -side, tilt: -side * 0.18, hip: [0, -53 - 49 * lift] },
      lift === 1 ? 0 : lift * width * 0.32,
    )
  }
  if (stack > 0 && stitch < 0.29) {
    const arrive = smooth(stack / 0.418)
    b.sprite(
      'parcel',
      mix(bx, middle, arrive),
      mix(by, y, arrive) - 34 * sin(PI * arrive),
      0.62 * size,
      0,
      0.32 * size,
    )
  }
  if (stack > 0.418) {
    b.sprite('silk', middle, y, (2 * half) / 500, 0, ((44 + 176 * spread) * s) / 152, 250, 126)
    for (const d of [-1, 1]) {
      b.sprite('hand', middle + d * half, y, size)
      if (spread > 0.73) b.sprite('spark', middle + d * half, y - 5, 0.4 + 0.12 * sin(t * 6))
    }
  }
}

function tent(v: View) {
  const { b, w, h, p, t, phone } = v
  const a = unpack(p)
  const floor = h - 16
  const height = h - (phone ? 192 : 126)
  const k = phone ? 0.191 : Math.min(0.45, (h - 145) / 847)
  const x = w * 0.49
  const fly = sin(a.throwBag * PI)
  const X = mix(w * 0.092 + (phone ? 31 : 44), x, a.throwBag)
  const spring = a.pop,
    settle = smooth((p - 0.393) / 0.091)
  const wide = smooth((p - 0.265) / 0.101) * (1 + 0.045 * (1 - settle))
  const tall = 0.036 * wide + spring * 1.113 - 0.149 * settle
  const clap = sin(t * 12 + p * 28)
  const cheer = smooth((p - 0.325) / 0.21)
  // The bag lands at the crew’s feet. Its shadow stays on the stones
  // while the cloth springs up above their hands.
  const base = mix(floor, height, spring)
  const y = mix(h - (phone ? 59 : 77), floor, a.throwBag) - fly * (phone ? 155 : 191)
  b.sprite('shadow', X, floor, (phone ? 0.58 : 0.8) + wide * (phone ? 1.77 : 3.6), 0, 0.66)
  b.sprite(
    'bag',
    X + wide * (phone ? 36 : 85),
    y,
    phone ? 0.51 : 0.716,
    fly * 2.98,
    (phone ? 0.42 : 0.56) * (1 - 0.74 * wide),
  )
  if (wide > 0.001) {
    const body = whale({ ...clock(replay()), swim: 0.68 + p * 2 + 0.187 * sin(t) }, false)
    b.group(
      x - 971 * k * wide,
      base - 767 * k * tall,
      k * wide,
      () => unfold(b, body, a.replace),
      k * tall,
    )
  }
  const fall = sin(PI * smooth((p - 0.315) / 0.427))
  for (let i = 0; i < 5; i++) {
    const start = i ? 0 : a.throwBag
    const scale = phone ? 0.414 : 0.625
    const jump = (i % 2 ? 15 : 7) * sin(PI * cheer)
    const x = w * (0.092 + i * 0.193)
    const z = 10 + 26 * (1 + clap * cos(i + 1)),
      high = -116 - 149 * cheer
    const lean = i === 4 ? fall : 0
    const side = i < 3 ? 1 : -1
    const raised = side * (73 + 7 * sin(t * 8 + i)) * cheer
    const hands: Point[] = [
      [mix(-46, raised - z, cheer), high],
      [mix(55, raised + z, cheer), high - 69 * start * (1 - cheer)],
    ]
    person(b, [0, 3, 4, 1, 2][i], x, floor - jump, scale, hands, {
      ground: floor,
      nod: i < 3 ? -0.27 : 0.27,
      look: i < 3 ? 1 : -1,
      face: i < 3 ? 1 : -1,
      tilt: 0.54 * lean,
      hip: [18 * lean, -97 + 59 * lean],
      phase: t,
    })
  }
}
export function loading(v: View) {
  const road = v.h * 0.48
  square(v, road)
  if (v.step < 3) paving(v)
  if (!v.step) land(v, road)
  else if (v.step === 1) cloth(v)
  else if (v.step === 2) cargo(v)
  else tent(v)
}
