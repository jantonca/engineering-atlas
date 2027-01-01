import {
  p,
  l,
  e,
  r,
  n,
  many,
  rect,
  g,
  at,
  o,
  layer,
  url,
  clip,
  mask,
  grad,
  radial,
  rnd,
  ink,
  milk,
  red,
  navy,
  deep,
  hair,
  leather,
  brass,
  ochre,
  sun,
  gold,
  sky,
  chalk,
  peach,
  skinLit,
  bronze,
  plum,
  sienna,
  pants,
  wood,
  coral,
  hi,
  cherry,
  faceRed,
} from './brush.js'
const gauze = grad(
  'gauze',
  'fffedb/0/.84 9bf0e8/.12/.5 94e7eb/.49/.26 25bbcb/.8/.35 10729f/.98/.62',
  0.2,
  1,
)
const gauzeFold = grad('gauzeFold', 'fffdf0/0/.72 b7fbfc/.45/.31 136396/1/.02', 1, 0.05)
const dye = grad('pigment', '2384ef 074ba9/.36 0b2e7a/.77 072258', 0.6, 0.9)
function curtain(i, tall) {
  const top = tall ? -143 : -207
  const hem =
    'M-101 ' +
    top +
    'Q-6 ' +
    (top + 14) +
    ' 182 ' +
    top +
    'C173 5 189 131 214 160Q173 174 123 153Q89 142 40 159Q-14 172 -52 155Q-76 146 -106 159C-87 48 -111 -6 -101 ' +
    top +
    'Z'
  // The line is drawn between the pegs as the veil folds.
  const edge = 'M-101 ' + top + 'Q-6 ' + (top + 14) + ' 182 ' + top
  mask('sheet' + i, hem)
  let folds = ''
  for (let x of [-101, -82, -41, 35, 112, 174]) {
    folds +=
      p('M' + x + ' ' + (top + 4) + 'q-10 89 8 194q-1 -107 27 -196', gauzeFold) +
      p('M' + x + ' ' + (top + 4) + 'q-7 80 8 122q-13 -106 0 -122', '#0a7e9e', o(0.32))
  }
  for (let j = 0; j < 7; j++)
    folds += p('M' + (-104 + j * 47) + ' 166q17 -46 -3 -114q4 69 -21 118', gauzeFold, o(0.71))
  const pin = g(
    p('M-4 -16H3V11L-4 15Z', wood) +
      rect(-4, -16, 3, 28, '#ffcf77') +
      e(-1, -3, 2.7, 2.7, leather) +
      e(-2, -4, 1.4, 1.5, sun),
    'rotate(6)',
  )
  const grid = many(10, (j) => {
    let u = j * 44 - 198
    return 'M' + u + ' -180V180M-106 ' + u + 'h320'
  })
  return g(
    p(hem, gauze) +
      clip(
        'sheet' + i,
        folds +
          l(grid, '#147395', 1.25, o(0.49)) +
          l(grid, milk, 1, 'transform="translate(1.25 1)" opacity=".53"') +
          rect(-113, top, 344, 410, url('weft'), o(0.11)) +
          l(hem, '#008799', 10, o(0.4)) +
          l(hem, milk, 7, o(0.86)) +
          l(hem, '#217787', 2, 'stroke-dasharray="2 4"') +
          l(edge, milk, 18, o(0.82)),
      ) +
      l(hem, '#196488', 1.5) +
      l(hem, sun, 1.6, 'transform="translate(-1.4 -.6)"') +
      g(pin, at(-98, top)) +
      g(pin, at(48, top + 6, 1, -12)) +
      g(pin, at(179, top, 1, -9)),
    '',
  )
}
// Paint is still wet on the edges of the roller.
function pail(x, y, k = 1) {
  return g(
    e(1, 1, 30, 4, ink, o(0.56)) +
      p('M-19 -35L-15 -2Q-3 4 14 -2L20 -35Z', wood) +
      p('M-17 -33L-14 -3Q1 0 8 -2L10 -32Z', sun) +
      l('M-16 -6Q0 0 16 -6', gold, 3) +
      e(0, -34, 20, 6, brass) +
      e(0, -34, 18, 4, dye) +
      p('M-17 -34Q-12 -27 -6 -30Q4 -30 3 -18Q6 -14 7 -21L9 -33Z', dye) +
      l('M-18 -34Q-9 -67 19 -33', navy, 1.5) +
      rect(-5, -48, 13, 4, leather),
    at(x, y, k),
  )
}
const phoneGlass = grad('screen', '256299 162e63 0c2246', 0.4, 1)
const screens = [
  [32, 18],
  [16, 9],
]
// At sixteen columns give the eyelids, iris and one reflected window
// a deliberate silhouette. The finer sheet picks out the curved rims.
const pixels = [
  'bbbbbbbbbbbbbbbb',
  'bbbbttttttttbbbb',
  'bbttnnnnnnnnttbb',
  'btnnwwiiXiiwnntb',
  'tnwwwwiccciwwwnt',
  'btnnwwiicciwnntb',
  'bbttnnnnnnnnttbb',
  'ggbbttttttttbbgg',
  'gggggggggggggggg',
]
const palette = {
  b: '#143c69',
  t: '#39aac1',
  n: '#09172d',
  w: '#ffe6ae',
  c: '#020d26',
  X: '#fffefa',
  i: '#21859d',
  g: '#ebaf74',
}
function eyeMosaic(cols, rows) {
  const step = 336 / cols
  return many(rows, (j) =>
    many(cols, (i) => {
      let glyph = pixels[Math.floor((j * 9) / rows)][Math.floor((i * 16) / cols)]
      if (cols === 32) {
        const x = i - 15.5,
          y = j - 8.5
        const edge = 5.08 - 0.035 * x * x
        const r = Math.hypot(x - 0.67, y)
        glyph = y > 7.5 - 0.019 * x * x ? 'g' : Math.abs(y) < edge + 1 ? 't' : 'b'
        if (Math.abs(y) < edge) glyph = 'n'
        if (Math.abs(y) < edge - 1.35) glyph = 'w'
        if (r < 4.1) glyph = 'i'
        if (r < 2.96) glyph = 'c'
        if ((i === 16 || i === 17) && (j === 6 || j === 7)) glyph = 'X'
      }
      return rect(
        i * step,
        j * step,
        step + 0.18,
        step + 0.18,
        palette[glyph],
        'stroke="#97d0dc" stroke-width=".67" stroke-opacity=".32"',
      )
    }),
  )
}
function phonePicture(parts) {
  return (
    rect(0, 0, 336, 189, sky) +
    rect(0, 158, 336, 32, '#3f9fab') +
    g(
      parts.far + parts.fluke + parts.body + parts.tulle + parts.lace + parts.near,
      at(2, 10, 0.198),
    ) +
    rect(76, 97, 38, 22, 'none', 'stroke="#fff5c0" stroke-width="2"')
  )
}
function laundry(add) {
  const silk = grad('foldedSilk', 'ddffed 7bdeda 1b97aa 336483')
  const depth = radial('underwater', '144161 14668c/.47 18a6b6/.79 48c8c6')
  const shine = radial('window', 'e7fff6 84dace/.44/0')
  const iris = radial('iris', '08254d 0a4260/.51 128399/.77 2ac0b6/1/0')
  add(
    'water',
    rect(0, 0, 336, 189, depth) +
      p('M36 93Q169 -3 302 91Q169 179 36 93', '#78d3ce', o(0.57)) +
      e(171, 93, 57, 56, iris) +
      e(175, 76, 24, 23, shine) +
      many(44, (i) =>
        e(
          14 + 137 * (1 + Math.cos(i * 13)),
          6 + ((i * 47) % 174),
          1 + (i % 3),
          1 + (i % 3),
          milk,
          o(0.31),
        ),
      ),
    0,
    0,
    336,
    189,
    0.75,
  )
  add(
    'bundle',
    p('M-58 -5L-63 -16L-47 -26L50 -24L65 -12L61 -3Q-3 4 -58 -5', silk) +
      p('M-63 -16L-47 -32L42 -29L65 -12L-56 -13Z', '#9bf3e0') +
      l('M-55 -4Q-67 -16 -52 -16L51 -14Q65 -13 60 -5M-46 -9L30 -7', milk, 2.3) +
      l('M-31 -28L-39 -16L-36 -4M23 -28L33 -15L31 -6', '#348897', 3),
    -67,
    -34,
    135,
    38,
    2,
  )
  add(
    'pleat',
    rect(0, 0, 200, 134, silk, o(0.76)) +
      many(8, (i) => p('M' + 25 * i + ' 0q-9 62 9 134q-6 -78 14 -134', gauzeFold)) +
      l('M1 133V2H199V133H0', milk, 3),
    0,
    0,
    200,
    134,
    1.4,
  )
}
export function handset(x, y, k, angle, coarse, image, name = 'sample') {
  const [cols, rows] = screens[+coarse]
  mask(name, 'M23 0H313Q336 0 336 23V166Q336 189 313 189H23Q0 189 0 166V23Q0 0 23 0Z')
  const hand =
    p(
      'M-120 420L-39 240C-63 198 -65 143 -47 81L-36 12Q-36 -12 -10 -9L11 44L144 172L187 130Q201 95 220 112L213 181C204 229 161 257 98 272L35 462Z',
      bronze,
    ) +
    p('M-123 412L-38 238L-31 146L38 97L154 212Q127 237 61 243L-4 437Z', peach) +
    p('M-40 145L-38 209Q-6 269 82 252Q20 272 6 298L-59 279Z', sienna) +
    p('M-131 334L-63 252Q-12 302 79 290L58 393L-97 466Z', milk) +
    l('M-90 283Q-8 341 72 318', '#1a5974', 17)
  const side = coarse ? 'translate(336 0) scale(-1 1)' : ''
  return g(
    g(hand, side) +
      rect(-17, -11, 369, 223, navy, 'rx="36"') +
      rect(-13, -15, 364, 219, deep, 'rx="34" stroke="#577896" stroke-width="3"') +
      clip(
        name,
        rect(0, 0, 336, 189, phoneGlass) +
          (image ?? eyeMosaic(cols, rows)) +
          p('M-28 -21H119L-9 168ZM131 -19H153L0 193Z', 'white', o(0.11)),
      ) +
      e(9, 94, 5, 5, deep) +
      l('M73 -15H245', '#e6f2ef', 2) +
      g(
        p(
          'M-45 192Q-65 135 -47 72L-32 35Q-21 17 -6 31Q3 40 -5 75L-12 105Q18 142 15 179L-21 220Z',
          peach,
        ) +
          p('M-50 128Q-55 72 -29 35Q-20 23 -10 32L-19 82Z', skinLit) +
          p('M-24 46L-16 31Q3 24 -7 59L-23 63Z', '#ffe4ad') +
          many(3, (i) =>
            g(
              p('M-7 20C-12 12 -10 -7 4 -11L31 -11C43 -8 43 6 31 10L14 20Z', peach) +
                p('M10 0Q25 -12 35 -5Q39 4 28 6L15 9Z', skinLit),
              at(54 + i * 46, 207, 1, -7),
            ),
          ),
        side,
      ),
    at(x, y, k, angle),
    'data-columns="' + cols + '" data-rows="' + rows + '"',
  )
}
export function paints(add, parts) {
  laundry(add)
  add(
    'stone',
    rect(0, 0, 200, 305, grad('stones', '703e42 a25443/.09 b3694f ecaa65')) +
      many(5, (i) => l('M0 ' + (24 + 60 * i) + 'h200m-78 0v60', leather, 1.5, o(0.44))) +
      rect(158, 0, 42, 305, ink, o(0.17)),
    0,
    0,
    200,
    305,
    0.68,
  )
  add('veil', curtain(1, false), -112, -229, 333, 412, 1.3)
  add('pot', pail(0, 0), -32, -55, 64, 64, 2)
  const glaze = grad('glaze', 'e4ffff b3fce7 38ced0 05a5ac 157586')
  for (const [name, color] of [
    ['coat', glaze],
    ['paint', dye],
  ]) {
    add(
      name,
      l('M0 0V-41L-33 -64V-91H12', ink, 4) +
        l('M0 0V-41L-33 -64V-91H12', sun, 1.6) +
        rect(-5, -37, 10, 48, wood, 'rx="4"') +
        rect(-25, -103, 54, 24, color, 'rx="5"') +
        l('M-21 -101H25', milk, 2, o(0.64)) +
        e(27, -91, 4, 12, color) +
        e(27, -91, 2, 4, milk) +
        p('M-22 -84q0 16 4 11l2 -7q7 23 7 -4', color),
      -39,
      -110,
      78,
      128,
    )
  }
  add(
    'wash',
    rect(-20, -20, 40, 40, '#42e2de', o(0.54)) + p('M-16 -16H17L11 -9H-8Z', milk),
    -20,
    -20,
    40,
    40,
  )
  for (let i = 0; i < 2; i++) {
    const [cols, rows] = screens[i]
    add('sheet' + i, eyeMosaic(cols, rows), 0, 0, 336, 189, 1.8)
    add(
      'phone' + i,
      handset(0, 0, 1, 0, false, phonePicture(parts), 'glass' + i),
      -140,
      -23,
      616,
      492,
      i ? 0.47 : 0.94,
    )
  }
  add(
    'linen',
    rect(0, 0, 336, 189, chalk) +
      many(33, (i) => l('M' + 10.5 * i + ' 0v189M0 ' + 10.5 * i + 'h336', '#806a4d', 0.5, o(0.54))),
    0,
    0,
    336,
    189,
    1.6,
  )
}
