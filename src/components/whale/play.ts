import { clamp, smooth } from './geometry.ts'

export const beat = 0.5,
  phone = 5,
  five = 9,
  button = 15,
  end = 16.5
export const drop = 26
export const text = {
  title: 'It runs fine on my laptop.',
  phone: 'Now the phone.',
  caption:
    'Forty people carry a swimming cloth whale. Thirty-five leave their poles against the walls. With five people the whale jumps every third drum beat. The designer adds a button and the whale sinks again.',
  result: 'Forty people again. A phone cannot do this.',
  five: 'Five people. One pose every three beats.',
  back: 'Call everybody back',
  home: 'Send them home',
}
type Cue = { at: number; from: number; to: number; rate: number }
type Switch = Cue & { previous?: Cue }
export type Play = { time: number; paused: boolean; cue?: Switch; skipped?: number }
export const replay = (): Play => ({ time: 0, paused: false })
export const finish = (): Play => ({ time: end, paused: true })

// A single path per carrier. Calling back runs just the departures
// backwards. The drummer, wheels and swimming wave keep going forwards.
export const park = 0.57
const clear = 0.8
const span = five - phone + clear
function canSend(time: number, cue?: Cue) {
  return cue ? cue.to === 0 : time < phone
}
function distance(time: number, cue?: Cue) {
  if (!cue || time < cue.at) return Math.min(span, time - phone)
  const { from, to, at } = cue
  return from + Math.sign(to - from) * Math.min(Math.abs(to - from), (time - at) * cue.rate)
}
export function change(play: Play, instant = false): Play {
  const at = instant ? play.time : (Math.floor(play.time / beat) + 1) * beat
  const to = canSend(play.time, play.cue) ? span : 0
  const old = play.cue
  const prior = old && play.time < old.at ? old.previous : old
  const previous = prior && { at: prior.at, from: prior.from, to: prior.to, rate: prior.rate }
  const from = instant ? to : Math.max(0, distance(at, previous))
  const early = !old && to === span
  const rate = early ? 1 : span / 3
  // Skip only the rest of the introduction. Keep the stitch on a jump,
  // even if the reader brings the title forward by just one beat.
  const skipped = early ? phone - at : play.skipped
  return { ...play, paused: instant, skipped, cue: { at, from, to, rate, previous } }
}

// Seven small waves, starting in different lanes. On the hill, allow a
// little less time per crossing so that the previous group clears first.
export function release(j: number) {
  const slot = [2, 0, 3, 1, 4][Math.floor(j / 7)]
  return (j % 7) * 0.61 + slot * 0.085
}
export function clock({ time: t, cue, skipped = 0 }: Play, hill = false) {
  const tick = Math.floor(t / beat)
  const current = cue && t < cue.at ? cue.previous : cue
  const path = distance(t, current)
  const returning = current?.to === 0
  const returned = returning && path === 0
  let count = 40,
    weight = 0
  const exits = Array.from({ length: 35 }, (_, j) => {
    const d = ((path - release(j)) * (hill ? 1.46 : 1)) / clear
    if (d >= 0 && !(d === 0 && returning)) count--
    weight += smooth(d / 0.31)
    return returned || (returning && d === 0) ? -1 : d
  })
  const held = count === 5
  const start =
    current?.to === span
      ? Math.ceil((current.at + Math.max(0, five - phone - current.from) / current.rate) / beat)
      : five / beat
  const pose = held ? tick - (Math.max(0, tick - start) % 3) : tick
  // Full crews draw the in-betweens. Under load every part of the
  // puppet uses the last completed pose, including trim and reflected light.
  const moment = (held ? pose : tick) * beat
  const stitchAt = button - skipped
  const quiet = smooth((moment - stitchAt) / 2)
  const swim = held
    ? Math.min(moment, stitchAt - 3 * beat) + Math.max(0, moment - stitchAt) * 0.49
    : t
  const sewn = moment >= stitchAt
  const jump = held ? Math.sin(Math.PI * clamp((t - moment) / 0.47)) : 0
  const showPhone = t >= phone || !!current
  const status =
    cue?.to === 0
      ? returned
        ? text.result
        : 'Calling everybody back…'
      : cue
        ? held
          ? text.five
          : 'Sending them home…'
        : ''
  const busy = !!cue && (cue.to === 0 ? !returned : !held)
  return {
    t,
    tick,
    pose,
    swim,
    returning,
    weight: held ? 1 : weight / 35,
    count,
    exits,
    stitchAt,
    sewn,
    quiet: held ? quiet : 0,
    jump: jump * (1 - 0.55 * quiet),
    showPhone,
    status,
    busy,
    label: canSend(t, cue) ? text.home : text.back,
  }
}
export type State = ReturnType<typeof clock>
