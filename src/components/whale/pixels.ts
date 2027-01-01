import { street, drum, person, type View } from './town.ts'
import { mix, smooth, clamp, type Point } from './geometry.ts'
import { puppet, veils } from './picture.ts'
import { clock, replay, beat } from './play.ts'
import { whale } from './whale.ts'
const { sin, cos, PI } = Math

function painter(
  v: View,
  id: number,
  x: number,
  y: number,
  k: number,
  layer: boolean,
  rest = 0,
  turn = 0,
) {
  const { t, b } = v
  const angle = 0.19 + 0.14 * sin(t * 5 + id) + rest * 1.64
  const reach = mix(-165 + 22 * sin(5 * t + id), -88, rest)
  const grip: Point = [62, reach]
  const hand: Point = [62 - 33 * sin(angle), reach + 33 * cos(angle)]
  person(b, id, x, y, k, [[mix(hand[0], -107, rest), mix(hand[1], -161, rest)], grip], {
    tilt: 0.12 - rest * 0.14,
    nod: -0.29 + 0.17 * rest,
    look: turn < 0.5 ? 1 - 0.5 * turn : -0.5 - 0.5 * turn,
  })
  b.group(x, y, k, () => {
    b.sprite(layer ? 'coat' : 'paint', 62, reach, 1, angle)
    b.sprite('hand', ...grip, 1)
    b.sprite('pot', 90, -2, 1.15)
  })
}
function sheet(v: View, x: number, y: number, k: number, coarse: boolean, amount: number) {
  const { b } = v
  b.group(x - 168 * k, y - 94 * k, k, () => {
    b.line('rope', [-800, -98], [0, 0], 2)
    b.line('rope', [0, 0], [336, 0], 2)
    b.line('rope', [336, 0], [1300, -126], 2)
    b.sprite('linen', 0, 0)
    const name = coarse ? 'sheet1' : 'sheet0'
    if (amount === 1) b.sprite(name, 0, 0)
    else
      for (let i = 0; i < 5; i++) {
        const n = Math.round(18 * clamp(amount * 1.33 - i * 0.08)) / 18
        if (n) b.crop(name, i / 5, 1 - n, 0.2, n, i * 67.2, 189 * (1 - n), 67.2, 189 * n)
      }
    for (let i = 0; i < 4; i++) b.sprite('peg', 5 + 108 * i, 2, 0.82, 0.13 * cos(i))
  })
}
function repeat(v: View) {
  const { b, phone, h, w, t, p } = v
  // Hold the proud pose long enough to see who wipes the sheet.
  const cycle = ((t / beat + 10 * p + 6) % 10) / 10
  const rest = smooth((cycle - 0.34) / 0.12) * (1 - smooth((cycle - 0.78) / 0.21))
  const clear = cycle >= 0.6
  const k = phone ? 0.47 : 0.86,
    ground = h - (phone ? 106 : 25)
  const size = phone ? 1.02 : Math.min(2.03, (h - 116) / 189)
  const x = w * (phone ? 0.5 : 0.54)
  const y = ground - (phone ? 190 : Math.min(241, ground - size * 95 - 21))
  sheet(v, x, y, size, false, clear ? smooth((cycle - 0.83) / 0.23) : smooth(cycle / 0.34))
  for (let i = 0; i < 5; i++) {
    const dx = (i - 2) * k * 141
    painter(
      v,
      [0, 3, 1, 4, 2][i],
      x + dx - 29 * k,
      ground + k * 5 * sin(i * 12),
      k,
      false,
      rest,
      clear ? smooth((cycle - 0.6) / 0.11) : 0,
    )
  }
  drum(v, phone ? 54 : 116, h - 6, phone ? 0.46 : 0.89)
  if (clear && cycle < 0.83) b.sprite('hit', phone ? 98 : 219, h - (phone ? 137 : 233), 1.3)
}

