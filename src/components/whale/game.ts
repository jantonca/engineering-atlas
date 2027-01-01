import { pose, line } from './frame.ts'
import { parade } from './picture.ts'
import { beat } from './play.ts'
import { photo } from './numbers.ts'
import { boy, drum, person, type View } from './town.ts'
import { shore, luminous } from './device.ts'
import { child, post, worker, square } from './waterfront.ts'
import { initial, result, type Choices } from './choices.ts'
import { legs } from './actors.ts'

function night(v: View, c: Choices) {
  const { b, w, h, t, phone } = v
  shore(v)
  b.group(0, 0, w, () => b.fish(t, 1, false, 1.24), h * (phone ? 0.679 : 0.86))
  const k = phone ? 0.206 : Math.min(0.454, h * 0.000778)
  const ground = h - (phone ? 96 : 23)
  luminous(v, w * 0.51, h * (phone ? 0.55 : 0.64), k, t, !c.veil)
  // The harbour has room for everyone. Faces in the distance are in shade.
  for (let i = 0; i < 39; i++) {
    const x = w * ((i * 0.618) % 1)
    const z = i / 39
    const u = Math.sin(i + t * 6)
    b.shade(0.65 + 0.33 * z)
    person(
      b,
      i % 5,
      x,
      ground - 65 * (1 - z),
      (0.24 + 0.21 * z) * (phone ? 0.83 : 1.17),
      [
        [-63, -203 - 36 * u],
        [51, -221 + 33 * u],
      ],
      { head: i % 16, face: x > w / 2 ? -1 : 1, nod: 0.24, tilt: 0.084 * u },
    )
  }
  b.shade()
  post(v, phone ? 104 : 235, h - 7, phone ? 0.53 : 0.74, 1, 0, 1)
  child(v, phone ? 40 : 137, h - 19, phone ? 0.4 : 0.64, 1)
  drum(v, phone ? 339 : 1016, h - 4, phone ? 0.43 : 0.76)
  b.group(w * 0.574, h - 9, phone ? 0.611 : 0.82, () => {
    b.sprite('shadow', 14, 0, 1.87)
    legs(
      b.sprite,
      [
        [-33, 0],
        [29, 0],
      ],
      [1, -122],
      1.29,
      -1,
      0,
      14,
    )
    b.crop('tailor', 0, 0, 1, 183 / 287, -67, -276, 170, 183)
    b.sprite('smile', -41, -247, 1, 0.39 + 0.05 * Math.sin(t * 3), 1, 666, 370)
    b.sprite('arms', -26, -220, 1, -1.27, 1, 681, 397)
    if (c.veil) b.sprite('bundle', -73, -86, 0.96, -0.23)
  })
}

export function repair(v: View, c: Choices, arrived: boolean) {
  if (arrived) return night(v, c)
  const { b, w, h, t, phone } = v
  const { beats } = result(c)
  square(v, h * (phone ? 0.575 : 0.691))
  const k = phone ? 0.219 : Math.min((h - 128) / 966, 0.486)
  const y = phone ? h - 146 : h - 12
  const state = pose(Math.floor(t / beat), beats, t)
  state.exits = []
  state.swim = photo(Math.floor(t / beat), beats)
  state.weight = 1
  state.stitchAt = c.triangles ? t + 0.86 : Infinity
  b.group(w * 0.54 - 970 * k, y - 956 * k, k, () => {
    parade(b, state, false, undefined, 0, { one: c.veil, plain: c.triangles })
  })
  if (c.veil)
    for (let i = 0; i < 3; i++)
      b.sprite('bundle', w * 0.714, y + 7 - i * (phone ? 7 : 14), phone ? 0.34 : 0.59)
  const left = phone ? 88 : 225
  if (c.worker) {
    const x = phone ? 32 : 64,
      y = phone ? 192 : 277,
      k = phone ? 0.423 : 0.629
    worker(v, x, y, k, 1)
    if (!c.orders) b.sprite('list0', x + 42 * k, y - 224 * k, k * 0.93, 0, k * 1.27, 53, -122)
    else b.sprite('list1', x + 42 * k, y - 224 * k, k, 0, k, 46, -130)
  }
  child(v, phone ? 27 : 129, h - 31, phone ? 0.4 : 0.49, Number(c.worker))
  post(
    v,
    left,
    h - 33,
    phone ? 0.484 : 0.653,
    Number(c.worker),
    c.orders || c.worker ? 0 : 1,
    c.orders || c.worker ? 1 : 0,
  )
  b.sprite(
    c.resolution ? 'phone1' : 'phone0',
    phone ? 242 : 974,
    h - (phone ? 110 : 126),
    phone ? 0.39 : 0.574,
    -0.104,
  )
  if (!c.worker) boy(v, phone ? 31 : 69, phone ? 82 : 93, phone ? 0.682 : 0.783, 0)
  line({ ...v, step: 0 }, beats)
}
export function game(v: View) {
  const { step } = v
  repair(
    v,
    {
      ...initial,
      triangles: step !== 0,
      resolution: step !== 0,
      orders: step !== 0,
      veil: step === 3,
    },
    step > 1,
  )
}
