import { smooth, clamp } from './geometry.ts'
import { cpu } from './numbers.ts'

export const fish = 500
export const calls = { separate: 560, together: 560 - fish + 1 }
export const shortList = cpu(calls.together)

// The camera gets only a finished picture. A partial string of orders
// can change the puppets on the street but never the print on the line.
export function directions(step: number, p: number) {
  const sequential = step === 0
  const progress = sequential ? clamp(p / 0.78) : smooth((p - 0.21) / 0.39)
  const move = step < 2 ? progress : 1
  const handoff = step === 3 ? smooth((p - 0.17) / 0.36) : 0
  return {
    sequential,
    move,
    finished: move === 1,
    issued: sequential ? Math.floor(move * fish) : Number(move === 1),
    turn: step === 2 ? smooth((p - 0.1) / 0.21) : 0,
    hat: step === 2 ? smooth((p - 0.68) / 0.17) : 0,
    handoff,
    answer: step === 3 ? smooth((p - 0.44) / 0.28) : 0,
  }
}

// Include every mip down to 1 x 1. ASTC 4 x 4 has a whole block
// even at the smallest two levels.
export function memory(side: number, block = 1) {
  let bytes = 0
  for (let n = side; n >= 1; n = Math.floor(n / 2))
    bytes += Math.ceil(n / block) ** 2 * (block === 1 ? 4 : 16)
  return bytes / 2 ** 20
}
export const texture = {
  side: 4096,
  download: 1500000 / 2 ** 20,
  rgba: memory(4096),
  astc: memory(4096, 4),
}
export function unpack(p: number) {
  return {
    land: smooth(p / 0.54),
    open: smooth((p - 0.08) / 0.18),
    spill: smooth((p - 0.18) / 0.48),
    carry: smooth(p / 0.42),
    stitch: smooth((p - 0.38) / 0.43),
    throwBag: smooth(p / 0.24),
    pop: smooth((p - 0.23) / 0.17),
    replace: smooth((p - 0.57) / 0.22),
  }
}

export const lights = 20000
export function harbourTime(step: number, p: number, t: number) {
  const lost = step === 3 ? smooth((p - 0.1) / 0.24) - smooth((p - 0.68) / 0.24) : 0
  const instant = step === 0 ? Math.floor(t * 2) / 2 : t
  return {
    instant,
    lost,
    takeSeat: step === 1 ? smooth((p - 0.06) / 0.32) : 0,
    phones: [0, 0.17, 0.34].map((a) => smooth((p - a) / 0.27)),
    keepsake: step === 3 ? smooth((p - 0.25) / 0.15) - smooth((p - 0.64) / 0.21) : 0,
  }
}
