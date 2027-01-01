import { lead, type Stance } from './actors.ts'
import { clamp, mix, poleAt, smooth, tau, type Point, type Pole } from './geometry.ts'
import { park, type State } from './play.ts'
import type { Body } from './whale.ts'
const { sin, cos } = Math
export type Mark = [number, number, number]
export type Carrier = Stance & { age: number; light: number }
const street: Mark[] = [
  [401, 922, 1.12],
  [674, 944, 1.18],
  [1193, 898, 0.98],
  [1415, 894, 1.09],
  [1691, 865, 0.98],
]
const slope: Mark[] = [
  [209, 1503, 0.93],
  [321, 1521, 1],
  [592, 1414, 0.79],
  [673, 1369, 0.78],
  [723, 1198, 0.59],
]

// Passers-by leave gaps around the principals. Offsets are local to a
// knot of seven, with the shortest children in the sunny front rank.
const lanes = [
  [0, 0, 0.89],
  [47, -38, 1.08],
  [84, 58, 0.86],
  [122, -26, 1],
  [173, 46, 1.08],
  [222, -45, 0.88],
  [244, 20, 1.08],
]
function mark(j: number, hill: boolean): Mark {
  const group = Math.floor(j / 7)
  const [dx, dy, k] = lanes[((j % 7) + group * 3) % 7]
  const x = hill
    ? [102, 223, 358, 489, 610][group] + dx * 0.375
    : [223, 506, 882, 1204, 1556][group] + dx
  const y = hill ? 1485 - x * 0.43 + dy * 0.78 : 802 + dy + sin(3 * j) * 17 - group * 9
  return [x, y, k * (hill ? 0.61 - group * 0.025 : 0.81 - group * 0.018)]
}
function wall(j: number, hill: boolean): Mark {
  const group = Math.floor(j / 7),
    k = j % 7
  const x = hill
    ? [9, 58, 370, 659, 710][group] + k * 6
    : [36, 115, 896, 1801, 1883][group] + k * 11
  const y = hill ? [1430, 1407, 1264, 1144, 1131][group] : [862, 830, 790, 794, 823][group]
  return [x, y + (k % 3) * 3, hill ? 0.51 : 0.79]
}
export function feet(
  [x, y, s]: Mark,
  phase: number,
  hill: boolean,
  spread: number,
  drum = false,
): Point[] {
  const speed = hill ? 66 : 109
  return [0, 1].map((k) => {
    const age = (phase + 0.5 * (1 - k)) % 1
    const swing = clamp(2 * age - 1)
    const dx = speed * (age - 0.25 - smooth(swing))
    const lift = (drum ? 39 : 19) * sin(Math.PI * swing) ** 2
    return [x + dx + (k ? spread : -spread) * s, y - (lift + 4 * k) * s - (hill ? dx * 0.26 : 0)]
  })
}
// A carrier needs a spot on the road, a place to leave the pole and
// a point on the cloth. The opening's lanes are only one arrangement.
export function carrier(
  j: number,
  start: Mark,
  rack: Mark,
  top: Point,
  age: number,
  hill: boolean,
  state: Pick<State, 't' | 'weight' | 'returning'>,
): Carrier {
  const { t, weight, returning } = state
  const [u, v, size] = start
  const [a, b, f] = rack
  // Two linger at opposite edges, one waving and one looking back.
  if (age > park && (j === 2 || j === 31)) age = park + (age - park) * 0.43
  const side = a < u ? -1 : 1
  const progress = smooth(age / park),
    away = smooth((age - park) / 0.43)
  // The middle lane disappears up the street behind the belly. The
  // others cross the edge of the picture on solid ground.
  const middle = j >= 14 && j < 21
  const s = mix(size, f, progress) * (1 - (middle ? 0.59 : 0.15) * away)
  const edge = hill ? (side < 0 ? -340 : 1120) : side < 0 ? -80 : 2080
  const x = mix(mix(u, a - side * f * 53, progress), middle ? a : edge, away)
  const streetY = b + 14
  const exitY = middle ? b - 250 : streetY + (hill ? Math.abs(edge - a) * 0.31 : 0)
  const y = mix(mix(v, streetY, progress), exitY, away)
  const face = age > 0.06 ? (returning ? -side : side) : -1
  const phase =
    t + 0.042 * sin(j * 143) + (j % 2 ? 1 : 0.5) + (j === 9 ? 0.31 * (1 - smooth(t - 2)) : 0)
  const pump = cos(tau * phase * 2 + j * 0.43)
  const hip: Point = [x + 6 * s * sin(tau * phase), y - (102 - 6 * pump - 9 * progress) * s]
  const turn = mix(-1, side, smooth(age / 0.25))
  const hand: Point = [
    x + turn * s * (55 + (j % 4) * 5),
    hip[1] - (44 + 11 * sin(j * 128) + pump * 7) * s,
  ]
  // Lower the grip if a trough arrives overhead. Carry the foot of
  // the pole beside its owner until it reaches the wall.
  hand[1] = Math.max(hand[1], top[1] + 16 * s)
  const bottom: Point =
    age >= park
      ? [a, b]
      : [mix(hand[0], x + side * f * 53, progress), mix(hand[1], y - 14, progress)]
  const off = smooth(age / 0.32)
  const pole: Pole = {
    top: [
      mix(top[0], bottom[0] + f * mix(turn * 21, 23 + (j % 7) * 2, progress), off),
      mix(top[1], bottom[1] - f * (223 + ((j * 17) % 50)), off),
    ],
    bottom,
    bend: -(8 + weight * 27 + 5 * pump) * s * (1 - off),
  }
  const lower = 1 - 0.46 * progress
  const sep = Math.hypot(pole.top[0] - bottom[0], pole.top[1] - bottom[1])
  const grips = [Math.max(0.03, lower - ((33 + (j % 4) * 6) * s) / sep), lower]
  // A short, bowed shaft can put the upper hand beyond arm's reach.
  // Slide it down the same curve until the elbow can bend again.
  for (let pass = 0; pass < 5; pass++) {
    const [gx, gy] = poleAt(pole, grips[0])
    if (Math.hypot(gx - hip[0], gy - hip[1] + 64 * s) <= 106 * s) break
    grips[0] = mix(grips[0], lower, 0.32)
  }
  const wave = age > park && !returning && (j === 2 || j === 28 || j === 34)
  const hands = grips.map((g, k): Point => {
    const [X, Y] = poleAt(pole, g)
    const lift = wave && !k
    const reach = smooth((age - park) / 0.12)
    return [
      mix(
        X,
        x +
          s *
            (lift ? face * (52 + 22 * sin(tau * phase * 2)) : (k ? -1 : 1) * 43 * cos(phase * tau)),
        reach,
      ),
      mix(Y, hip[1] + s * (lift ? -153 : 10), reach),
    ]
  })
  const tilt = 0.07 * face + 0.054 * sin(tau * phase)
  const talk = j === 7 || j === 8
  const look = age > park && !returning && j % 3 === 1 ? -face : age < 0 && j === 7 ? 1 : face
  const nod = j === 23 ? 0.71 : talk ? 0.14 * sin(tau * t * 2) : 0.07 * pump
  return {
    i: j + 5,
    x,
    y,
    s,
    phase,
    feet: feet([x, y, s], phase, hill, 12),
    hip,
    tilt,
    nod,
    face,
    width: 0.72 + ((j * 7) % 9) * 0.047,
    head: 5 + ((j * 7) % 12),
    look,
    poles: [pole],
    hands,
    grips,
    effort: weight,
    wave,
    air: 0,
    age,
    light: clamp(0.82 + (v - (hill ? 1485 - u * 0.43 : 790)) * 0.003 + 0.11 * progress),
  }
}

export function frontShoe(distance: number) {
  const mark = street[0]
  return feet(mark, distance / 109 + 0.6, false, 42)[0][0] - 35 * mark[2]
}

export function crew(state: State, body: Body, hill: boolean, distance?: number): Carrier[] {
  // On the slabs, footfalls follow distance instead of elapsed time.
  const pace = distance === undefined ? state.t : distance / 109
  const main = (hill ? slope : street).map(([x, y, s], i) => {
    const phase = pace + [0.6, 0.04, 0.45, 0.11, 0.32][i]
    const soles = feet([x, y, s], phase, hill, [42, 21, 17, 46, 46][i])
    const actor = lead(
      i,
      x,
      y,
      s,
      phase,
      soles,
      body.anchors[i],
      body.second,
      state.weight,
      state.jump,
      body.chin,
    )
    return { ...actor, age: -1, light: 1 }
  })
  const others = state.exits.map((age, j) =>
    carrier(j, mark(j, hill), wall(j, hill), body.anchors[j + 5], age, hill, state),
  )
  return [...main, ...others]
}
