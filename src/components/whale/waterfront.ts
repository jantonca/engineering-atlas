import type { View } from './town.ts'
import { smooth } from './geometry.ts'
import { legs } from './actors.ts'
import { clock, replay } from './play.ts'
import { whale } from './whale.ts'
import { puppet, veils } from './picture.ts'

export function square(v: View, ground: number) {
  const { b, w, h, phone } = v
  const [W, H] = b.size(),
    span = Math.max(w, (h * W) / H)
  const k = span / 798
  b.sprite('azure', w * 0.5, ground, k, 0, (ground + 150) / 530, 400, 530)
  for (let j = 0; j < 6; j++) {
    const depth = (h - ground) / 4,
      dx = phone ? 98 : 225
    for (let i = -9; i <= 9; i++)
      b.sprite(
        'limestone',
        (i + (j % 2) * 0.5) * dx,
        ground + depth * j,
        dx / 239,
        0,
        (depth + 1) / 150,
      )
  }
  const home = phone ? 0.412 : 0.97
  for (const side of [-1, 1]) {
    const x = side < 0 ? 0 : w
    // Continue the facade to the edge on very wide stages.
    const extra = Math.max(0, (span - w) / 2 - 77 * home)
    if (extra) {
      const start = side < 0 ? x - 77 * home - extra : x + 77 * home
      b.crop('house', 0.019, 0, 0.018, 0.979, start, -58, extra + 1, ground + 120)
      if (extra > 212 * home)
        b.crop(
          'house',
          0.045,
          0.156,
          0.783,
          0.429,
          start + (extra - 175 * home) / 2,
          -58 + (ground + 110) * 0.163,
          175 * home,
          (ground + 110) * 0.45,
        )
    }
    b.sprite('house', x, ground + 52, -side * home, 0, (ground + 110) / 633, 78, 636)
  }
}
export function post(
  v: View,
  x: number,
  y: number,
  s: number,
  answer: number,
  long: number,
  calm: number,
  sit = 0,
  writing = 0,
) {
  const { b, t, phone } = v
  const face = 1 - 2 * answer
  const side = face < 0 ? -Math.max(0.35, -face) : Math.max(0.35, face)
  b.group(x, y, s, () => {
    b.sprite('shadow', -17, 0, 2, 0, 1)
    legs(
      b.sprite,
      [
        [-40 + 69 * sit, 0],
        [19 + 56 * sit, 0],
      ],
      [-8, -81 + 21 * answer + 22 * sit],
      0.86,
      1,
      0.5,
      16,
    )
    b.group(
      -answer * 8,
      answer * 29 + sit * 25,
      side,
      () => {
        const bob = 2 * Math.sin(t * 7)
        const hat = v.step === 2 && answer === 0
        const stare = hat ? smooth((v.p - 0.36) / 0.126) - smooth((v.p - 0.66) / 0.087) : 0
        const pitch = 0.085 * Math.sin(9 * t) - calm * 0.17 + stare * 1.36
        if (answer < 0.55 && sit < 0.55)
          b.sprite(calm > 0.5 ? 'point' : 'beckon', 12, -132 + bob, 1, pitch, 1, 12, -132)
        b.sprite(answer > 0.55 || sit > 0.55 ? 'reply' : 'coatOnly', 0, bob, 1, 0, 1)
        b.sprite('listen', 0, -160 + bob, 1, 0.05 + 0.31 * answer - 0.45 * stare, 1, 0, -160)
        if (calm < 1) {
          b.opacity(1 - calm)
          b.sprite('shout', 0, -160 + bob, 1, 0.05 - 0.07 * Math.sin(t * 9), 1, 0, -160)
          b.opacity()
          b.sprite('hit', 55, -179, 0.45 * (1 - calm) * (0.83 + 0.17 * Math.cos(t * 12)))
        }
        if (long > 0.001) {
          b.sprite(
            'list0',
            53,
            -122 + bob,
            (phone ? 0.82 : 1.28) * long,
            0,
            long * (phone ? 1 : 0.78),
            53,
            -122,
          )
          b.sprite('hand', 48, -117 + bob, 1)
        } else if (answer < 0.1 && sit < 0.35) {
          if (writing) {
            b.sprite('places', 44, -137 + bob, 0.95, -0.087)
            b.sprite('ink', 1, -180, 0.84 * writing)
            b.sprite('ink', 46, -117, writing)
            b.sprite('ink', 51, -184, 0.73 * writing)
          } else if (hat && v.p > 0.6) b.sprite('note', 65, -122 + bob, 0.94, -0.16)
          else b.sprite('list1', 52, -130 + bob, 1, 0, 1, 46, -130)
          b.sprite('hand', 48, -117 + bob, 1)
          if (writing) b.sprite('ink', 48, -118 + bob, writing)
        }
      },
      1,
    )
  })
}
export function child({ b, t }: View, x: number, y: number, k: number, happy: number) {
  b.sprite('shadow', x, y, 1.37 * k, 0, k)
  b.sprite('girl' + Number(happy > 0.5), x, y, k, 0.018 * Math.sin(t * 4))
  b.sprite('note', x + 17 * k, y - 90 * k, k * 0.78, 1.45)
  b.sprite('hand', x + 8 * k, y - 88 * k, k * 0.78)
}
export function worker({ b, t }: View, x: number, y: number, k: number, walk: number) {
  b.group(x, y, k, () => {
    b.sprite('reading', 0, -112 * walk, 1, 0, 1, 0, 0)
    b.sprite('clerk', 0, -112 * walk - 160, 1, 0.1 * Math.sin(t * 7), 1, 0, -160)
    b.sprite('beckon', 12, -132 - 112 * walk, 1, 0.1 * Math.sin(8 * t), 1, 12, -132)
    b.sprite('rail', 0, -154)
  })
}
export function puppetAt(v: View, x: number, feet: number, k: number, t: number, soft = true) {
  const { b } = v
  const body = whale({ ...clock(replay()), t, swim: t }, false)
  b.group(x - 971 * k, feet - 793 * k, k, () => {
    puppet(b, body, false)
    if (soft) veils(b, body)
    else b.mesh('near', 28, 10, (x, y) => body.fin(x, y))
  })
  return body
}
