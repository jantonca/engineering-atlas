import { unpack } from './acts.ts'
import { square } from './waterfront.ts'
import { person, type View } from './town.ts'
import { mix, smooth, type Point } from './geometry.ts'
import { panels } from './detail.ts'
import { whale } from './whale.ts'
import { clock, replay } from './play.ts'
const { sin, PI } = Math

function crate(v: View, x: number, y: number, k: number, open = 0) {
  const { b } = v
  b.sprite('box', x, y, k)
  b.sprite('lid', x - 80 * k, y, k, open * -0.39, k, -80, 0)
}
function land(v: View, road: number) {
  const { b, w, h, t, p, phone } = v
  const { land } = unpack(p),
    leap = smooth((p - 0.36) / 0.37),
    stride = smooth((p - 0.66) / 0.23)
  const X = mix(83, w * 0.414, land)
  const y = road - 11 + 4 * sin(4 * t)
  const k = phone ? 0.69 : Math.min(0.91, (road - 62) / 277)
  b.sprite('boat', X, y, phone ? 0.55 : 1.12, 0.029 * sin(t * 3))
  const man = mix(X, w * 0.59, leap) + stride * (phone ? 31 : 111)
  const ground = mix(y - k * 53, h - 41, leap)
  b.sprite('shadow', man, ground, k * 1.8, 0, k)
  b.group(man, ground - (phone ? 98 : 51) * k * sin(leap * PI), k, () => {
    person(
      b,
      4,
      0,
      0,
      1,
      [
        [47, -113],
        [70, -123],
      ],
      { tilt: 0.09, nod: -0.19, hip: [0, -107 + 18 * sin(leap * PI)] },
      stride * 301 + leap * 94,
    )
    crate(v, 67, -134, 0.424)
    b.sprite('hand', 42, -117)
    b.sprite('spark', 53, -204, 0.37 + 0.16 * sin(t * 9))
  })
  for (const [i, id] of [0, 2, 3].entries()) {
    const x = (phone ? 36 : 102) + i * (phone ? 50 : 122)
    person(
      b,
      id,
      x,
      h - 21,
      phone ? 0.386 : 0.63,
      [
        [-25, -98],
        [59, -211 + 19 * sin(5 * t + i)],
      ],
      { wave: false, nod: -0.17 },
    )
  }
}
function cloth(v: View) {
  const { b, w, h, phone, p, t } = v
  const { spill, open } = unpack(p)
  const x = w * 0.5,
    y = h - 77,
    size = phone ? 0.59 : 0.78
  const width = w * (phone ? 0.95 : 0.856),
    height = h * 0.577
  b.sprite('shadow', x, y + 42, 2)
  for (let i = 0; i < 4; i++) {
    const z = 3 - i
    const amount = smooth(spill * 1.5 - 0.135 * z)
    const face = i === 3 ? 0 : i === 2 ? 1 : i === 1 ? 2 : 3
    const u = x + width * [-0.23, 0.24, -0.12, 0.29][i]
    const s = phone ? 0.512 : 0.694
    const edge = height * (0.98 - 0.207 * i)
    const wave = (phone ? 12 : 22) * sin((0.5 + (u - x) / width) * PI * 4.5 + 1.8 * i + t * 0.6)
    const foot = mix(h - 70 - 34 * z, y - edge - wave + 136 * s, amount)
    const hand = sin(t * 5 + i)
    person(
      b,
      face,
      u,
      foot,
      s,
      [
        [-57 - 12 * hand, -141 - 103 * amount],
        [59, -124 - 109 * amount],
      ],
      { nod: -0.17 * hand, look: i % 2 ? -1 : 1, tilt: 0.17 * hand, effort: amount, phase: t },
    )
    if (amount > 0.002) {
      b.mesh('silk', 36, 6, (a, c) => {
        const f = a / 500,
          d = c / 152
        const curve = (phone ? 12 : 22) * sin(f * PI * 4.5 + 1.8 * i + t * 0.6)
        return [
          x + width * (f - 0.5) * amount * (1 - 0.82 * (i === 3 ? d * d : 0)),
          y - amount * (edge - d * height * 0.31 + curve) * (i === 3 ? 1 - d * 0.96 : 1),
        ]
      })
      if (amount > 0.95)
        for (const dir of [-1, 1]) b.sprite('hand', u + dir * s * 35, foot - 140 * s, s)
    }
  }
  b.sprite(
    'cat',
    w - (phone ? 34 : 86) + spill * (phone ? 13 : 38),
    h * (phone ? 0.18 : 0.21),
    phone ? 0.56 : 0.82,
    spill * 0.18,
  )
  crate(v, x, y, size, open)
  const actorSize = phone ? 0.49 : 0.704
  const u = x - (phone ? 82 : 122)
  person(
    b,
    4,
    u,
    h - 12,
    actorSize,
    [
      [60, -134 - 51 * spill],
      [91, -155 - 67 * spill + sin(t * 6) * 13],
    ],
    { tilt: 0.12 + 0.26 * spill, effort: spill, phase: t },
  )
}
function cargo(v: View) {
  const { b, w, h, p, t, phone } = v
  const { carry, stitch } = unpack(p)
  const k = phone ? 0.62 : 0.827
  const x = w * 0.5
  const cx = mix(w * (phone ? 0.297 : 0.2), x, carry)
  const stand = h - 27
  const lift = stand - k * (125 - 44 * carry)
  const sw = phone ? 0.188 : 0.326
  b.group(x - 971 * sw, h * 0.311 - 389 * sw, sw, () =>
    panels(b, whale({ ...clock(replay()), swim: 1.43 }, false)),
  )
  for (const dir of [-1, 1]) {
    const offset = 118 * k + stitch * (phone ? 32 : 256)
    const Y = (lift - stand) / k
    person(
      b,
      dir === 1 ? 2 : 1,
      cx + dir * offset,
      stand,
      k,
      [
        [-dir * 61, Y + 10],
        [-dir * 43, Y - 4],
      ],
      {
        look: -dir,
        face: -dir,
        tilt: -dir * 0.24,
        hip: [0, -93 + carry * 21],
        nod: 0.22 * stitch,
        effort: 1 - carry,
        phase: t,
      },
      carry * 349 + stitch * dir * (phone ? 32 : 256),
    )
  }
  crate(v, cx, lift, k, carry)
  const width = (w * (phone ? 0.95 : 0.856)) / 2,
    depth = (h * 0.577) / 2
  const top = h * (phone ? 0.536 : 0.521)
  // Both edges are halved. A stack shares the original square's scale.
  for (let i = 0; i < 4; i++) {
    const amount = smooth((carry - 0.56 - i * 0.037) * 4)
    if (!amount) continue
    const X = x + width * (i % 2 === 0 ? -0.25 : 0.25),
      Y = top + depth * (i < 2 ? 0 : 0.5)
    b.sprite(
      'parcel',
      mix(cx, X, amount),
      mix(lift, Y, amount),
      (width / 412) * amount,
      0,
      (depth / 160) * amount,
    )
  }
  for (let i = 0; i < 2; i++) {
    const dir = i ? 1 : -1
    const at = x + dir * (width * 0.5 + (phone ? 33 : 36))
    const level = Math.min(top + depth * 0.19, h * 0.598)
    const s = phone ? 0.465 : 0.72
    const take = smooth(stitch * 1.43 - i * 0.38)
    const tx = at - dir * s * (74 + 20 * take)
    const ty = mix(level - 98 * s, h * 0.325 + sw * 113, take)
    const hand: Point = [(tx - at) / s, (ty - level) / s]
    person(b, i ? 3 : 0, at, level, s, [[hand[0] * 0.8, hand[1] + 27], hand], {
      face: -dir,
      look: -dir,
      tilt: -dir * 0.21,
    })
    if (take > 0) {
      b.sprite('silk', tx, ty, sw * 0.328, -dir * 0.29, sw * 0.485, 250, 76)
      b.sprite('hand', tx, ty, s)
      b.sprite('spark', tx, ty, take * 0.61)
    }
  }
}
function tent(v: View) {
  const { b, w, h, p, t, phone } = v
  const a = unpack(p),
    ground = h - (phone ? 177 : 91)
  const k = phone ? 0.193 : Math.min(0.48, (h - 108) / 828)
  const x = w * 0.5
  const pop = a.pop * (1 + 0.13 * sin(PI * a.pop))
  const arc = sin(a.throwBag * PI)
  const X = mix(w * 0.17, x, a.throwBag)
  const y = ground + (1 - a.throwBag) * (phone ? 101 : 19) - arc * (phone ? 166 : 159)
  const u = w * 0.13
  person(
    b,
    0,
    u,
    h - 18,
    phone ? 0.57 : 0.81,
    [
      [-37, -128],
      [69, -128 - 91 * a.throwBag],
    ],
    { tilt: 0.25 - 0.27 * a.pop, nod: -0.22 },
  )
  b.sprite('shadow', X, ground, 1.3 + pop * (phone ? 0.42 : 2))
  b.sprite('bag', X, y, phone ? 0.51 : 0.76, arc * 3.2, (phone ? 0.43 : 0.58) * (1 - pop * 0.75))
  const body = whale({ ...clock(replay()), swim: 1.39 + 0.26 * sin(t) }, false)
  if (pop > 0.001)
    b.group(x - 969 * k * pop, ground - 782 * k * pop, k * pop, () => {
      if (a.replace < 1) panels(b, body, true)
      if (a.replace > 0) {
        b.opacity(a.replace)
        panels(b, body)
        b.opacity()
      }
    })
  for (let i = 0; i < 4; i++) {
    const clap = sin(t * 13 + i) * a.pop
    const z = mix(39, 9 + 9 * clap, a.pop)
    person(
      b,
      [3, 2, 1, 4][i],
      w * (0.37 + i * 0.169),
      h - (i % 2 ? 14 : 23),
      phone ? 0.427 : 0.565,
      [
        [-z, -154 - 43 * pop],
        [z, -158 - 39 * pop],
      ],
      { face: -1, look: -1, nod: 0.24 },
    )
  }
}
export function loading(v: View) {
  const { step, h, phone } = v
  const road = h * (phone ? 0.51 : 0.55)
  square(v, road)
  if (step === 0) land(v, road)
  else if (step === 1) cloth(v)
  else if (step === 2) cargo(v)
  else tent(v)
}
