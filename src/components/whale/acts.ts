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
    turn: step === 2 ? smooth((p - 0.21) / 0.28) : 0,
    hat: step === 2 ? smooth((p - 0.72) / 0.118) : 0,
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
    land: smooth(p / 0.35),
    leap: smooth((p - 0.22) / 0.22),
    approach: smooth((p - 0.39) / 0.35),
    toss: smooth((p - 0.54) / 0.3),
    open: smooth((p - 0.03) / 0.22),
    spill: smooth((p - 0.104) / 0.735),
    carry: smooth(p / 0.39),
    lower: smooth((p - 0.25) / 0.17),
    stack: smooth((p - 0.354) / 0.37),
    stitch: smooth((p - 0.537) / 0.315),
    throwBag: smooth(p / 0.263),
    pop: smooth((p - 0.28) / 0.116),
    replace: smooth((p - 0.512) / 0.327),
  }
}

export const lights = 20000
export function harbourTime(step: number, p: number, t: number) {
  const drop = step === 3 ? smooth((p - 0.162) / 0.308) : 0
  const back = step === 3 ? smooth((p - 0.827) / 0.171) : 0
  const flow = step === 0 ? 0 : step === 1 ? smooth((p - 0.06) / 0.76) : 1
  const clock = t + 2.8 * p
  const instant =
    step === 0 ? Math.floor(clock * 2) / 2 : step === 3 && p > 0.16 && p < 0.845 ? 0.45 : clock
  return {
    instant,
    back,
    drop,
    flow,
    walk: step === 3 ? smooth((p - 0.174) / 0.296) - smooth((p - 0.818) / 0.165) : 0,
    takeSeat: step === 1 ? smooth((p - 0.14) / 0.546) : 0,
    phones: [0.03, 0.239, 0.482].map((a) => smooth((p - a) / 0.32)),
    keepsake: step === 3 ? smooth((p - 0.48) / 0.315) - smooth((p - 0.93) / 0.07) : 0,
  }
}
