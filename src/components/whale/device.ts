import { harbourTime } from './acts.ts'
import { legs } from './actors.ts'
import { person, soles, type View } from './town.ts'
import { puppetAt, post } from './waterfront.ts'
import { mix, smooth, tau, limb, joint, type Point } from './geometry.ts'
const { sin, cos, PI } = Math

export function shore(v: View) {
  const { b, w, h, phone } = v
  const [W, H] = b.size()
  const span = Math.max(w, (W * h) / H)
  const height = Math.max(h, (w * H) / W)
  const k = Math.max(span / 1197, height / 510)
  const centre = phone ? Math.min(837, 1198 - span / (2 * k)) : 600
  b.sprite('night', w / 2, h * 0.5, k, 0, height / 510, centre, 255)
  b.sprite('moon', w * (phone ? 0.134 : 0.206), h * (phone ? 0.111 : 0.094), phone ? 0.708 : 1.08)
  pier(v, height)
}
function pier({ b, w, h, phone }: View, height: number) {
  // A pier reaches out behind the farthest pair of shoes.
  const lip = h - (phone ? 166 : 104)
  const left = w * 0.29
  b.shade(0.26)
  b.sprite('slab', left, lip, (w * 0.61) / 240, 0, 1.2)
  b.shade()
  b.line('gold', [left, lip], [left + w * 0.61, lip], 1.25)
  b.shade(0.152)
  for (let i = -7; i <= 7; i++)
    b.sprite('slab', i * 286, Math.min(h * 0.837, h - (phone ? 114 : 71)), 1.2, 0, height / 200)
  b.shade()
}
export function luminous(
  v: View,
  x: number,
  y: number,
  k: number,
  t: number,
  layers?: 1 | 4,
  lit = 1,
) {
  const { b } = v
  const body = puppetAt(v, x, y, k, t, layers)
  b.group(x - 971 * k, y - 793 * k, k, () => {
    const points: Point[] = []
    for (let i = 0; i <= 12; i++) {
      const [u, d] = body.point(144 + 97 * i, 379 + 49 * sin((PI * i) / 3))
      points.push([u, d])
      if (i) b.line('gold', points[i - 1], points[i], 3)
      if (12 - i < 13 * lit) b.sprite('lantern', u, d, 1.28 + 0.14 * sin(t * 3 + i))
      else b.sprite('socket', u, d, 0.82)
    }
  })
}
function papers(v: View, sit: number) {
  const { b, phone, h, t, p, step } = v
  const k = phone ? 0.554 : 0.857
  const foot = h - (phone ? 30 : 19),
    x = phone ? 55 : 174
  if (sit) {
    b.sprite('box', x, foot - 68 * k, k)
    b.sprite('lid', x, foot - 68 * k, k)
  }
  post(v, x, foot, k, 0, 0, sit > 0.6 ? 1 : 0, sit, step === 0 ? 0.48 + smooth(p / 0.82) : 0.53)
  const centre = phone ? 239 : 754
  const width = phone ? 106 : 266
  const base = h - (phone ? 82 : 51)
  const height = phone ? 70 : 43
  const ring = step === 1 ? sit : 0
  const motion = step === 0 ? smooth(p / 0.82) : 0
  const list = step === 0 ? smooth(p / 0.84) : 0
  const row = Array.from({ length: 5 }, (_, i) => {
    const angle =
      (i * tau) / 5 - PI * 0.5 + 0.54 + sin(t * 1.03) * 0.085 + 0.58 * smooth((p - 0.24) / 0.59)
    const u = mix(
      centre + width * ((step === 1 ? [4, 3, 1, 0, 2][i] : i) * 0.5 - 1),
      centre + width * cos(angle),
      ring,
    )
    const y = mix(base + 7 * sin(i * 8), base + height * sin(angle), ring)
    return {
      x: u + motion * (phone ? 6 : 32) * sin(i + 1),
      y,
      k: (phone ? 0.396 : 0.527) * (1 + 0.125 * ring * sin(angle)),
      i,
    }
  })
  if (step === 0 || step === 1) {
    const amount = 1 - sit
    for (let i = 0; i < (4 + list * 43) * amount; i++) {
      const a = sin(i * 7.91)
      b.sprite(
        'places',
        x + a * (phone ? 57 : 139),
        foot + cos(i * 4) * 15 - i * 0.65,
        phone ? 0.32 : 0.45,
        -a,
        phone ? 0.242 : 0.34,
        41,
        70,
      )
    }
    for (let i = 0; i < Math.floor(6 * amount); i++) {
      const u = (t * 0.72 + i / 6) % 1
      b.sprite(
        'places',
        mix(x + 56 * k, row[step === 1 ? 3 : 0].x, u),
        mix(foot - 134 * k, row[step === 1 ? 3 : 0].y - 166 * row[step === 1 ? 3 : 0].k, u) -
          (42 + list * 65) * sin(u * PI),
        k * 0.54,
        0.4 * sin(i + 5 * t),
        k * 0.44,
        41,
        70,
      )
    }
  }
  for (const m of [...row].sort((a, c) => a.y - c.y)) {
    const { i, x, y, k } = m
    const next = row[(i + 1) % 5]
    const lift = sin(t * 5 + i)
    const hands: Point[] = [
      [-55 * (ring && row[(i + 4) % 5].x > x ? -1 : 1), -145 - lift * 23],
      [76 * (ring && next.x < x ? -1 : 1), -157 + lift * 24],
    ]
    person(
      b,
      [4, 2, 1, 0, 3][i],
      x,
      y,
      k,
      hands,
      {
        look: x > centre ? -1 : 1,
        face: x > centre ? -1 : 1,
        nod: 0.14 + 0.17 * lift,
        tilt: 0.07 * lift,
        phase: t,
      },
      motion * 52 + ring * 237,
    )
    {
      // Hold the paper in a hand for most of a pass. On the near
      // side it travels left, and on the far side it travels right.
      const f = smooth((((t * 0.81 + p * 0.75 + i * 0.092) % 1) - 0.36) / 0.28) * ring
      const u = mix(x + hands[1][0] * k, next.x + (x > next.x ? 55 : -55) * next.k, f),
        d = mix(y + hands[1][1] * k, next.y + next.k * (-145 - 23 * sin(t * 5 + next.i)), f)
      b.sprite('places', u, d, k * 0.81, lift * 0.22, k * 0.78, 41, 70)
      if (f < 0.04 || f > 0.96) b.sprite('hand', u, d + 14 * k, k)
    }
  }
}

