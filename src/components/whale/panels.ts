import data from './plates/panels.json' with { type: 'json' }
import type { Body } from './whale.ts'
import type { Point } from './geometry.ts'

export const panelCount = (level: 'simple' | 'fine') =>
  data.body[level].length + data.fin[level].length + data.tail[level].length
export const corner = data.body.points.findIndex(([x, y]) => x === 576.47 && y === 441.62)
export function bend(
  body: Body,
  part: keyof typeof data,
  simple: boolean,
  lift: number,
  light: number,
) {
  const cloth = data[part],
    faces = simple ? cloth.simple : cloth.fine
  const positions = cloth.points.map(([x, y], i): Point => {
    if (part === 'fin') return body.fin(x, y)
    if (part === 'tail') return body.tail(x, y)
    const point = body.point(x, y)
    if (!simple && i === corner) point[1] -= lift
    return point
  })
  const glow = cloth.points.map(([x, y]) => 1 + 0.2 * Math.cos(light + x / 79 + y / 133))
  return { points: cloth.points, faces, positions, glow }
}
