import { pose, line } from './frame.ts'
import { parade } from './picture.ts'
import { beat } from './play.ts'
import { photo } from './numbers.ts'
import { boy, drum, person, type View } from './town.ts'
import { shore, luminous, stream, shine } from './device.ts'
import { child, post, worker, square, puppetAt } from './waterfront.ts'
import { detailChange, result, type Choices } from './choices.ts'
import { limb } from './geometry.ts'
import { legs } from './actors.ts'

function night(v: View, layers: 1 | 4) {
  const { b, w, h, t, phone } = v
  shore(v)
  stream(v, t, 1)
  const k = phone ? 0.188 : Math.min(0.54, h * 0.000792)
  const x = w * (0.5 + 0.021 * Math.cos(t * 0.76)),
    y = h * (phone ? 0.502 : 0.632)
  luminous(v, x, y, k, t, layers)
  shine(v, x, y, k, 1)

  // Leave gaps in the first row so the little faces behind can see.
  for (let row = 0; row < 2; row++) {
    const count = phone ? (row ? 6 : 10) : row ? 14 : 23
    for (let i = 0; i < count; i++) {
      const x = w * ((i + 0.51 + 0.17 * Math.sin(39 * i + row)) / count)
      if (row && ((x > w * 0.806 && x < w * (phone ? 0.99 : 0.94)) || x < w * 0.148)) continue
      const y = h - (row ? 10 : phone ? 60 : 48) + 5 * Math.sin(i)
      const z = (0.357 + 0.132 * row + 0.046 * Math.sin(i * 3.31)) * (phone ? 0.857 : 1.04)
      const look = x > w * 0.5 ? -1 : 1,
        u = Math.sin(t * 4 + i)
      const parent = row && (phone ? i === 2 : i === 3 || i === 9)
      const hands: [number, number][] = parent
        ? [
            [-43, -123],
            [42, -128],
          ]
        : [
            [-62, -178 - u * 49],
            [63, -148 + u * 55],
          ]
      b.shade(0.76 + 0.24 * row)
      person(b, i % 5, x, y, z, hands, {
        head: 5 + ((i * 7 + row * 4) % 12),
        face: look,
        look,
        nod: -look * 0.44,
        tilt: 0.045 * u,
        costume: (i + row) % 5 === 4 ? undefined : (i + row) % 4,
      })
      b.shade()
      if (parent)
        b.group(x, y, z, () => {
          b.sprite('coat1', 0, -239, 0.66)
          b.sprite('face4', 0, -295, -look * 0.836, -look * 0.32, 0.836)
          for (const d of [-1, 1]) {
            limb(b.sprite, 'thigh', [23 * d, -241], [46 * d, -187], 0.79)
            limb(b.sprite, 'calf', [46 * d, -187], [42 * d, -136], 0.75)
            b.sprite('shoe', 42 * d, -134, -look * 0.62, 0, 0.62)
            b.sprite('hand', 42 * d, -129, 1)
            limb(b.sprite, 'arm', [20 * d, -274], [48 * d, -305 + 15 * u], 0.66)
            b.sprite('hand', 48 * d, -305 + 15 * u, 0.74)
          }
        })
      b.opacity(0.38)
      b.sprite('glow', x, y - 194 * z, 1.31 * z)
      b.opacity()
    }
  }
  drum(v, w * (phone ? 0.148 : 0.111), h - 5, phone ? 0.367 : 0.526)
  b.group(w * 0.891, h - 6, phone ? 0.5 : 0.64, () => {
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
    b.sprite('smile', -41, -247, 1, 0.54 + 0.05 * Math.sin(t * 3), 1, 666, 370)
    if (layers === 1) {
      for (let i = 0; i < 3; i++) b.sprite('bundle', -79 + i * 3, -97 - 22 * i, 0.8, -0.12)
      limb(b.sprite, 'arm', [-17, -183], [-18, -98], 1.15)
      limb(b.sprite, 'arm', [-18, -98], [-87, -103], 1)
      b.sprite('hand', -87, -103, 1)
    } else b.sprite('arms', -26, -220, 1, -1.27, 1, 681, 397)
  })
}

export function repair(
  v: View,
  c: Choices,
  arrived: boolean,
  seamAge = Infinity,
  zoomAge = Infinity,
) {
  const { beats, layers } = result(c)
  if (arrived) return night(v, layers)
  const { b, w, h, t, phone } = v
  square(v, h * (phone ? 0.575 : 0.691))
  const k = phone ? 0.201 : Math.min((h - 128) / 966, 0.486)
  const y = phone ? h - 146 : h - 12
  const state = pose(Math.floor(t / beat), beats, t)
  state.exits = []
  state.swim = photo(Math.floor(t / beat), beats)
  state.weight = 1
  state.stitchAt = c.triangles ? t + 0.86 : Infinity
  b.group(w * 0.54 - 970 * k, y - 956 * k, k, () => {
    parade(b, state, false, undefined, 0, {
      layers,
      pulled: c.triangles ? detailChange(seamAge).pulled : 0,
    })
  })
  if (layers === 1)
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
  const zoom = c.resolution ? detailChange(zoomAge).zoom : 0
  const size = (phone ? 0.365 : 0.746) * (1 + 0.29 * zoom)
  const [W, H] = b.size()
  const px = phone ? 235 : Math.min(1108, 908 + Math.max(0, ((W * h) / H - w) * 0.47))
  b.group(px - size * (phone ? 133 : 93) * zoom, h - (phone ? 109 : 163) - zoom * 41, size, () => {
    b.sprite(c.resolution ? 'phone1' : 'phone0', 0, 0, 1, -0.104 * (1 - zoom))
    if (zoom > 0.97) b.crop('sample', 40 / 512, 23 / 486, 334 / 512, 188 / 486, 0, 0, 334, 188)
  })
  if (!c.worker) boy(v, phone ? 31 : 69, phone ? 82 : 93, phone ? 0.682 : 0.783, 0)
  line({ ...v, step: 0 }, beats)
}

// The two printed views share no choices with the live drawing. Frame the
// head, so even the fin and its veils are outside the picture.
export function game(v: View) {
  const { b, w, h, t, phone, step } = v
  const k = phone ? 0.53 : 1.18
  const x = w * (phone ? 0.145 : 0.31) + 843 * k
  const y = h * (step ? 0.41 : 0.51) + 343 * k
  if (step) {
    shore(v)
    stream(v, t, 1)
    luminous(v, x, y, k, t)
    shine(v, x, y, k, 1)
  } else {
    square(v, h * 0.76)
    puppetAt(v, x, y, k, t)
    boy(v, phone ? 35 : 102, h * (phone ? 0.355 : 0.48), phone ? 0.78 : 1.57, 0)
    return
  }
  drum(v, w * (phone ? 0.214 : 0.16), h - 8, phone ? 0.56 : 0.84)
  for (let i = 0; i < 5; i++) {
    const size = (phone ? 0.37 : 0.48) + 0.052 * Math.sin(i * 5)
    const sign = i < 2 ? 1 : -1
    person(b, i, w * (0.365 + i * 0.131), h - 9, size, [[-73, -214], [72, -233]], {
      look: sign, face: sign, nod: -0.28 * sign, costume: i % 4,
    })
  }
}