// The foreground passes below the belly. The shaft of light extends
// down across the water, independent of the number of visible glints.
export function stream(v: View, t: number, closed: number, ash = 0, strength = 1) {
  const { b, w, h, phone } = v
  if (strength <= 0 || ash >= 1) return
  const [W, H] = b.size()
  const span = Math.max(w, (h * W) / H)
  const glow = closed * (1 - ash) * strength
  b.group(
    (w - span) / 2,
    0,
    span,
    () => b.fish(t, closed, false, (phone ? 1.27 : 1) * strength, ash),
    h * (phone ? 0.635 : 0.785),
  )
  if (glow) {
    b.opacity(glow * 0.67)
    b.sprite('glow', w * 0.381, h * 0.702, phone ? 1.37 : 3.7, 0, 0.68)
    for (let i = 0; i < 19; i++)
      b.sprite(
        'sparkle',
        w * (0.262 + 0.011 * i),
        h * 0.701 + 24 * sin(4.75 * i + t),
        0.7 + 0.4 * sin(5 * t + i),
      )
    b.opacity()
  }
}
export function shine(v: View, x: number, y: number, k: number, strength: number) {
  const { b } = v
  b.opacity(strength * 0.48)
  b.sprite('glow', x - 512 * k, y - 159 * k, 6.3 * k, 0, 1.94 * k)
  b.sprite('glow', x - 102 * k, y - 359 * k, 10.2 * k, 0, 2.12 * k)
  b.opacity()
}

function phoneScreen(v: View, x: number, y: number, k: number, i: number) {
  const { b, t, p } = v
  b.group(x, y, k, () => {
    b.sprite('handset', 0, 0)
    b.sprite('night', -87, -44, 174 / 1200, 0, 88 / 510)
    const time = i === 2 ? 1.4 : t + 3 * p
    const count = [214, 13, 0][i]
    for (let j = 0; j < count; j++) {
      const a = j * 1.6 + time * 1.97
      b.sprite('lantern', 76 * cos(a), 30 * sin(a) + 7 * sin(4 * a + j), i === 0 ? 0.159 : 0.213)
    }
    puppetAt(v, 0, 31, 0.087, time)
    b.line('gold', [-22, 40], [22, 40], 1.8)
    b.sprite('hand', -91, 27, 1.25)
    b.sprite('hand', 91, 27, 1.25)
  })
}

