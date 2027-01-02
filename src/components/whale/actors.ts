import { joint, limb, mix, poleAt, tau, type Point, type Pole, type Stamp } from './geometry.ts'
const { sin, cos } = Math
export type Stance = {
  i: number
  x: number
  y: number
  s: number
  phase: number
  feet: Point[]
  hip: Point
  tilt: number
  nod: number
  face: number
  width: number
  head: number
  look: number
  poles: Pole[]
  hands: Point[]
  costume?: number
  shoulderRest?: number
  grips: number[]
  effort: number
  wave: boolean
  air: number
}

// The five carry in different places. Hands are points along the actual
// shaft, including when it bows beyond the grip and touches the pavement.
export function lead(
  i: number,
  x: number,
  y: number,
  s: number,
  phase: number,
  feet: Point[],
  top: Point,
  other: Point,
  effort: number,
  jump: number,
  chin: Point,
): Stance {
  const step = cos(2 * tau * phase)
  const strain = effort * step + 2 * jump
  const air =
    i === 2
      ? Math.min(
          1,
          effort * (0.47 + 0.26 * sin(tau * phase) + 0.27 * cos(2 * tau * phase)) + jump * 0.72,
        )
      : 0
  const tilt = [-0.08, 0.015, 0.045, -0.15, -0.32][i] + [0.042, 0.01, 0.084, 0.1, -0.1][i] * strain
  const rise =
    [91, 114, 104, 102, 105][i] - [4, 1, 3, 6, 5][i] * step - [9, 5, -6, 11, 9][i] * jump + air * 61
  const hip: Point = [x + (i === 4 ? -22 * strain : 3 * sin(tau * phase)) * s, y - rise * s]
  if (i === 0) {
    hip[0] = mix(hip[0], chin[0] - s * (88 * tilt - 6), effort)
    hip[1] = mix(hip[1], chin[1] + 130 * s, effort)
  }
  if (i === 2)
    feet = feet.map(([u, v], k) => [
      mix(u, x + (k ? 21 : -21) * s, air),
      mix(v, hip[1] + 93 * s, air),
    ])
  const [u, v] = hip
  const hand: Point = [
    u + [-77, 81, -51, -76, -92][i] * s,
    v - ([64, 49, 118, 47, 56][i] + [4, 3, 12, 9, 5][i] * strain) * s,
  ]
  if (i === 2) hand[1] = Math.max(top[1] + 29 * s, hand[1])
  if (i === 3) hand[1] = Math.max(top[1] + 38 * s, hand[1])
  const bend = ([-7, 16, 8, 8, -15][i] + [2, 4, -5, 4, 3][i] * strain) * (0.29 + effort) * s
  const pole: Pole = { top, bottom: hand, bend }
  const poles = [pole]
  // The veteran takes a shaft in each hand.
  if (i === 3)
    poles.push({
      top: other,
      bottom: [u + 61 * s, Math.max(other[1] + 32 * s, v - (60 - 8 * strain) * s)],
      bend: -bend,
    })
  const distance = Math.hypot(top[0] - hand[0], top[1] - hand[1])
  const grips = [i === 3 ? 1 : Math.max(0.08, 1 - ([31, 77, 28, 0, 45][i] * s) / distance), 1]
  const hands = [poleAt(poles.at(-1)!, grips[0]), hand]
  return {
    i,
    x,
    y,
    s,
    phase,
    feet,
    hip,
    tilt,
    nod: [-0.08, 0.02, 0.06, -0.05, 0.18][i] + strain * 0.07,
    face: -1,
    width: [0.96, 1.13, 0.73, 0.89, 0.79][i],
    head: i,
    look: -1,
    poles,
    hands,
    grips,
    effort,
    wave: false,
    air,
  }
}

export function legs(
  put: Stamp,
  feet: Point[],
  hip: Point,
  s: number,
  face: number,
  phase: number,
  spread: number,
  air = 0,
  drum = false,
  straight = false,
) {
  for (let i = 1; i >= 0; i--) {
    const pelvis: Point = [hip[0] + (i ? spread : -spread) * s, hip[1] + 6 * s]
    const sole = feet[i],
      ankle: Point = [sole[0], sole[1] - 10 * s]
    const knee = joint(pelvis, ankle, (drum ? 64 : straight ? 42 : 47) * s, -face)
    limb(put, drum ? 'stripe' : 'thigh', pelvis, knee, s)
    limb(put, drum ? 'boot' : 'calf', knee, ankle, s)
    const step = Math.max(0, 2 * ((phase + (1 - i) * 0.5) % 1) - 1)
    const pitch = face * 0.36 * sin(tau * step) * sin(Math.PI * step) - air * 0.93
    const scale = s * (drum ? 1.23 : 1)
    put('shoe', ...sole, -face * scale, pitch, scale)
  }
}
export function actor(put: Stamp, c: Stance) {
  const {
    i,
    s,
    hip: [x, y],
    phase,
    face,
    look,
    tilt,
    nod,
    width,
    air,
    hands,
  } = c
  const shoulder: Point = [x + 65 * s * tilt, y - 64 * s]
  function arm(k: number) {
    const side = i === 1 ? 1 : face
    const a: Point = [shoulder[0] + (k ? side : -side) * 17 * s, shoulder[1] + k * 4 * s]
    const hand = hands[k]
    const elbow = joint(a, hand, (i === 2 ? 38 : 43) * s, i === 1 || (!k && i === 3) ? 1 : face)
    if (!k && c.shoulderRest) {
      elbow[0] = mix(elbow[0], x - 58 * s, c.shoulderRest)
      elbow[1] = mix(elbow[1], y - 75 * s, c.shoulderRest)
    }
    limb(put, c.costume === undefined ? 'sleeve' : 'arm', a, elbow, s * 0.92)
    limb(put, 'arm', elbow, hand, s)
  }
  legs(put, c.feet, c.hip, s, face, phase, width * 18, air, false, i === 1)
  arm(0)
  put('shorts', x, y, width * s, tilt * 0.32, s)
  put(
    c.costume === undefined ? 'shirt' + (i % 3) : 'coat' + c.costume,
    x,
    y,
    -face * width * s,
    tilt,
    s,
  )
  const hx = x + (88 * tilt + look * 6) * s,
    hy = y - 84 * s
  const size = s * (i === 4 ? 1.27 : 1)
  put('face' + c.head, hx, hy, -look * size, tilt + nod, size)
  arm(1)
  hands.forEach((p, k) => {
    const wave = c.wave && !k
    put(wave ? 'wave' : 'hand', ...p, s, wave ? 0.5 * sin(phase * tau * 2) : -0.25)
  })
  if (c.effort > 0.4 && i < 5) {
    const k = (phase * 2 + i * 0.17) % 1
    put(
      'drop',
      hx + (33 + 37 * k) * s,
      hy + (-38 - 32 * k + 33 * k * k) * s,
      s * sin(Math.PI * k),
      -1,
    )
  }
}
