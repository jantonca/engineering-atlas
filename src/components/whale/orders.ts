import { directions } from './acts.ts'
import { child, post, square, worker } from './waterfront.ts'
import { person, type View } from './town.ts'
import { smooth, mix, type Point } from './geometry.ts'
import shape from './plates/fish.json' with { type: 'json' }
import { legs } from './actors.ts'

function stall({ b, phone, w, h, t }: View, turn: number, hat: number) {
  const k = phone ? 0.46 : 0.698
  const x = w - (phone ? 46 : 115),
    y = h - (phone ? 21 : 16)
  b.group(x, y, k, () => {
    b.sprite('shadow', 14, 0, 1.87)
    legs(
      b.sprite,
      [
        [-33, 0],
        [28, 0],
      ],
      [1, -122],
      1.29,
      -1,
      0,
      14,
    )
    b.crop('tailor', 0, 0, 1, 183 / 287, -67, -276, 170, 183)
    b.sprite('smile', -41, -247, 1, 0.17, 1, 666, 370)
    b.sprite('arms', -26, -220, 1.1, 0.39, 1, 681, 397)
    const cx = -174,
      cy = -274 + 6 * Math.sin(t * 4)
    b.sprite('bonnet', cx, cy, 5.25 * Math.cos(hat * Math.PI), -0.1 * Math.sin(t * 5), 5.25)
    if (turn > 0.5 && hat < 1) b.sprite('hit', cx - 63, cy - 40, 0.61)
  })
}

export function orders(v: View) {
  const { b, w, h, t, step, p, phone } = v
  const { sequential, move, finished, turn, hat, handoff, answer } = directions(step, p)
  const road = phone ? h * 0.525 : h * 0.652
  square(v, road)
  const small = step === 2 || step === 3
  const k = phone ? 0.496 : Math.min(0.806, (h - 156) / 455)
  const x = (phone ? -0.8 : 324) + (step === 2 ? (phone ? -3 : -57) : 0)
  const y = phone ? road - 501 * k - 8 : 13 - 74 * k
  const wide = phone ? k : k * (step === 2 ? 1.06 : 1.21)
  const feet = phone ? road + 74 : h - 88
  const actors = [4, 2, 0, 3, 1].map((id, j) => {
    const s = phone ? 0.33 + j * 0.008 : 0.49 + j * 0.011
    const X = (phone ? 121 : 457) + j * (phone ? 56 : 112)
    const Y = feet + Math.sin(j * 7) * 9
    return { id, x: X, y: Y, s }
  })
  // Keep the strings behind the paper. Only a selection is dark enough to see.
  b.opacity(0.22)
  for (let i = 0; i < 500; i += 6) {
    const actor = actors[Math.floor(i / 100)]
    const f = shape[i],
      phase = sequential ? smooth((move - i / 500) / 0.045 + 1) : move
    b.line(
      'rope',
      [actor.x - 45 * actor.s, actor.y - 246 * actor.s],
      [x + wide * mix(f[4], f[0], phase), y + k * mix(f[5], f[1], phase)],
      phone ? 0.52 : 0.7,
    )
  }
  b.opacity()
  b.group(x, y, wide, () => b.fish(t, move, sequential, 0, step === 2 ? -1 - turn : turn), k)
  for (const a of actors) {
    const { id, x, y, s } = a
    const top: Point = [-45 + 4 * Math.sin(t * 6 + x), -244]
    b.group(x, y, s, () => {
      b.line('rope', top, [-46, -47], 5)
      b.sprite('socket', ...top, 0.6)
      person(
        b,
        id,
        0,
        0,
        1,
        [
          [-45, -177],
          [-45, -133],
        ],
        {
          look: -1,
          face: -1,
          tilt: -0.074,
          nod: 0.24 + Math.sin(t * 5 + x) * 0.06,
          effort: sequential ? 1 : 0,
          phase: t + x,
        },
      )
    })
  }
  const u = phone ? 102 : 225,
    ground = h - (phone ? 59 : 66)
  const c = phone ? 0.682 : Math.min(1.15, h / 406)
  if (step === 3 && handoff > 0) {
    const X = phone ? 26 : 46,
      Y = phone ? road * 0.7 : road * 0.71
    b.group(X, Y, phone ? 0.342 : 0.536, () => worker(v, 0, 0, 1, handoff))
    if (handoff < 1)
      b.sprite('note', mix(u + 36, X + 24, handoff), mix(ground - 108, Y - 105, handoff), 1, -0.5)
  }
  child(v, phone ? 25 : 68, ground - 10, phone ? 0.44 : 0.76, answer)
  const calm =
    step === 0
      ? 1 - smooth((p - 0.06) / 0.47)
      : step === 1
        ? smooth((p - 0.09) / 0.17)
        : step === 2
          ? 1 - hat * (1 - smooth((p - 0.85) / 0.11))
          : handoff
  post(v, u, ground, c, answer, step === 0 ? 1 : step === 3 ? 1 - handoff : 0, calm)
  if (step === 2) stall(v, turn, hat)
  if (!small) {
    const px = phone ? 239 : 950,
      py = h - (phone ? 103 : 142)
    const size = phone ? 0.159 : 0.245
    b.line('rope', [px - 5, py + 4], [w + 245, py - 35], 1.85)
    b.sprite('catch' + Number(finished), px, py, size, -0.068)
    b.sprite('peg', px + 28, py, phone ? 0.6 : 0.86)
    if (finished) b.sprite('spark', px + 26, py + 30, 0.57 + 0.12 * Math.sin(5 * t))
  }
}