function family(v: View, arms: number[]) {
  const { b, w, h, phone, t, p } = v
  for (let i = 0; i < 3; i++) {
    // Three equal intervals, as on the HTML label rail.
    const centre = w / 2 + w * 0.333 * (i - 1)
    const k = phone ? 0.735 : Math.min(0.909, h / 614)
    const level = h - (phone ? 43 : 37)
    const reveal = arms[i]
    const show = i === 2 ? smooth((p - 0.65) / 0.174) : 0
    const x = centre - (i === 2 ? 18 : 0) * k
    const u = x - 19 * k * show
    const y = level - k * (68 + 61 * reveal - 22 * show)
    const size = k * (phone ? 0.673 : 0.787) * (0.34 + 0.66 * reveal) * (1 - 0.211 * show)
    const hands: Point[] = [-1, 1].map((s) => [
      (u - x + s * 93 * size) / k,
      (y - level + size * 27) / k,
    ])
    person(b, [0, 2, 1][i], x, level, k, hands, {
      head: [9, 6, 13][i],
      costume: [1, 0, 3][i],
      tilt: 0.035 * sin(t * 4 + i),
      face: i === 2 ? -1 : 1,
      nod: 0.11 - reveal * 0.13 + 0.41 * show,
      look: i === 2 ? -1 : 1,
    })
    if (i === 2) {
      b.line('gold', [x - 28 * k, level - 154 * k], [x + 37 * k, level - 86 * k], 6 * k)
      b.sprite(
        'baby',
        x + 58 * k,
        level - k * (106 + 49 * show + 6 * show * sin(t * 8)),
        k * 0.977,
        -0.09 - 0.18 * show,
      )
    }
    if (reveal > 0.01) phoneScreen(v, u, y, size, i)
  }
}

