import {
  p,
  l,
  e,
  rect,
  radial,
  many,
  g,
  at,
  ink,
  milk,
  sun,
  gold,
  bronze,
  navy,
  brass,
  o,
} from './brush.js'

// Wardrobe, list and lights are packed on the same shelf as the harbour.
export function eveningProps(add) {
  add(
    'moon',
    p('M-7 -27 A28 28 0 1 1 -26 11 A24 24 0 0 0 -7 -27Z', '#fff8c6'),
    -32,
    -32,
    64,
    64,
    1.13,
  )
  for (const [i, hue] of ['#118e92', '#f9ab38', '#9563a5', '#efeed1'].entries()) {
    add(
      'coat' + i,
      p('M-13 -94H15V-70H-13Z', bronze) +
        p('M-42 -63L-16 -86Q0 -68 17 -85L42 -60L37 -40L49 -2Q14 7 -46 0L-36 -40Z', hue) +
        p('M-39 -60L-16 -83Q-27 -50 -26 -7L-40 -4Z', milk, o(0.38)) +
        p('M10 -4L34 -53L44 -3Z', navy, o(0.3)) +
        (i === 3
          ? many(4, (j) => l('M-37 ' + (-20 - j * 13) + 'h75', navy, 5))
          : l('M-15 -83Q-2 -54 16 -83', sun, 4)),
      -54,
      -100,
      110,
      111,
      0.78,
    )
  }
  const digits = [
    '1110111',
    '0010010',
    '1011101',
    '1011011',
    '0111010',
    '1101011',
    '1101111',
    '1010010',
    '1111111',
    '1111011',
  ]
  const marks = ['M0 0H5', 'M0 0V5', 'M5 0V5', 'M0 5H5', 'M0 5V10', 'M5 5V10', 'M0 10H5']
  const row = (n) =>
    many(7, (i) =>
      g(
        l(
          marks.filter((_, j) => digits[(n * 7 + i * i + n * i) % 10][j] === '1').join(''),
          ink,
          1.5,
        ),
        at(8 + i * 9 + (i > 2 ? 6 : 0), n * 16 + 8),
      ),
    )
  add(
    'places',
    rect(0, 0, 82, 139, milk) +
      many(8, row) +
      l('M35 4V135', '#dd7864', 1.5) +
      p('M71 139L82 128V139', brass),
    0,
    0,
    82,
    139,
    0.99,
  )
  add(
    'ink',
    e(0, 1, 5, 6, ink) + e(7, 4, 3, 2, navy) + e(3, -7, 2, 3, ink) + e(-6, -4, 2, 1, ink),
    -10,
    -11,
    22,
    20,
    2,
  )
  const glow = radial('ember', 'ffe483/0/.84 ffa445/.48/.42 ff9927/1/0')
  add('glow', e(0, 0, 43, 43, glow), -44, -44, 88, 88, 0.84)
  add(
    'handset',
    rect(-103, -56, 206, 112, '#11142e', 'rx="18" stroke="#fed792" stroke-width="3"') +
      rect(-102, -52, 202, 104, '#080e1d', 'rx="15" stroke="#7b869d" stroke-width="2"') +
      rect(-96, -16, 4, 32, '#8794ac', 'rx="2"') +
      e(95, 0, 4, 4, '#466491') +
      e(96, 0, 2, 2, ink) +
      rect(-40, 54, 45, 3, brass),
    -107,
    -59,
    214,
    119,
    0.94,
  )
  add(
    'napkin',
    p('M-31 -9Q0 14 27 -7L6 43Z', milk) + l('M-21 4L6 36L20 5', '#cf4727', 3),
    -32,
    -11,
    62,
    56,
    1,
  )
  add(
    'cap',
    p('M-39 2Q-34 -34 9 -23L27 -3L51 2L35 7H-38Z', milk) +
      l('M-30 -8H26', gold, 5) +
      p('M1 -3L51 2L42 8H-13Z', navy),
    -42,
    -29,
    95,
    40,
    1.1,
  )
}
