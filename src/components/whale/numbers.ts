// One pair of overlapping jobs starts on a beat. Both must finish before
// the next pair starts. These are the town's costs, not browser timings.
export const hz = 60,
  budget = 1000 / hz,
  limit = 1.5
export const triangles = { original: 1_200_000, near: 60_000, far: 3000 }
export const squares = (ratio: number) => 390 * 844 * ratio ** 2
export const coats = (ratio: number, veils: number) => squares(ratio) * (1.5 + 0.5 * veils)
export const cpu = (calls: number) => 2 + 0.04 * calls
export const gpu = (faces: number, ratio: number, veils: number) =>
  1 + (7 * faces + 3 * coats(ratio, veils)) / 1e6
export const interval = (caller: number, crew: number) =>
  Math.ceil(Math.max(caller, crew) / budget - 1e-9)
export const caller = cpu(560),
  crew = gpu(triangles.original, 3, 4),
  small = gpu(triangles.original, 1, 4),
  repaired = gpu(triangles.near, limit, 4)
export const slow = interval(caller, crew),
  quick = interval(caller, small)
export const ms = (n: number) => n.toFixed(1)
export const million = (n: number) => ms(n / 1e6)
export const count = (n: number) => n.toLocaleString('en-US')

const rgbaBytes = 4
const mib = 2 ** 20
// Include every mip down to 1 x 1. ASTC 4 x 4 has a whole block
// even at the smallest two levels.
export function memory(side: number, block = 1) {
  let bytes = 0
  for (let n = side; n >= 1; n = Math.floor(n / 2))
    bytes += Math.ceil(n / block) ** 2 * (block === 1 ? rgbaBytes : 16)
  return bytes / mib
}
const side = 4096
const base = side ** 2 * rgbaBytes / mib
const rgba = memory(side)
export const texture = {
  side,
  download: 1500000 / mib,
  bytes: rgbaBytes,
  base,
  mipmaps: rgba - base,
  rgba,
  astc: memory(side, 4),
}

// Six exposures span one wave. A missed exposure repeats all of the
// last pose, including the fluke, the laundry and both veils.
export function photo(index: number, every: number) {
  const pose = Math.floor(index / every) * every
  // Sample the two held poses at opposite extremes. For three poses
  // shift half an exposure so the middle one sits halfway up the window.
  const start = every === quick ? 1 : 1.5
  return (((((pose % 6) + 6) % 6) + start) * 5) / 6
}