function ring(v: View, walk: number) {
  const { b, p, w, h, phone, t } = v
  const x = phone ? 106 : 92,
    y = h * (phone ? 0.151 : 0.16)
  const bell = Math.sin(p * 57 + t * 5) * smooth(p / 0.09) * (1 - smooth((p - 0.24) / 0.17))
  b.line('rope', [x, -85], [x, y], 3.2)
  b.sprite('bell', x, y, phone ? 0.62 : 1.02, 0.57 * bell)
  if (Math.abs(bell) > 0.46) b.sprite('hit', x + 38, y, 0.51)
  const returning = p > 0.81
  const set = smooth((p - 0.115) / 0.178) - smooth((p - 0.934) / 0.066)
  for (let j = 0; j < 5; j++) {
    const base = w * (0.21 + 0.141 * j),
      floor = h - (phone ? 54 : 18) - (j % 2) * 15
    const scale = phone ? 0.43 : 0.568
    const dir = returning ? -1 : 1
    const exit = smooth((walk - 0.047 * (returning ? j : 4 - j)) / 0.81)
    const travel = exit * (returning ? base + 94 : w - base + 94)
    const x = base + dir * travel
    const poleX = base - 28 * scale
    const tip: Point = [poleX + set * (phone ? 122 : 237), floor - (1 - set) * (h * 0.55)]
    b.line('gold', [poleX, floor], tip, phone ? 2 : 3.5)
    b.sprite('socket', ...tip, 0.52)
    const swing = sin(exit * 39 + j)
    const hands: Point[] = [
      [mix(-28, -54 - 18 * swing, set), mix(-179, -105, set)],
      [mix(-28, 53 + 22 * swing, set), mix(-131, -119 + 22 * swing, set)],
    ]
    person(
      b,
      j,
      x,
      floor,
      scale,
      hands,
      { head: returning ? j + 9 : j, face: 1, look: 1, nod: 0.19 * (1 - set), tilt: 0.077 * set },
      travel,
    )
    if (j === 1 && !returning)
      b.sprite('napkin', x + hands[1][0] * scale, floor + hands[1][1] * scale, scale, exit * 0.51)
  }
}
function memory(v: View, show: number) {
  const { b, w, h, phone, p, t } = v
  const width = phone ? 161 : 321,
    height = width * 0.514
  const k = phone ? 0.79 : Math.min(1, h / 604)
  const floor = h - (phone ? 78 : 49)
  const box = w * 0.535 - width * 0.55 - 36 * k
  const rise = smooth((p - 0.589) / 0.086)
  const reach = smooth((p - 0.664) / 0.128)
  const release = smooth((p - 0.913) / 0.087)
  const arrival = smooth((p - 0.48) / 0.151)
  const u = mix(-width - 147, box, arrival)
  const step = 119
  const level = floor - (step * rise + 167 + 9 * reach) * k - 17 * k * sin(PI * rise)
  const line = floor - (step + 240) * k
  const left = u + k * 84 + release * w * 0.91
  const grip: Point = [left, mix(level + 18 * k, line, reach)]
  // The rope and box have a fixed place on the quay. He carries the
  // print in from the left, climbs up, then reaches to fasten it.
  b.line('rope', [-2100, line], [2400, line], 1.34)
  b.sprite('shadow', box, floor, 1.61 * k)
  b.sprite('box', box, floor - 77 * k, k)
  b.sprite('lid', box, floor - 77 * k, k)
  if (!show) return
  b.group(left + width * 0.457, grip[1] + height * (0.57 - 0.61 * (1 - reach)), 1, () => {
    b.sprite('white', -width * 0.542, -height * 0.57, width * 0.1084, 0, height * 0.125)
    b.sprite('night', -width / 2, -height / 2, width / 1200, 0, height / 510)
    luminous(v, 0, height * 0.385, width / 2085, 1.04)
  })
  if (reach > 0.92) b.sprite('peg', ...grip, 0.86)
  b.group(u, level, k, () => {
    const feet = soles((u - box) / k).map(([x, y], i): Point => [
      mix(x, i ? 25 : -23, rise),
      (floor - level) / k + y * (1 - rise) - step * smooth((p - (i ? 0.565 : 0.606)) / 0.074),
    ])
    legs(b.sprite, feet, [0, 79], 0.86, 1, 0, 13, 0)
    b.sprite('shorts', 0, 78, 0.84)
    b.sprite('lemon', 0, 0)
    b.sprite('boy', 0, 0, 1, -0.07 - 0.25 * reach + 0.07 * sin(4 * t))
    const hand: Point = [84, mix((grip[1] - level) / k + 9, -14, smooth((p - 0.803) / 0.06))]
    const start: Point = [-12, 29]
    const elbow = joint(start, hand, 67, 1)
    limb(b.sprite, 'arm', start, elbow, 1)
    limb(b.sprite, 'arm', elbow, hand, 0.94)
    b.sprite('cuff', -10, 31, 0.86, 0.14)
    b.sprite('hand', ...hand)
    b.sprite('camera', -8, 61, 0.63)
  })
}

export function device(v: View) {
  const { w, h, phone, step, t, p } = v
  const a = harbourTime(step, p, t)
  shore(v)
  const k = phone ? 0.192 : Math.min(0.438, h * 0.000748)
  const y = h * (phone ? 0.47 : 0.627)
  const x = w * (phone ? 0.493 : 0.536)
  const sink = smooth((a.drop - 0.186) / 0.814) - smooth((a.back - 0.08) / 0.92)
  const down = sink * h
  const lit = 1 - smooth((p - 0.175) / 0.27) + smooth((p - 0.877) / 0.121)
  const fall = step === 3 ? smooth((p - 0.153) / 0.303) : 0
  const strength = step === 3 && p > 0.82 ? a.back : 1
  stream(v, a.instant, a.flow, a.back ? 0 : fall, strength)
  if (sink < 1) {
    luminous(v, x, y + down, k, a.instant, undefined, step === 3 ? lit : 1)
    shine(v, x, y + down, k, step === 3 ? lit : a.flow)
  }
  if (step === 2) family(v, a.phones)
  else if (step === 3) {
    pier(v, h)
    memory(v, a.keepsake)
    ring(v, a.walk)
  } else papers(v, a.takeSeat)
}
