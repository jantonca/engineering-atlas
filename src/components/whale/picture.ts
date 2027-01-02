import type { Brush } from './batch.ts'
import { drummer, designer, seam } from './cast.ts'
import { street, confetti } from './street.ts'
import { crew } from './crew.ts'
import { actor } from './actors.ts'
import { park, type State } from './play.ts'
import { whale, type Body } from './whale.ts'
import { poleAt, type Point } from './geometry.ts'
const { sin, cos } = Math
export function puppet({ mesh, sprite }: Brush, body: Body, hill: boolean) {
  mesh('far', 21, 5, body.far)
  mesh('fluke', 23, 12, body.tail)
  mesh('body', 64, 32, (_, y, i) => body.column(i, y), sin(body.phase))
  for (let i = 0; i < body.anchors.length; i++) {
    sprite(
      'socket',
      ...body.anchors[i],
      (i < 5 ? 1.13 : 0.72) * (hill ? 0.77 : 1),
      hill ? -0.29 : -0.1,
    )
  }
  const gleams: Point[] = [
    [217, 382],
    [489, 375],
    [895, 316],
    [958, 355],
    [1085, 339],
    [289, 426],
  ]
  for (let j = 0; j < gleams.length; j++) {
    const k = Math.max(0, cos(body.phase * 2 - 1.11 * j)) ** 19
    if (k > 0.01) sprite('spark', ...body.point(...gleams[j]), k * 0.79, 0.29)
  }
}
export function veils(
  { mesh, opacity, line }: Pick<Brush, 'mesh' | 'opacity' | 'line'>,
  body: Body,
  layers?: 1 | 4,
) {
  if (layers) {
    // Each game layer is the fabric from the washing line. Pin its top
    // edge under the fin and let the hems trail at different heights.
    opacity(0.96)
    for (let i = layers - 1; i >= 0; i--) {
      // A light stitched hem keeps a single veil visible against the lights.
      // The 333-unit print includes 11 units of margin before the fabric.
      const pins: Point[] = []
      const hem: Point[] = []
      for (let j = 0; j <= 20; j++) {
        const u = (-11 + (333 * j) / 20) / 283
        const seam = 493 + 52 * sin(u * Math.PI) - 56 * u ** 3
        const length = 198 + i * 24 + 16 * sin(u * 3 * Math.PI)
        const root = 813 + 518 * u
        const pin = body.fin(root, seam)
        const end = body.fin(root + 45 + 16 * i, seam + length, 1 + i / 3)
        // Cloth hangs from the fin even on its downstroke.
        pins.push(pin)
        hem.push([end[0], Math.max(pin[1] + length * 0.86, end[1])])
      }
      mesh('veil', 20, 8, (_, y, j) => {
        const drop = (y + 207) / 370
        const [x, top] = pins[j]
        return [x + (hem[j][0] - x) * drop, top + (hem[j][1] - top) * drop]
      })
      for (let j = 2; j < hem.length - 1; j++) line('gold', hem[j - 1], hem[j], 4)
    }
    opacity()
  } else {
    // The opening has two pairs of veils painted into its own sheet.
    mesh('tulle', 24, 9, (x, y) => body.fin(x, y, 2))
    mesh('lace', 30, 10, (x, y) => body.fin(x, y, 1))
  }
  mesh('near', 28, 10, (x, y) => body.fin(x, y), cos(body.phase))
}
export function picture(brush: Brush, state: State, hill: boolean) {
  brush.begin(hill ? 780 : 2000, hill ? 1630 : 1000)
  street(brush, state.t, hill)
  parade(brush, state, hill)
  brush.portrait(hill ? 111 : 163)
  drummer(brush, state.t, hill)
  brush.portrait()
  confetti(brush, state.t, hill)
  brush.flush()
}
export function parade(
  brush: Brush,
  state: State,
  hill: boolean,
  distance?: number,
  glance = 0,
  game?: { layers: 1 | 4; pulled: number },
) {
  const { sprite, spar, line, shade } = brush
  const body = whale(state, hill)
  const people = crew(state, body, hill, distance)
  // From the balcony, the caller is below and ahead of the crew.
  if (glance) for (const c of people) c.nod -= 0.48 * glance

  const belly = body.point(667, 760)
  if (hill) sprite('cast', 380, 1431, 0.61, -0.44, 0.7, 750, 853)
  else sprite('cast', belly[0], 865, 1.31, -0.02, 1, 750, 853)
  sprite('shade', belly[0], hill ? 1392 : 899, hill ? 1.8 : 4, hill ? -0.38 : -0.045, 1.28)
  const f = hill ? 0.52 : 0.86
  for (let i = 5; i < people.length; i += 7) {
    const first = people[i]
    if (first.age < park) continue
    if (hill && i < 19) {
      const [x, y] = first.poles[0].bottom
      sprite('shade', x + 28, y + 5, 0.47, -0.1, 0.34)
    }
    let last = first
    for (let j = i; j < i + 7 && people[j].age >= park; j++) {
      last = people[j]
      const pole = last.poles[0]
      sprite('shadow', ...pole.bottom, 0.21 * f, 0, 0.59 * f)
      spar(pole, f)
    }
    for (const k of [0.37, 0.78]) {
      const a = poleAt(first.poles[0], k),
        b = poleAt(last.poles[0], k)
      for (let j = 0; j < 4; j++)
        line('rope', [a[0] - 6 * f, a[1] + j * 3 * f], [b[0] + 6 * f, a[1] + j * 3 * f], 1.55 * f)
    }
  }
  const order = people.filter((c) => c.age < 1).sort((a, b) => a.y - b.y)
  for (const c of order) {
    for (const foot of c.feet) sprite('shadow', foot[0], c.y, 0.8 * c.s, 0, 0.57 * c.s)
    if (c.age >= park) {
      shade(c.light)
      actor(sprite, c)
      shade()
    }
  }
  puppet(brush, body, hill)
  sprite('socket', ...body.second, hill ? 0.81 : 1)
  for (const c of order) {
    if (c.i < 5 || c.age >= park) continue
    shade(c.light)
    spar(c.poles[0], 0.92 * c.s)
    actor(sprite, c)
  }
  shade()
  for (const c of order)
    if (c.i < 5) {
      for (const [j, pole] of c.poles.entries()) {
        spar(pole, 1.12 * c.s)
        // The visible end below the lower hand carries on down to a ferrule.
        const [x, y] = pole.bottom
        const foot = [64, -21, hill ? -14 : -51, j ? 39 : -38, 71][c.i] * c.s
        const tip: Point = [x + foot, c.y - (c.i === 0 ? 64 : 8) * c.s]
        const bow = [-4, 18, 12, j ? -13 : 14, -6][c.i] * (0.19 + state.weight)
        if (c.i !== 0) sprite('shadow', ...tip, 0.26 * c.s, 0, 0.48 * c.s)
        if (tip[1] > y) spar({ top: pole.bottom, bottom: tip, bend: bow * c.s }, 1.1 * c.s)
      }
    }
  veils(brush, body, game?.layers)
  if (game) {
    // Unpick the inner stitches. The silhouette never changes.
    for (let i = 0; i < 12 * (1 - game.pulled); i++) {
      const x = 224 + 81 * i
      line('gold', body.point(x, 337), body.point(x + 48, 458), 3.2)
      line('gold', body.point(x + 48, 458), body.point(x + 81, 337), 3.2)
    }
  }
  brush.portrait(seam(body, hill)[0])
  designer(brush, state, body, hill, game?.pulled)
  brush.portrait()
  for (const c of order)
    if (c.i < 5) {
      actor(sprite, c)
    }
}
