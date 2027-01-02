import { clamp, smooth, mix, tau, type Point } from './geometry.ts'
import { beat, drop as buttonDrop, type State } from './play.ts'
const { sin, cos } = Math
export type Body = ReturnType<typeof whale>
// Rest points are in the pattern maker's coordinates. The first five
// are the deep gathers which will still be held up at the end.
export const sockets: Point[] = [
  [192, 601],
  [506, 557],
  [895, 544],
  [1047, 534],
  [1269, 438],
  [126, 529],
  [143, 560],
  [163, 559],
  [219, 620],
  [250, 650],
  [287, 612],
  [323, 589],
  [358, 678],
  [398, 661],
  [430, 620],
  [458, 626],
  [517, 643],
  [544, 475],
  [567, 665],
  [597, 550],
  [617, 673],
  [651, 519],
  [678, 663],
  [713, 500],
  [743, 616],
  [775, 465],
  [807, 646],
  [831, 526],
  [886, 607],
  [915, 505],
  [947, 622],
  [980, 610],
  [1047, 455],
  [1081, 492],
  [1111, 512],
  [1139, 536],
  [1170, 426],
  [1202, 546],
  [1270, 439],
  [1281, 385],
]
export const steepSockets: Point[] = [
  [112, 457],
  [432, 597],
  [888, 604],
  [962, 626],
  [1124, 528],
  ...sockets.slice(5),
]
// A travelling bend. Integrate the tangent to keep the same length
// through the crest. Near the spine each section turns as a unit.
export function whale(state: State, hill: boolean) {
  const { swim, weight, sewn, quiet } = state
  const phase = (swim * tau) / 5 + 0.19
  const power = 1 - 0.65 * quiet
  const pattern = hill ? steepSockets : sockets
  const offset = (hill ? 103 : 88) * weight
  // The stiff nose pitches about the point where the chin lands. Keep
  // the barnacles on it rigid while the fabric behind the eye flexes.
  const pitch = 0.053 * power * sin(phase - 0.76)
  const chinY = 633 + 55 * weight + 17 * power * (1 - weight) * sin(phase) + (sewn ? buttonDrop : 0)
  const N = 64,
    step = 1310 / N,
    rows: { x: number; y: number; axis: number; lift: number; rise: number; tilt: number }[] = []
  let shorten = 0,
    last = 0
  for (let i = 0; i <= N; i++) {
    const x = 76 + i * step,
      u = Math.max(0, (x - 85) / 1255)
    const theta = phase - 6.35 * u ** 1.09
    const bow = sin(Math.PI * u) ** 2
    const amplitude = hill ? 29 + 45 * bow + 76 * u ** 4 : 16 + 27 * bow + 42 * u ** 4
    const lift = power * amplitude * sin(theta)
    if (i) shorten += step * 1.18 - Math.sqrt((step * 1.18) ** 2 - (lift - last) ** 2)
    last = lift
    const axis = 452 - 197 * u ** 4
    const rise = -6 * cos(theta * 2 + 0.62) - 6 * sin((tau * swim) / beat - 5 * u)
    const tail = smooth((x - 831) / 503)
    const bx = hill ? 0.456 * x + 0.55 * axis - 172 : 38 + 1.193 * x
    const by = hill
      ? 923 - 0.617 * x + 0.722 * axis + 214 * tail
      : 0.85 * axis + 36 + (39 - 28 * quiet) * tail
    rows.push({
      x:
        bx + (hill ? (0.26 - 0.19 * tail) * lift - 0.51 * shorten : 9 * sin(phase - 0.9) - shorten),
      y:
        by +
        lift * (hill ? 0.74 : 1) +
        offset * (1 - 0.96 * tail) +
        rise * 0.35 +
        (sewn ? buttonDrop : 0),
      tilt: 0,
      axis,
      lift,
      rise,
    })
  }
  for (let i = 0; i <= N; i++) {
    const a = rows[Math.max(0, i - 1)],
      b = rows[Math.min(N, i + 1)]
    rows[i].tilt = (b.lift - a.lift) / (step * (i === 0 || i === N ? 1 : 2))
  }
  function column(i: number, y: number): Point {
    const row = rows[i],
      x = 76 + step * i,
      d = y - row.axis
    const lower = clamp((y - 488) / 242)
    // Fabric immediately above the ferrule leads its neighbours.
    let pocket = 0,
      push = 0
    if (lower > 0) {
      for (let k = 0; k < 5; k++) {
        const dist = Math.abs(x - pattern[k][0])
        if (dist < 200) {
          const pull = smooth(1 - dist / 200)
          pocket = Math.max(pocket, pull)
          push +=
            smooth(1 - dist / 58) * sin((tau * swim) / beat - (5 * pattern[k][0]) / 1340 + 0.78)
        }
      }
    }
    const bag = hill ? 53 : 65 + 12 * smooth(1 - Math.abs(x - 667) / 181)
    const slack = lower * lower * ((weight * bag - 21) * (1 - pocket) - weight * pocket * 28)
    const sag = slack + lower * (row.rise - 18 * push * (1 - weight))
    const turn = row.tilt * d
    if (hill) {
      const contact = weight * smooth((y - 466) / 90) * smooth(1 - Math.abs(x - 137) / 101)
      const limit = 1281 + (sewn ? buttonDrop : 0) + (y - 579) * 0.82
      return [
        row.x + 0.55 * d - 0.22 * turn,
        mix(row.y + 0.722 * d - 0.2 * turn + sag, limit, contact),
      ]
    }
    const flex = smooth((x - 350) / 300)
    const dx = 1.08 * (x - 300)
    const dy = y - 687
    const arch = smooth((x - 340) / 451) * smooth((1300 - x) / 310) * smooth((571 - y) / 352)
    return [
      mix(396 + cos(pitch) * dx - sin(pitch) * dy, row.x - 0.43 * turn, flex),
      mix(
        chinY + sin(pitch) * dx + cos(pitch) * dy,
        row.y + 0.85 * d + sag - arch * weight * (84 + 0.35 * row.lift),
        flex,
      ),
    ]
  }
  // Sample the exact triangle which carries a socket or an accessory.
  function point(x: number, y: number): Point {
    const u = (x - 76) / step,
      v = (y - 150) / 20
    const i = Math.floor(u),
      j = Math.floor(v),
      a = u - i,
      b = v - j
    const A = column(i, 150 + j * 20),
      B = column(i + 1, 170 + j * 20)
    const C = a > b ? column(i + 1, 150 + j * 20) : column(i, 170 + j * 20)
    const lo = Math.min(a, b),
      hi = Math.max(a, b)
    return [0, 1].map((k) => A[k] * (1 - hi) + B[k] * lo + C[k] * (hi - lo)) as Point
  }
  const tailAt = point(1322, 256),
    finAt = point(768, hill ? 479 : 457),
    farAt = point(501, 569)
  const wave = phase - 6.35
  const angle = (hill ? 0 : -0.095) + power * 0.11 * sin(wave - 0.95)
  function tail(x: number, y: number): Point {
    const u = x - 1322,
      v = y - 256
    const dx = u * (hill ? 0.78 : 1.02),
      dy = v * (hill ? 0.77 : 1.04)
    return [
      tailAt[0] + cos(angle) * dx - sin(angle) * dy,
      tailAt[1] + sin(angle) * dx + cos(angle) * dy,
    ]
  }
  function fin(x: number, y: number, veil = 0): Point {
    const u = (x - 768) / 628
    const trailing = clamp((y - 493 + 57 * u ** 3) / 141)
    const a = phase - 4.32 - 2.45 * u - veil * 0.74 * trailing
    const bend = power * sin(a) * u * (hill ? 86 : 114)
    const dx = x - 768,
      dy = y - 479
    const ripple = power * veil * trailing * (14 * cos(a + 13 * u) + 9 * sin(phase * 2 - 9 * u))
    const stretch = dx - 27 * u * sin(a) ** 2 + ripple * 0.54
    return hill
      ? [
          finAt[0] + 0.415 * stretch + 0.52 * dy + 0.31 * bend + ripple,
          finAt[1] -
            0.509 * stretch +
            0.71 * dy +
            bend * 0.83 +
            ripple +
            39 * u ** 3 * smooth((-bend + 30) / 80),
        ]
      : [
          finAt[0] + 1.08 * stretch - 0.18 * dy * sin(a),
          // Carry the tip below the tail stock even at the highest upstroke.
          mix(finAt[1] + bend - 24 * weight, tailAt[1] + 183 + bend * 0.29, smooth(u)) +
            0.92 * dy +
            ripple,
        ]
  }
  function far(x: number, y: number): Point {
    const dx = x - 501,
      dy = y - 569
    const swing = (x - 501) * 0.14 * sin(phase - 2.1 + dx * 0.003)
    return hill
      ? [farAt[0] + 0.44 * dx + 0.43 * dy, farAt[1] - 0.45 * dx + 0.68 * dy + swing]
      : [farAt[0] + 1.05 * dx, farAt[1] + dy * 0.94 + swing]
  }
  return {
    phase,
    column,
    point,
    tail,
    fin,
    far,
    chin: hill ? point(137, 576) : point(300, 687),
    second: point(1156, 511),
    anchors: pattern.map(([x, y]) => point(x, y)),
  }
}
