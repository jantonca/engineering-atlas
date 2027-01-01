import type { Brush } from './batch.ts'
import { feet, type Mark } from './crew.ts'
import { legs } from './actors.ts'
import { tau, clamp, smooth, type Point } from './geometry.ts'
import type { Body } from './whale.ts'
import { beat, drop, type State } from './play.ts'
const { sin, cos, PI } = Math
export function drummer(brush: Brush, t: number, hill: boolean) {
  const { sprite, opacity } = brush
  const mark: Mark = hill ? [111, 1597, 0.76] : [163, 963, 1.01]
  const [x, y, s] = mark,
    age = (t / beat) % 1,
    phase = t + 0.501
  const soles = feet(mark, phase, hill, 14, true)
  const h = y - (121 - 7 * cos(tau * age)) * s
  const tilt = 0.037 * sin(phase * tau)
  const xy = (a: number, b: number): Point => [
    x + s * ((a - 149) * cos(tilt) - (b - 845) * sin(tilt)),
    h + s * ((a - 149) * sin(tilt) + (b - 845) * cos(tilt)),
  ]
  for (const f of soles) sprite('shadow', f[0], y, 1.04 * s, 0, 0.61 * s)
  legs(sprite, soles, [x, h], s, -1, phase, 18, 0, true)
  const hand = xy(190, 708)
  const up = Math.pow(Math.max(0, sin(PI * age)), 0.68)
  sprite('baton', ...hand, s * 0.83, -0.74 - 0.98 * up + tilt)
  sprite('drum', x, h, s, tilt, s, 149, 845)
  const grip = xy(145, 821)
  sprite('mallet', ...grip, s, PI - 0.17 + 1.14 * up + tilt)
  sprite('glove', ...grip, s, 1.18)
  if (age < 0.31) {
    opacity(1 - age / 0.31)
    sprite('hit', ...xy(44, 840), s * (1 + age))
    opacity()
  }
}

export function seam(body: Body, hill: boolean) {
  return hill ? body.point(669, 405) : body.point(577, 397)
}

// Hold the upper rungs under her shoes as the bottom of the ladder
// foreshortens. The button moves from her fingers to a mesh vertex.
export function designer(
  brush: Brush,
  { t, sewn, stitchAt: button }: State,
  body: Body,
  hill: boolean,
  pulled = 0,
) {
  const { sprite, mesh, opacity, line } = brush
  const pos = seam(body, hill)
  const s = hill ? 0.96 : 1.15
  const stitch = smooth((t - button + 2.4) / 0.58)
  const bite = smooth((t - button + 0.7) / 0.39)
  const relax = smooth((t - button) / 0.47)
  const x = pos[0],
    y = pos[1] - (sewn ? drop : 0)
  const ground = hill ? 1481 : 959,
    skew = hill ? 49 : 0
  const sway = 0.025 * sin(tau * t * 0.5)
  const wheelY = ground - 14 * s
  const wheels = [758, 845].map((u) => x + (u - 576) * s - skew)
  for (const a of wheels) sprite('shadow', a, ground, s * 0.55, 0, s * 0.54)
  mesh('ladder', 1, 20, (u, v) => [
    x + (u - 576) * s - skew * clamp((v - 611) / 316),
    y + (v - 398) * s + Math.max(0, (v - 611) / 316) * (wheelY - y - 529 * s),
  ])
  for (const a of wheels) sprite('wheel', a, wheelY, s, -t * (hill ? 4.7 : 7.8))
  sprite('tailor', x, y, s, 0, s, 576, 398)
  const admire = smooth((t - button - 0.12) / 0.48)
  const head = 0.04 + 0.1 * stitch - 0.64 * bite + 0.82 * admire + sway
  sprite(
    sewn ? 'smile' : 'head',
    x + (90 - 23 * (bite - relax) + 11 * admire) * s,
    y - (28 - 16 * (bite - relax) + 5 * admire) * s,
    s,
    head,
    s,
    666,
    370,
  )
  const pull = sin(PI * pulled)
  const angle =
    -pull * 0.96 -
    0.48 * (1 - stitch) -
    0.64 * relax +
    0.105 * sin(2 * tau * t) * stitch * (1 - bite) +
    0.027 * sin(t * tau)
  const hand: Point = [x + 105 * s * (1 - cos(angle)), y - 105 * s * sin(angle)]
  sprite('button', ...(sewn ? pos : hand), s * 1.08, sewn ? 0 : angle)
  if (!sewn) {
    opacity(1 - bite)
    sprite('thread', ...hand, s, 0.19 * sin(t * tau))
    opacity()
    if (stitch) {
      const mouth: Point = [
        x + (90 - 23 * bite - 33 * cos(head)) * s,
        y - (28 - 16 * bite + 33 * sin(head)) * s,
      ]
      opacity(stitch)
      line('rope', hand, mouth, (1.08 + 1.02 * bite) * s)
      opacity()
    }
  }
  if (pulled > 0 && pulled < 1) {
    const source = body.point(224 + 972 * (1 - pulled), 337)
    let prev = source
    for (let i = 1; i <= 44; i++) {
      const f = i / 44
      const point: Point = [
        source[0] + (hand[0] - source[0]) * f + 183 * sin(f * PI * 2) * pull,
        source[1] +
          (hand[1] - source[1]) * f -
          (253 + 54 * sin(4 * PI * f + 6 * t)) * sin(PI * f) * pull,
      ]
      line('rope', prev, point, 3.6)
      line('gold', prev, point, 7.4)
      prev = point
    }
    sprite('spark', ...source, 1.36 * pull)
    sprite('thread', ...hand, 2.34 * pull, -0.15)
  }
  sprite('arms', x + 105 * s, y, s, angle, s, 681, 397)
  if (sewn) {
    const k = clamp((t - button) / 0.67)
    if (k < 0.55) {
      opacity(1 - k / 0.55)
      sprite('hit', x + 34 * s, y - 10 * s, 0.7 * s)
      opacity()
    }
    if (k < 1) sprite('spark', pos[0] - 14, pos[1] - 18, 2 * sin(PI * k), k * 0.6)
  }
}
