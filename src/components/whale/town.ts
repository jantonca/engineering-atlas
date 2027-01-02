import type { Brush } from './batch.ts'
import { drummer } from './cast.ts'
import { actor, legs, type Stance } from './actors.ts'
import { joint, limb, smooth, tau, type Point } from './geometry.ts'
import { beat } from './play.ts'
export type View = {
  b: Brush
  phone: boolean
  hill: boolean
  h: number
  w: number
  t: number
  step: number
  p: number
}
export type Paint = (v: View) => void

// Compose at one scale. At wider or taller aspect ratios reveal more
// street, leaving the action and all the faces in the safe centre.
export function paint(b: Brush, hill: boolean, step: number, p: number, t: number, draw: Paint) {
  const [width, height] = b.size()
  const phone = width / height < 1.28
  const w = phone ? 390 : 1200
  const base = phone ? 520 : 466
  const k = Math.min(width / w, height / base)
  const h = Math.min(height / k, phone ? 670 : 645)
  b.begin(width, height, true)
  b.group((width - k * w) / 2, (height - k * h) / 2, k, () => {
    draw({ b, phone, hill, w, h, step, p, t })
    // A short cut in sunlight between locations.
    if (step && p < 0.055) {
      b.opacity(0.37 * (1 - smooth(p / 0.055)))
      b.sprite('white', -1800, -900, 480)
      b.opacity()
    }
  })
  b.flush()
}
export function street({ b, hill, h, w }: View) {
  const [width, height] = b.size()
  const a = Math.max(w, (width / height) * h)
  const k = Math.max(a / (hill ? 1440 : 1740), h / (hill ? 1750 : 1130))
  b.sprite('town', w / 2, h * 0.77, k, 0, k, hill ? 390 : 800, hill ? 1270 : 768)
}
export function drum({ b, t }: View, x: number, y: number, k: number) {
  b.group(x - 163 * k, y - 963 * k, k, () => drummer(b, t, false))
}

// Move the planted foot backwards relative to the hips for half a stride.
export function soles(distance: number): Point[] {
  return [0, 1].map((i) => {
    const a = (10 + distance / 132 + 0.5 * i) % 1
    return [
      (i ? 14 : -14) + 132 * (0.25 - a + smooth(2 * a - 1)),
      -21 * Math.sin(Math.PI * smooth(2 * a - 1)),
    ]
  })
}
export function caller(
  { b, t }: View,
  x: number,
  y: number,
  k: number,
  distance: number,
  turn: number,
  done: number,
) {
  const { sprite } = b
  b.group(x, y, k, () => {
    const stride = distance / k
    const dy = 4 * Math.sin((stride / 66) * tau) + 2 * Math.sin(t * tau)
    sprite('shadow', 0, 0, 1.65, 0, 1)
    legs(sprite, soles(stride), [-9, dy - 98], 1, 1, stride / 132, 16)
    const angle = 0.18 * Math.sin(t * tau) - done * 0.55
    sprite(done > 0.5 ? 'point' : 'beckon', 12, -132 + dy, 1, angle, 1, 12, -132)
    sprite('reading', 0, dy - 7, 1, -0.036 * Math.sin(t * tau))
    const side = turn < 0.5 ? 1 - 0.5 * turn : -0.5 - 0.5 * turn
    sprite(
      done > 0.5 ? 'listen' : 'shout',
      -7,
      dy - 167,
      side,
      0.18 * done + 0.055 * Math.cos(t * tau),
      1,
      0,
      -160,
    )
  })
}

export function boy({ b, t }: View, x: number, y: number, s: number, shake: number, glass = false) {
  const { sprite } = b
  b.group(x, y, s, () => {
    const flash = (t / beat) % 1
    const angle = shake * 0.35 * Math.sin(t * 26)
    const a = 66 + shake * 9 * Math.cos(t * 26),
      d = -22 + 54 * shake
    sprite('lemon', 0, 0)
    sprite(shake > 0.4 ? 'puzzled' : 'boy', 0, 1, 1, -0.04 + 0.34 * shake + 0.055 * Math.sin(t * 5))
    const grip: Point = [a - 34 * Math.cos(angle), d - 34 * Math.sin(angle)]
    const elbow = joint([-13, 32], grip, 39, 1)
    if (!glass) b.line('rope', [-13, -12], [a + 23, d + 14], 2)
    else limb(sprite, 'arm', [19, 24], [a + 35, d + 17], 1)
    limb(sprite, 'arm', [-13, 32], elbow, 1)
    limb(sprite, 'arm', elbow, grip, 1)
    sprite('cuff', -10, 31, 0.86, 0.14)
    sprite('rail', 0, 54)
    sprite(glass ? 'scope' : 'camera', a, d, 1, angle)
    if (!glass && flash < 0.23 && shake < 0.5)
      sprite('spark', a - 23, d - 19, 2 * (1 - flash / 0.23))
  })
}

export function person(
  b: Brush,
  id: number,
  x: number,
  y: number,
  k: number,
  hands: Point[],
  options: Partial<Stance> & { ground?: number } = {},
  walk = 0,
) {
  b.group(x, y, k, () => {
    const feet = walk
      ? soles(walk / k)
      : ([
          [-27, 0],
          [31, 0],
        ] as Point[])
    const ground = options.ground === undefined ? 0 : (options.ground - y) / k
    for (const foot of feet) b.sprite('shadow', foot[0], ground, 0.87, 0, 0.6)
    actor(b.sprite, {
      i: id,
      x: 0,
      y: 0,
      s: 1,
      feet,
      phase: walk / k / 132,
      hip: [0, -104],
      tilt: 0,
      nod: 0,
      face: 1,
      width: [0.96, 1.13, 0.73, 0.89, 0.79][id],
      head: id,
      look: 1,
      poles: [],
      hands,
      grips: [],
      effort: 0,
      wave: false,
      air: 0,
      ...options,
    })
  })
}
