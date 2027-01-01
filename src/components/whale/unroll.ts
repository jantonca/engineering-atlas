import { bend } from './panels.ts'
import { panels } from './detail.ts'
import { mix, smooth, type Point } from './geometry.ts'
import type { Body } from './whale.ts'
import type { Brush } from './batch.ts'

// The fine cloth is a solid lining. Each coarse triangle hinges towards
// its right edge, leaving the lining exposed from nose to fluke.
export function unfold(b: Brush, body: Body, amount: number) {
  if (amount === 0) return panels(b, body, true)
  panels(b, body)
  if (amount === 1) return
  for (const part of ['body', 'tail', 'fin'] as const) {
    const { points, positions, faces, glow } = bend(body, part, true, 0, 0)
    for (const face of faces) {
      const [a, c, d] = [...face].sort((i, j) => positions[i][0] - positions[j][0])
      const centre = (positions[a][0] + positions[c][0] + positions[d][0]) / 3
      const angle = smooth((amount * 2120 - centre + 105) / 345)
      if (angle === 1) continue
      const fold: Point = [0, 0]
      for (const j of [0, 1])
        fold[j] = mix(positions[a][j], (positions[c][j] + positions[d][j]) / 2, angle)
      const triangle = [fold, positions[c], positions[d]]
      b.panels(
        'cloth' + part,
        [points[a], points[c], points[d]],
        triangle,
        [[0, 1, 2]],
        [glow[a] + angle * 0.92, glow[c], glow[d]],
      )
      for (let i = 0; i < 3; i++)
        b.line('gold', triangle[i], triangle[(i + 1) % 3], angle ? 5 : 2.9)
    }
  }
}
