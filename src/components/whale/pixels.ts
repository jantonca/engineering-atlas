import { street, drum, person, type View } from './town.ts'
import { legs } from './actors.ts'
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
  place = -1,
  walk = 0,
) {
  const { b, t } = v
  const group = place >= 0
  const angle = mix(0.19 + 0.14 * sin(t * 5 + id), PI - 0.095, rest)
  const reach = mix(-165 + 22 * sin(5 * t + id), -104, rest)
  const grip: Point = [mix(62, group ? 42 : 53, rest), reach]
  const hand: Point = [grip[0] - 33 * sin(angle), reach + 33 * cos(angle)]
  const lean = group ? (2 - place) * 0.096 : 0.06
  const shoulder: Point = place > 0 ? [-101, -168 + 5 * sin(id)] : [-31, -107]
  const tilt = mix(0.12, lean, rest)
  person(
    b,
    id,
    x,
    y,
    k,
    [[mix(hand[0], shoulder[0], rest), mix(hand[1], shoulder[1], rest)], grip],
    {
      shoulderRest: place > 0 ? rest : 0,
      tilt,
      nod: -0.29 + (group ? 0.24 : -0.22) * rest,
      look: turn < 0.5 ? 1 - 0.5 * turn : -0.5 - 0.5 * turn,
    },
    walk,
  )
  b.group(x, y, k, () => {
    b.sprite(layer ? 'coat' : 'paint', ...grip, 1, angle)
    b.sprite('hand', ...grip, 1)
    if (!group || place === 4) b.sprite('pot', 88, -2, 1.15)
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
    const dx = (i - 2) * k * mix(141, 82, rest)
    painter(
      v,
      [0, 3, 1, 4, 2][i],
      x + dx - 29 * k,
      ground + k * 5 * sin(i * 12),
      k,
      false,
      rest,
      clear && !phone ? smooth((cycle - 0.6) / 0.11) : 0,
      i,
      Math.abs(i - 2) * k * 59 * rest,
    )
  }
  drum(v, phone ? 336 : 213, h - 6, phone ? 0.46 : 0.89)
  if (clear && cycle < 0.83) b.sprite('hit', phone ? 275 : 274, h - (phone ? 137 : 233), 1.3)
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
      b.sprite('slab', rx - dx * 0.5, ry - 8, dx / 240, 0, 0.14)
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
// Pin one cloth corner between her hands and brace both feet on the stones.
function hold(v: View, x: number, y: number, k: number) {
  const { b, t } = v
  b.group(x, y, k, () => {
    b.sprite('shadow', 14, 0, 2.09, 0, 0.87)
    legs(
      b.sprite,
      [
        [-35, 0],
        [55, 0],
      ],
      [8, -118],
      1.33,
      -1,
      0,
      15,
    )
    b.crop('tailor', 0, 0, 1, 183 / 287, -67, -276, 170, 183)
    b.sprite('head', -41, -247, 1, 0.11 * sin(t * 3), 1, 666, 370)
    b.sprite('arms', -26, -220, 1, 0.04, 1, 681, 397)
    b.sprite('hand', -117, -219, 1.06)
    b.sprite('hand', -122, -196, 1.04)
  })
}
function fold(v: View) {
  const { b, w, h, phone, p, t } = v
  const x = w * (phone ? 0.358 : 0.395),
    y = phone ? h * 0.34 : h * 0.392
  const ground = h - 26,
    size = phone ? 0.598 : 0.94
  const s = phone ? 0.565 : 0.833
  const scale = phone ? 0.765 : Math.min(1.99, h / 286)
  const stops = [0.025, 0.331, 0.584, 0.79]
  const progress = stops.slice(0, 3).map((a, i) => clamp((p - a) / (stops[i + 1] - a)))
  const j = p < stops[1] ? 0 : p < stops[2] ? 1 : 2
  const take = progress[j]
  const down = progress.map((a) => smooth(a / 0.38))
  const together = smooth((take - 0.1) / 0.38)
  const put = smooth((take - 0.47) / 0.25)
  const stepBack = smooth((take - 0.74) / 0.26)
  const stretch = 1 - together + stepBack
  const anchor = w - (phone ? 44 : 162)
  const left = x - 168 * scale,
    top = y - 94 * scale
  sheet(v, x, y, scale, false, 1)
  // Three layers scatter light across the painted squares. Each lifted
  // hem reveals the same, unmodified sheet behind it.
  b.opacity((3 - down.reduce((a, c) => a + c, 0)) * 0.32)
  b.sprite('water', left, top, scale)
  b.opacity()
  const height = ground - 206 * size - top
  for (let i = 0; i <= 3; i++) {
    const raised = i === 0 ? 1 : 1 - down[i - 1]
    if (!raised) continue
    const width = scale * 1.12
    const u = left + (phone ? 12 : 19) * i,
      z = top - i * (phone ? 9 : 7)
    b.opacity(i === 0 ? 0.82 : 0.76 * raised)
    b.mesh('veil', 14, 9, (a, c) => {
      const f = (a + 101) / 283,
        d = (c + 207) / 370
      // Pin the top to the line. Gather the bottom-right hem into
      // the two hands without detaching a second piece of cloth.
      const weight = i ? 0 : smooth((f - 0.12) / 0.88) * smooth(d)
      const heightAtRest = (i ? 223 : 202) * scale
      return [
        u + 283 * width * f + (anchor - 120 * size - u - 283 * width) * weight,
        z + heightAtRest * d + (height - heightAtRest) * weight,
      ]
    })
    b.opacity()
  }
  const offset = (100 + stretch * (phone ? 88 : 175)) * s
  const grip = mix(74, 55, put * (1 - stepBack))
  const handY = mix(-171, -27 - 24 * j, put * (1 - stepBack))
  const folded = j + Number(put === 1)
  b.sprite('shadow', x, ground, 2.4 * s, 0, 0.7 * s)
  for (let i = 0; i < folded; i++) b.sprite('bundle', x + (i % 2) * 4, ground - 23 * s * i, s)
  // The same two corners travel from shoulder height to the top parcel.
  if (put < 1) {
    const half = offset - grip * s
    b.opacity(down[j])
    b.mesh('pleat', 16, 5, (a, c) => {
      const f = a / 200
      return [
        x + half * (2 * f - 1),
        ground +
          s *
            (handY +
              c * (0.82 - 0.64 * put) +
              (1 - put) * sin(PI * f) * (14 + 5 * sin(t * 3 + f * 21))),
      ]
    })
    b.opacity()
  }
  for (const sign of [-1, 1]) {
    const bent = put * (1 - stepBack)
    person(
      b,
      sign < 0 ? 1 : 2,
      x + sign * offset,
      ground,
      s,
      [
        [-sign * (grip - 4), handY + 22],
        [-sign * grip, handY],
      ],
      {
        face: -sign,
        look: -sign,
        tilt: -sign * (0.09 + 0.38 * bent),
        nod: 0.08 * sin(t * 4),
        hip: [0, -104 + 49 * bent],
      },
      (1 - stretch) * s * 132,
    )
  }
  hold(v, anchor, ground, size)
}
function larger(v: View) {
  const { b, w, h, p, phone, t } = v
  const change = smooth((p - 0.18) / 0.35)
  const x = w * (phone ? 0.5 : 0.512),
    ground = h - (phone ? 141 : 19)
  const size = phone ? 1 : Math.min(1.96, h / 265)
  const y = phone ? Math.min(h * 0.327, ground - 182) : h * 0.415
  sheet(v, x, y, size, false, 1)
  // Make the change of sampling visible across the magnified sheet.
  if (change > 0) {
    const half = 168 * change
    b.crop(
      'sheet1',
      0.5 - half / 336,
      0,
      change,
      1,
      x - half * size,
      y - 94 * size,
      2 * half * size,
      189 * size,
    )
  }
  for (let i = 3; i >= 0; i--) {
    b.opacity(0.147)
    veil(v, x - size * (26 + 10 * i), y + size * (12 + 4 * i), size * 0.596, 0.09)
    b.opacity()
  }
  const sit = smooth((p - 0.55) / 0.26)
  const k = phone ? 0.632 : 0.96
  const u = phone ? 323 : 1026
  b.sprite('pot', u + 4 * k, ground, 2.15 * k)
  person(
    b,
    1,
    u,
    ground,
    k,
    [
      [46, -138 + 51 * sit],
      [-68, -159 + 88 * sit],
    ],
    {
      look: -1,
      face: -1,
      feet: [
        [-54, 0],
        [-8, 0],
      ],
      hip: [-6, -109 + 42 * sit],
      tilt: -0.15 + 0.28 * sit,
      nod: 0.11 * sin(t * 3) + 0.22 * sit,
    },
  )
  for (let i = 0; i < 3; i++)
    painter(
      v,
      [0, 2, 3][i],
      (phone ? 38 : 483) + i * (phone ? 79 : 122),
      ground,
      phone ? 0.426 : 0.645,
      i > 0,
      sit,
    )
  b.sprite(
    change > 0.5 ? 'phone1' : 'phone0',
    phone ? 94 : 99,
    h - (phone ? 119 : 201),
    phone ? 0.529 : 0.863,
    -0.106,
  )
}
export function pixels(v: View) {
  street(v)
  const acts = [repeat, layers, fold, larger]
  acts[v.step](v)
}
