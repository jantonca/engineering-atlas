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
    e(-37, 20, 8, 8, milk) +
    p('M-54 42L-31 32L-9 48V69H-54Z', '#fff0bf') +
    rect(-46, 23, 8, 20, coral) +
    rect(-48, 22, 12, 4, leather) +
    l('M-54 45L-31 32L-6 48', '#953d32', 7) +
    l('M-54 42L-31 30L-6 46', coral, 4) +
    rect(-38, 49, 14, 20, navy) +
    rect(-47, 49, 7, 19, '#007a89') +
    rect(-22, 49, 7, 19, '#007a89') +
    l('M-31 49V69M-38 56H-24', milk, 1.6)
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
  const stone = grad('stone', 'cfa27d f1c294 fdd999 f6c28a', 0.64, 1)
  const chalkStone = grad('chalkStone', 'e6c698 fff4da fff7df f9dfa9', 0.64, 1)
  const paving =
    rect(0, 0, 240, 150, '#986957') +
    p('M0 2H221L240 6V146L205 150H5L0 144Z', stone) +
    l('M0 4L205 3L240 6M18 145L175 147', milk, 2, o(0.67)) +
    p(
      'M6 2H53L48 5L26 7ZM87 150L119 144L139 149M179 0L189 12L188 18L200 24L186 19L186 12L174 2',
      leather,
      o(0.34),
    ) +
    many(180, () =>
      e(
        r(1, 239),
        r(2, 148),
        r(0.6, 3.9),
        r(0.4, 1.6),
        r(0, 1) < 0.6 ? leather : milk,
        o(r(0.04, 0.24)),
      ),
    )
  add('slab', paving, 0, 0, 240, 150, 1.25)
  add('limestone', paving.replace(stone, chalkStone), 0, 0, 240, 150, 0.8)
  add(
    'strip',
    rect(-6, 0, 12, 150, '#985136') +
      rect(-4, 0, 8, 150, '#e09027') +
      rect(-4, 0, 3, 150, '#fff19e') +
      [9, 75, 141].map((y) => e(0, y, 3, 3, leather) + e(-0.6, y - 1, 2, 2, milk)).join(''),
    -6,
    0,
    12,
    150,
    2,
  )
  const chalkMarks = [
    'M-10 -9L2 -19V19M-7 19H11',
    'M-12 -8C-10 -28 17 -21 10 -5L-12 18H12',
    'M-11 -14Q7 -26 11 -13Q14 -4 0 0C19 0 14 26 -11 16',
  ]
  chalkMarks.forEach((d, i) =>
    add('mark' + i, l(d, '#a46949', 8, o(0.52)) + l(d, milk, 5), -18, -25, 36, 50, 2),
  )
  add(
    'foot',
    p(
      'M-18 0Q-18 -7 -9 -7Q2 -7 3 -4V5Q-18 11 -18 0M7 -5L14 -5Q20 0 14 5L7 4Z',
      '#70413b',
      o(0.69),
    ) + l('M-10 -6L-13 0L-9 7M-4 -6L-7 0L-4 6', stone, 1.6),
    -19,
    -9,
    39,
    18,
    2,
  )
  add('gold', rect(0, -0.5, 100, 1, '#ffe5a1'), 0, -0.5, 100, 1, 8)
  add(
    'arcade',
    p('M0 0H500L412 29L366 20L300 69L193 67L32 181L0 164Z', '#28549d', o(0.69)) +
      p('M0 0H87L53 197L0 219Z', chalk) +
      p('M0 0H65L41 161L0 179Z', '#fffdf3') +
      p('M0 12H42L22 107L0 111Z', '#215985') +
      many(10, (j) => l('M0 ' + (17 + 8 * j) + 'h' + (40 - j * 1.9), '#39889f', 4)),
    0,
    0,
    500,
    220,
    0.59,
  )
  add('white', rect(0, 0, 10, 10, milk), 0, 0, 10, 10, 4)
}
