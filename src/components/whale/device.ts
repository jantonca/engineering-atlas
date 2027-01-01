import { harbourTime } from './acts.ts'
import { boy, person, type View } from './town.ts'
import { puppetAt, post } from './waterfront.ts'
import { mix, smooth, tau, type Point } from './geometry.ts'
const { sin, cos, PI } = Math

export function shore({ b, w, h, phone }: View) {
  const [W, H] = b.size()
  const span = Math.max(w, (W * h) / H)
  const height = Math.max(h, (w * H) / W)
  const k = Math.max(span / 1197, height / 510)
  const centre = phone ? Math.min(837, 1198 - span / (2 * k)) : 600
  b.sprite('night', w / 2, h * 0.5, k, 0, height / 510, centre, 255)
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
export function luminous(v: View, x: number, y: number, k: number, t: number, soft = true) {
  const { b } = v
  const body = puppetAt(v, x, y, k, t, soft)
  b.group(x - 971 * k, y - 793 * k, k, () => {
    const points: Point[] = []
    for (let i = 0; i <= 12; i++) {
      const [u, d] = body.point(144 + 97 * i, 379 + 49 * sin((PI * i) / 3))
      points.push([u, d])
      if (i) b.line('gold', points[i - 1], points[i], 3)
      b.sprite('lantern', u, d, 1.28 + 0.14 * sin(t * 3 + i))
    }
  })
}
function papers(v: View, sit: number, lost: number) {
  const { b, phone, w, h, t, p, step } = v
  const k = phone ? 0.554 : 0.857
  const foot = h - (phone ? 30 : 19),
    x = phone ? 55 : 174
  if (sit) {
    b.sprite('box', x, foot - 68 * k, k)
    b.sprite('lid', x, foot - 68 * k, k)
  }
  if (step === 0 || step === 1 || lost < 0.96) post(v, x, foot, k, 0, 0, sit > 0.6 ? 1 : 0, sit)
  const centre = phone ? 239 : 754
  const width = phone ? 106 : 266
  const base = h - (phone ? 82 : 51)
  const height = phone ? 70 : 43
  const ring = step === 1 ? sit : 0
  const motion = step === 3 ? lost : 0
  const list = step === 0 ? smooth(p / 0.63) : 0
  const row = Array.from({ length: 5 }, (_, i) => {
    const angle = (i * tau) / 5 - PI * 0.5 + 0.54 + sin(t * 1.03) * 0.085
    const u = mix(centre + width * (i * 0.5 - 1), centre + width * cos(angle), ring)
    const y = mix(base + 7 * sin(i * 8), base + height * sin(angle), ring)
    return {
      x: u + motion * (w - u + 124 + i * 48),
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
        'note',
        x + a * (phone ? 57 : 139),
        foot + cos(i * 4) * 15 - i * 0.65,
        phone ? 0.42 : 0.6,
        -a,
      )
    }
    for (let i = 0; i < Math.floor(6 * amount); i++) {
      const u = (t * 0.72 + i / 6) % 1
      b.sprite(
        'note',
        mix(x + 56 * k, row[0].x, u),
        mix(foot - 134 * k, row[0].y - 166 * row[0].k, u) - (42 + list * 65) * sin(u * PI),
        k * 0.82,
        0.4 * sin(i + 5 * t),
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
      motion * 804 + ring * 237,
    )
    if (lost < 0.01) {
      // Hold the paper in a hand for most of a pass. On the near
      // side it travels left, and on the far side it travels right.
      const f = smooth((((t * 0.81 + p * 0.75 + i * 0.092) % 1) - 0.36) / 0.28) * ring
      const u = mix(x + hands[1][0] * k, next.x + (x > next.x ? 55 : -55) * next.k, f),
        d = mix(y + hands[1][1] * k, next.y + next.k * (-145 - 23 * sin(t * 5 + next.i)), f)
      b.sprite('note', u, d, k * 1.17, lift * 0.22)
      if (f < 0.04 || f > 0.96) b.sprite('hand', u, d + 14 * k, k)
    }
  }
}
function handset(v: View, x: number, y: number, k: number, i: number) {
  const { b, t } = v
  b.group(x, y, k, () => {
    b.shade(0.16)
    b.sprite('white', -100, -60, 20, 0, 12)
    b.shade()
    b.sprite('night', -90, -51, 0.15, 0, 0.2)
    const time = i === 2 ? 1.4 : t
    for (let j = 0; j < [160, 9, 0][i]; j++) {
      const a = j * 1.6 + time * 0.27
      b.sprite('lantern', 78 * cos(a), 36 * sin(a) + 6 * sin(4 * a + j), 0.084)
    }
    puppetAt(v, 0, 33, 0.082, time)
    b.sprite('hand', -85, 47, 1.22)
    b.sprite('hand', 84, 49, 1.22)
  })
}
function family(v: View, arms: number[]) {
  const { b, w, h, phone, t } = v
  for (let i = 0; i < 3; i++) {
    const x = w * (phone ? 0.17 + i * 0.33 : 0.205 + i * 0.292)
    const level = h - (phone && i !== 1 ? 98 : 14)
    const k = phone ? 0.585 : Math.min(h / 423, 1.13)
    const lift = arms[i]
    const u = x + (0.5 - i) * k * 10,
      y = level - k * (86 + 246 * lift)
    const hands: Point[] = [-1, 1].map((d) => [(u - x) / k + d * 81, (y - level) / k + 45])
    person(b, [0, 2, 1][i], x, level, k, hands, {
      tilt: 0.09 * sin(t * 4 + i),
      face: i === 2 ? -1 : 1,
      nod: 0.16 - lift * 0.15,
    })
    if (i === 2) {
      b.line('gold', [x - 29 * k, level - 166 * k], [x + 29 * k, level - 86 * k], 7 * k)
      b.sprite('baby', x + 29 * k, level - 104 * k, k * 1.19, 0.18 * sin(t * 4))
      b.line('gold', [x - 18 * k, level - 105 * k], [x + 46 * k, level - 79 * k], 9 * k)
    }
    handset(v, u, y, k, i)
  }
}
function outage(v: View, f: number) {
  const { b, w, h, phone, t, p } = v
  const x = phone ? 49 : 121,
    y = phone ? h * 0.51 : 98
  b.line('rope', [x, -200], [x, y], 4)
  b.sprite('bell', x, y, phone ? 0.64 : 1, 0.41 * sin(10 * t) * (1 - smooth((p - 0.18) / 0.2)))
  if (!f) return
  const width = phone ? 271 : 572,
    height = width * 0.51
  b.group(w * 0.55, h * 0.43 - (1 - f) * h, 0.99, () => {
    b.sprite('white', -width * 0.535, -height * 0.57, width * 0.107, 0, height * 0.125)
    b.sprite('night', -width / 2, -height / 2, width / 1200, 0, height / 510)
    luminous(v, 0, height * 0.39, width / 2030, 1.05)
    b.line('rope', [-1500, -height * 0.57], [1500, -height * 0.57], 2)
    b.sprite('peg', 0, -height * 0.57, 1.25)
  })
  boy(v, w * 0.23, h * 0.87, phone ? 0.61 : 1, 0)
}
export function device(v: View) {
  const { b, w, h, phone, step, t, p } = v
  const a = harbourTime(step, p, t)
  shore(v)
  if (a.lost < 1)
    b.group(
      0,
      0,
      w,
      () =>
        b.fish(
          a.instant,
          step === 0 ? 0 : step === 1 ? smooth(0.18 + p / 0.47) : 1,
          false,
          (phone ? 1.15 : 1) * (1 - a.lost),
        ),
      h * (phone ? 0.62 : 0.77),
    )
  const k = phone ? 0.197 : Math.min(0.41, h * 0.000743)
  const y = h * (phone ? 0.441 : 0.628)
  const x = w * (phone ? 0.5 : 0.534)
  if (step === 3) {
    for (let j = -1; j <= 1; j++)
      b.line('gold', [x + j * 480 * k, y - 249 * k], [x + j * 480 * k, h * 0.905], 3)
  }
  if (a.lost < 1) luminous(v, x, y, k, mix(a.instant, 1, a.lost))
  if (step === 2) family(v, a.phones)
  else papers(v, a.takeSeat, a.lost)
  if (step === 3) outage(v, a.keepsake)
}
