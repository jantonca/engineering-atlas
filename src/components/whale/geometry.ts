export type Point = [number, number]
export type Pole = { top: Point; bottom: Point; bend: number }
export type Stamp = (
  name: string,
  x: number,
  y: number,
  s: number,
  angle?: number,
  sy?: number,
  cx?: number,
  cy?: number,
) => void
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export function smooth(x: number) {
  const u = clamp(x)
  return u * u * (3 - 2 * u)
}
export const mix = (a: number, b: number, k: number) => a * (1 - k) + b * k
export const tau = Math.PI * 2
export function poleAt(p: Pole, k: number): Point {
  return [mix(p.top[0], p.bottom[0], k) + 4 * k * (1 - k) * p.bend, mix(p.top[1], p.bottom[1], k)]
}

// Two bones, with the same planted foot or grip as the pole solver.
export function joint(a: Point, b: Point, length: number, side: number): Point {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    d = Math.hypot(dx, dy)
  const q = length * length - d * d * 0.25
  const k = (side * Math.sqrt(Math.max(0, q))) / Math.max(1, d)
  return [(a[0] + b[0]) * 0.5 - dy * k, (a[1] + b[1]) * 0.5 + dx * k]
}
export function limb(put: Stamp, name: string, a: Point, b: Point, width: number) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1]
  put(name, ...a, width, Math.atan2(-dx, dy), Math.hypot(dx, dy) / 49)
}
