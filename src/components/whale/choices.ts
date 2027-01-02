import { budget, cpu, gpu, interval, limit, triangles, ms } from './numbers.ts'
import { smooth } from './geometry.ts'
import { calls } from './acts.ts'

export const options = {
  triangles: 'Fewer triangles',
  resolution: 'Lower resolution',
  veil: 'One veil',
  orders: 'One order for the shoal',
  worker: 'A second caller',
}
export type Option = keyof typeof options
export const keys = Object.keys(options) as Option[]
export type Choices = Record<Option, boolean>
export const initial: Choices = {
  triangles: false,
  resolution: false,
  veil: false,
  orders: false,
  worker: false,
}
export function result(c: Choices) {
  const caller = cpu(c.orders ? calls.together : calls.separate)
  const layers: 1 | 4 = c.veil ? 1 : 4
  const crew = gpu(c.triangles ? triangles.near : triangles.original, c.resolution ? limit : 3, layers)
  const beats = interval(caller, crew)
  return {
    caller,
    crew,
    layers,
    beats,
    late: beats === 1 ? 'Neither' : caller > crew ? 'Caller' : 'Crew',
    room: budget - crew,
  }
}
export function extras(c: Choices) {
  return keys.filter((k) => c[k] && result({ ...c, [k]: false }).beats === 1)
}
export function hint({ late }: ReturnType<typeof result>, attempts: number) {
  return attempts === 3 && late !== 'Neither' ? ' Which change would help the ' + late.toLowerCase() + '?' : ''
}
// A paused or reduced-motion scene goes straight to the settled detail.
export function detailChange(age: number) {
  return {
    pulled: smooth(age / 1.52),
    zoom: smooth(age / 0.24) - smooth((age - 1.32) / 0.39),
  }
}
export function verdict(c: Choices) {
  const extra = extras(c).includes('veil')
  const road = c.triangles ? 'fewer triangles' : 'one veil'
  const why = extra
    ? 'You did more than you had to. With fewer triangles all four veils could stay.'
    : c.triangles
      ? 'All four veils could stay.'
      : 'The crew has just ' + ms(result(c).room) + ' ms to spare.'
  return (
    'Lower resolution, one shoal order and ' +
    road +
    ' got the whale here. ' +
    why +
    (c.worker ? ' The second caller helped the girl without speeding up the parade.' : '')
  )
}
export function feedback(c: Choices, key?: Option) {
  const r = result(c)
  const pace =
    r.beats === 1
      ? 'Both finish inside one beat.'
      : 'The ' +
        r.late.toLowerCase() +
        ' is late. You get a picture every ' +
        (r.beats === 2 ? 'second' : 'third') +
        ' beat.'
  if (!key) return 'Five people carry the whale. Can you get a new picture on every beat?'
  const change =
    key === 'triangles'
      ? (c.triangles ? 'The designer removes fine seams. ' : 'The fine seams return. ') +
        'The crew needs ' +
        ms(r.crew) +
        ' ms.'
      : key === 'resolution'
        ? (c.resolution ? 'The phone uses larger squares. ' : 'The small squares return. ') +
          'The crew needs ' +
          ms(r.crew) +
          ' ms.'
        : key === 'worker'
          ? (c.worker ? 'The girl gets an answer.' : 'The girl waits again.') +
            ' Picture time stays the same.'
          : key === 'orders'
            ? 'The caller needs ' + ms(r.caller) + ' ms now.'
            : (c.veil ? 'The light looks harder. ' : 'The soft light returns. ') +
              'The crew needs ' +
              ms(r.crew) +
              ' ms now.'
  if (key === 'orders' && c.orders && r.beats === 3)
    return change + ' The crew still needs ' + ms(r.crew) + ' ms, so the rhythm stays the same.'
  if (r.late === 'Crew' && r.room > -1)
    return change + ' Half a millisecond late costs the crew a whole extra beat.'
  return change + ' ' + pace
}