function veil(v: View, x: number, y: number, scale: number, side: number, pull = 0) {
  const { b, t } = v
  // Rotate around the painted square. Skew the hems, not the people.
  const k = scale
  const width = k * (1 - 0.28 * side)
  const u = x - 97 * width,
    z = y - 206 * scale
  const slope = side * 0.29
  b.line('rope', [-1280, z + (1280 + u) * slope], [u, z], 1.7)
  b.line('rope', [u, z], [u + 280 * width, z - 280 * slope * width], 1.7)
  b.line('rope', [u + 280 * width, z - 280 * slope * width], [2000, z - (2000 - u) * slope], 1.7)
  b.mesh('veil', 14, 7, (a, c) => [
    x +
      width * (a + side * 6 * sin(a * 0.084 + c * 0.013 + t) * ((c + 206) / 410)) +
      pull * smooth(a / 186) * smooth((c + 125) / 280),
    y + scale * c - (a + 97) * slope * width,
  ])
}

function layers(v: View) {
  const { b, w, h, p, phone, t } = v
  const side = 1 - smooth((p - 0.38) / 0.34)
  const body = whale({ ...clock(replay()), swim: 1.8 + 0.08 * sin(t) }, false)
  const [u, z] = body.point(471, 499)
  const cx = w * 0.5,
    cy = h * (phone ? 0.4 : 0.41)
  const x = mix(cx, phone ? 79 : 169, side),
    y = mix(cy, phone ? 108 : 133, side)
  const k = mix(phone ? 1.28 : 2.51, phone ? 0.224 : 0.51, side)
  b.group(x - u * k, y - z * k, k, () => {
    puppet(b, body, false)
    veils(b, body)
  })
  const crew = [4, 3, 0, 1, 2]
  const ground = h - 34,
    spacing = phone ? 65 : 219
  const people = crew.map((id, i) => {
    const X = mix(cx, x + spacing * i, side)
    const Y = mix(cy, y + (phone ? 72 : 34) * i, side)
    const s = phone ? 0.391 + 0.031 * i : 0.65 + 0.043 * i
    const rx = mix(w * (0.085 + i * 0.178), X - s * 83, side)
    const ry = mix(ground, Y + 243 * s, side)
    return { id, X, Y, s, rx, ry }
  })
  for (const [i, { rx, ry }] of people.entries()) {
    const dx = mix(w * 0.188, spacing, side)
    if (ry < ground) {
      b.sprite('stone', rx - dx * 0.5, ry - 8, dx / 200, 0, (ground + 25 - ry) / 305)
      b.sprite('slab', rx - dx * 0.5, ry - 8, dx / 250, 0, 0.25)
    }
    if (!i) b.sprite('shadow', rx, ry, 0.47)
  }
  for (const { X, Y } of people.slice(1)) {
    b.opacity(0.235 + 0.765 * side)
    veil(v, X, Y, mix(phone ? 0.83 : 1.04, phone ? 0.48 : 0.87, side), side)
    b.opacity()
    b.sprite('wash', X, Y, 0.71 * side)
    b.sprite('spark', X - 3, Y - 6, 0.28 * side)
  }
  if (side < 1) {
    b.opacity(1 - side)
    b.sprite('spark', cx + (phone ? 5 : 9), cy - (phone ? 5 : 9), phone ? 0.59 : 0.87)
    b.opacity()
  }
  for (const [i, { id, rx, ry, s }] of people.entries()) painter(v, id, rx, ry, s, !!i, 1 - side)
}
function hold(v: View, x: number, ground: number, k: number, road: number) {
  const { sprite } = v.b
  v.b.group(x, ground, k, () => {
    const high = (road - ground) / k
    sprite('shadow', 23, high, 2.13, 0, 0.8)
    if (high > 8) {
      sprite('ladder', 0, -65, 0.77, 0, (high + 65) / 495, 718, 451)
      for (const u of [31, 98]) sprite('wheel', u, high - 4, 0.83)
    }
    sprite('tailor', 0, 0, 1, 0, 1, 707, 617)
    sprite('head', -41, -247, 1, 0.11 * sin(v.t * 3), 1, 666, 370)
    sprite('arms', -26, -220, 1, 0.14, 1, 681, 397)
  })
}
function fold(v: View) {
  const { b, w, h, phone, p, t } = v
  const x = w * (phone ? 0.364 : 0.41),
    y = h * (phone ? 0.406 : 0.42)
  const k = phone ? 0.71 : 1.12
  const ground = h - 34,
    s = phone ? 0.66 : 1.05
  sheet(v, x, y, phone ? 0.91 : 1.93, false, 1)
  const pull = phone ? 0 : 81
  veil(v, x, y, k, 0, pull)
  const size = phone ? 0.59 : 0.91
  const progress = [smooth((p - 0.03) / 0.28), smooth((p - 0.31) / 0.22), smooth((p - 0.53) / 0.16)]
  const j = p < 0.31 ? 0 : p < 0.53 ? 1 : 2
  const approach = progress[j]
  const grip = smooth(approach / 0.46),
    release = smooth((approach - 0.46) / 0.54)
  const stretch = 1 - grip + release
  const offset = (phone ? 62 : 105) + stretch * (phone ? 31 : 87)
  const arm = 62 + 24 * (1 - stretch)
  const drop = smooth((approach - 0.39) / 0.49)
  for (let i = 2; i > j; i--) veil(v, x + 22 * i, y, k, 0)
  for (let i = 0; i < j; i++) b.sprite('veil', x + 21 * i, ground - 7 - i * 6, 0.31, 0.08, 0.048)
  // The two upper corners follow the two grips until the folded veil lands.
  const half = mix(offset - arm * s, 46 * s, drop),
    top = ground - s * mix(191, 28, drop)
  b.mesh('veil', 19, 5, (u, z) => {
    const f = (u + 101) / 283
    return [
      x + half * (2 * f - 1) + grip * 9 * sin(41 * f + z * 0.008),
      top +
        (z + 206) * s * (0.46 - 0.43 * drop) +
        sin(PI * f) * s * (12 + 18 * grip) +
        sin(8 * f + t) * 5,
    ]
  })
  for (const sign of [-1, 1]) {
    const hands: Point[] = [
      [sign * -arm, -110],
      [sign * -arm, -191 + 118 * drop],
    ]
    person(
      b,
      sign < 0 ? 1 : 2,
      x + sign * offset,
      ground,
      s,
      hands,
      { face: -sign, look: -sign, tilt: -sign * 0.12, nod: sin(t * 4) * 0.1 },
      offset * sign,
    )
  }
  hold(v, x + 182 * k + 126 * size + pull, Math.min(ground, y + 144 * k + 229 * size), size, ground)
}
function larger(v: View) {
  const { b, w, h, p, phone, t } = v
  const coarse = p > 0.29
  const x = w * 0.52,
    y = h * (phone ? 0.34 : 0.411),
    ground = h - (phone ? 115 : 11)
  sheet(v, x, y, phone ? 1 : 1.88, coarse, 1)
  for (let i = 3; i >= 0; i--) {
    b.opacity(0.57)
    veil(v, x - 32 * i, y + (phone ? 10 : 7) * i, phone ? 0.62 : 1, 0.21)
    b.opacity()
  }
  const sit = smooth((p - 0.29) / 0.24)
  const k = phone ? 0.63 : 0.93
  const u = phone ? 310 : 1017
  b.sprite('pot', u + 26 * k, ground, 2 * k)
  person(
    b,
    1,
    u,
    ground,
    k,
    [
      [74, -136 + 49 * sit],
      [-58, -127 + 48 * sit],
    ],
    {
      look: -1,
      face: -1,
      feet: [
        [-48, 0],
        [-8, 0],
      ],
      hip: [0, -106 + 36 * sit],
      tilt: -0.15 + 0.28 * sit,
      nod: 0.13 * sin(t * 3),
    },
  )
  for (let i = 0; i < 3; i++)
    painter(
      v,
      [0, 2, 3][i],
      (phone ? 43 : 430) + i * (phone ? 76 : 144),
      ground,
      phone ? 0.43 : 0.68,
      i > 0,
      sit,
    )
  b.sprite(
    coarse ? 'phone1' : 'phone0',
    phone ? 70 : 130,
    h - (phone ? 127 : 201),
    phone ? 0.535 : 0.89,
    -0.11,
  )
}
export function pixels(v: View) {
  street(v)
  const acts = [repeat, layers, fold, larger]
  acts[v.step](v)
}
