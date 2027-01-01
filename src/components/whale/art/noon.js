import {
  p,
  l,
  e,
  r,
  many,
  rect,
  g,
  at,
  o,
  grad,
  radial,
  ink,
  milk,
  navy,
  deep,
  hair,
  leather,
  brass,
  sun,
  gold,
  sky,
  chalk,
  peach,
  skinLit,
  bronze,
  wood,
  coral,
} from './brush.js'
import { caller } from './harbour.js'
import { boyFace, spectators } from './street.js'
import { grip } from './crew.js'

import { handset } from './paint.js'
export function noon(add) {
  const whale = [
    '..................BB.....',
    '.................BBBW.BBB',
    '.......BBBBBB.....WWBBB..',
    '....BBBBBBBBBBBB...BB....',
    '..BBBBBBBBBBBBBBBBBB.....',
    '.BBBBBBBBBBBBBBBBBB......',
    'BBBggBBBBBBBBggggB.......',
    'WWBgWgBBBBggBWWW.........',
    'WWWWWWBBBBBBBggggg.......',
    '.WWWWWggBBBBgggg.........',
    '....WWWWWWWW.............',
    '.........................',
  ]
  const blocks = whale
    .map((row, j) =>
      [...row]
        .map((c, i) =>
          rect(
            14 + i * 12.4,
            16 + j * 13,
            12.6,
            13.3,
            { B: '#144077', W: '#fff2ce', g: '#287ea1', '.': '#94deee' }[c],
          ),
        )
        .join(''),
    )
    .join('')
  add(
    'sample',
    handset(0, 0, 1, 0, true, rect(0, 0, 336, 189, '#94deee') + blocks),
    -40,
    -23,
    512,
    486,
    1,
  )
  const { wave, coat, head } = caller(false, true)
  const done = caller(true, true)
  add('reading', coat, -64, -171, 186, 147, 2)
  add('shout', head, -96, -277, 195, 145, 2.4)
  add('listen', done.head, -96, -277, 195, 145, 2.4)
  add('beckon', wave, -1, -229, 87, 121, 2)
  add('point', done.wave, -1, -265, 113, 159, 2)
  add('boy', g(boyFace(), 'translate(-24 -460)'), -45, -61, 86, 77, 2.7)
  add('puzzled', g(boyFace(true), 'translate(-24 -460)'), -45, -61, 86, 77, 2.7)
  add(
    'cuff',
    p('M-21 12Q-22 -18 -4 -14Q9 -13 17 1L10 15Z', milk) +
      l('M-13 12L-8 -8M-7 13L-1 -5', '#458991', 3),
    -24,
    -18,
    50,
    40,
  )
  add(
    'lemon',
    p('M-36 89L-32 28Q-15 -7 13 2L35 21L48 93Z', grad('lemon', 'ffef8d ffac13 ef6920', 1, 0.3)) +
      p('M-26 51L12 30L9 68L32 59L42 90L-30 83', bronze, o(0.51)) +
      l('M-12 4Q9 19 25 12', milk, 6),
    -39,
    -4,
    91,
    101,
    2,
  )
  add('rail', g(spectators('rail'), 'translate(-40 -487)'), -80, -11, 179, 151, 1.8)
  const lens = radial('lens', '3186aa 0c3957 0d1832')
  add(
    'camera',
    p('M-37 11L-35 -17H22L33 5V19H-38Z', navy) +
      rect(-31, -25, 27, 10, coral, 'rx="3"') +
      rect(-39, -12, 75, 24, chalk, 'rx="4"') +
      rect(-41, 8, 78, 16, hair, 'rx="4"') +
      rect(-27, 13, 51, 4, deep) +
      rect(-33, -22, 20, 10, ink) +
      rect(-31, -21, 16, 7, milk) +
      rect(-30, -5, 18, 9, ink) +
      rect(-29, -4, 14, 4, '#91d9eb') +
      e(13, -3, 17, 17, ink) +
      e(13, -3, 15, 15, gold) +
      e(13, -3, 13, 13, lens) +
      e(17, -8, 4, 3, milk) +
      rect(-2, 17, 26, 3, brass) +
      e(-7, -14, 3, 3, '#fd4923') +
      grip(-35, 3, 0.88, -12) +
      grip(34, 3, 0.9, 20, peach, bronze, -1),
    -51,
    -29,
    104,
    61,
    2.2,
  )
  const print =
    rect(-57, 4, 119, 87, ink, o(0.29)) +
    rect(-60, 0, 120, 86, chalk) +
    rect(-54, 6, 108, 63, grad('print', '55b8e1 a9e9ed fff5c5/.83 b87e69/.84 f9c473')) +
    l('M-54 62H53', '#b07854', 1)
  add('photo', print, -61, -1, 126, 95)
  add(
    'peg',
    p('M-5 -13H3L4 14L-1 12L-5 15Z', wood) +
      rect(-5, -14, 3, 28, '#ffce6e') +
      e(-1, -3, 3, 3, leather) +
      e(-2, -4, 1.6, 1.5, sun),
    -7,
    -16,
    15,
    34,
    2,
  )
  const stone = grad('stone', 'f6bc79 fff3c9/.11 ffd48c/.48 d98650', 0.5, 1)
  add(
    'slab',
    rect(0, 0, 250, 85, '#87452e') +
      p('M1 8L8 1L233 1L247 13L246 78L236 82L6 82L1 76Z', stone) +
      l('M3 69L5 6L233 3L243 12', milk, 3) +
      l('M10 80L233 79L244 71', '#d78345', 3) +
      many(80, () => e(r(7, 243), r(6, 77), r(0.3, 2.6), r(0.4, 1.2), leather, o(r(0.03, 0.28)))) +
      p(
        'M73 1L83 17L63 13L44 26L59 10L78 13L69 1M218 81L221 77L230 78L243 66L229 81',
        leather,
        o(0.35),
      ),
    0,
    0,
    250,
    85,
    1.7,
  )
  add(
    'foot',
    p('M-10 -7Q-10 -13 -1 -12H4Q11 -11 10 -3L7 4L-9 5ZM-9 7L3 6L2 11L-8 12Z', leather, o(0.73)),
    -12,
    -14,
    24,
    28,
  )
  add('gold', rect(0, -0.5, 100, 1, '#ffe5a1'), 0, -0.5, 100, 1, 8)
  add('white', rect(0, 0, 10, 10, milk), 0, 0, 10, 10, 4)
}
