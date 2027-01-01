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
  peach,
  skinLit,
  bronze,
  wood,
  coral,
} from './brush.js'
import { surprised } from './designer.js'
import { grip } from './crew.js'

export function sunset(add) {
  fabric(add)
  add('surprise', surprised(), 585, 264, 131, 133, 1.58)
  const sky = grad('dusk', '4087bb a7c7cf/.34 ffc984/.73 fff4c6')
  const water = grad('bay', 'ffda93 82b9be/.17 228ba4/.52 125579')
  const path = grad('path', 'fffad9/0/.91 ffae36/1/.1')
  const glow = radial('honey', 'ffefad/0/.94 ffcc78/.42/.42 faa248/1/0')
  const hills =
    p(
      'M0 471L204 342L423 422L565 372L789 448L1013 414L1300 460L1529 340L1800 414V551H0Z',
      '#b47e72',
    ) +
    p(
      'M0 455L216 422L385 460L570 433L763 484L1021 492L1339 466L1567 452L1760 400V533H0Z',
      '#7d7992',
    ) +
    many(82, (i) => {
      const x = i * 22,
        h = r(11, 42)
      return g(
        rect(0, -h, 19, h, i % 2 ? '#fbd08d' : '#e49565') +
          rect(0, -h, 7, h, '#935765') +
          p('M-2 ' + -h + 'l7 -9h15l4 9', '#a65345') +
          rect(11, -h + 5, 4, 6, navy),
        at(x, 506 + 25 * Math.cos(x * 0.009)),
      )
    })
  const sea =
    rect(0, 526, 1800, 474, water) +
    p('M1112 523L1219 523L1469 1000L868 1000Z', path) +
    many(1260, () => {
      const y = r(527, 995),
        x = r(0, 1800),
        k = (y - 486) / 421
      const lit = Math.abs(x - 1165) < 280 * k + 115
      return e(
        x,
        y,
        r(3, 58) * k + 5,
        r(0.3, 1.8) * k + 0.5,
        lit ? sun : r(0, 1) < 0.5 ? milk : navy,
        o(r(0.12, lit ? 0.99 : 0.34)),
      )
    })
  const yacht =
    l('M5 0V-127', leather, 2) +
    p('M1 -120L-56 -8H2Z', sun) +
    p('M9 -110L41 -11L10 -8Z', '#e98849') +
    p('M-73 -4H61L43 7H-61Z', navy) +
    p('M-48 11H45L6 50Z', milk, o(0.31))
  add(
    'bay',
    rect(0, 0, 1800, 540, sky) +
      e(1166, 400, 475, 475, glow) +
      e(1166, 415, 79, 79, '#fffdda') +
      many(19, () => e(r(0, 1800), r(100, 422), r(16, 203), r(1, 7), '#ffe6ab', o(0.32))) +
      hills +
      sea +
      [
        [494, 608, 0.76],
        [579, 587, 0.49],
        [1426, 636, 0.95],
        [1497, 573, 0.43],
        [437, 701, 1.42],
        [1275, 560, 0.29],
      ]
        .map(([x, y, k]) => g(yacht, at(x, y, k)))
        .join(''),
    0,
    0,
    1800,
    1000,
    0.63,
  )
  add(
    'raft',
    e(0, 21, 320, 15, navy, o(0.42)) +
      p('M-313 -8L-293 -27H273L311 -10L291 12L-280 18Z', leather) +
      p('M-315 -10L-273 -26H276L312 -10Z', milk) +
      many(22, (i) => rect(-291 + i * 26, -11, 24, 24, wood, 'rx="7"')) +
      l('M-276 0H266', navy, 4),
    -330,
    -32,
    662,
    72,
    1.1,
  )
  const lens = radial('lensBay', 'fffabf f68946 0f6c91 0b3557')
  add(
    'scope',
    rect(-44, -9, 123, 21, wood) +
      rect(-7, -13, 67, 28, gold) +
      rect(44, -21, 62, 43, wood) +
      rect(52, -24, 8, 48, gold) +
      e(104, 0, 11, 26, navy) +
      e(107, 0, 8, 22, lens) +
      e(108, -12, 3, 6, milk) +
      grip(-31, 9, 0.9) +
      grip(37, 14, 1),
    -52,
    -30,
    175,
    64,
    2,
  )
  add(
    'glass',
    e(0, 0, 200, 200, grad('porthole', '6facd0 ffd57c/.48 82d0d2/.49 16718f')),
    -202,
    -202,
    404,
    404,
    0.97,
  )
  add(
    'rim',
    e(0, 0, 198, 198, 'none', 'stroke="#192535" stroke-width="14"') +
      e(0, 0, 193, 193, 'none', 'stroke="url(#brass)" stroke-width="9"') +
      e(0, 0, 185, 185, 'none', 'stroke="#573329" stroke-width="3"') +
      l('M-170 -89Q-113 -196 4 -191', milk, 3),
    -208,
    -208,
    416,
    416,
    1.4,
  )
  add(
    'oar',
    p('M-5 0L-2 -139L-13 -151L-12 -205L12 -205L13 -151L4 -139L4 0Z', wood) +
      rect(-12, -194, 24, 13, coral),
    -15,
    -208,
    31,
    211,
  )
  add(
    'thumb',
    p(
      'M-96 346L-50 165Q-70 94 -33 77L-28 17Q-25 -18 -4 -16Q21 -17 18 14L14 72Q60 59 72 85L69 161L36 189L43 340Z',
      bronze,
    ) +
      p(
        'M-92 337L-42 158Q-67 85 -23 78L-25 16Q-17 -25 9 -8Q21 3 11 62L-1 105Q7 140 35 151L20 191L11 335Z',
        peach,
      ) +
      p('M-19 18Q-18 -9 -3 -6Q15 -6 10 15Q1 23 -19 18Z', skinLit) +
      many(3, (i) =>
        g(
          rect(0, 0, 70 - i * 6, 24, peach, 'rx="11"') + rect(2, 2, 17, 16, skinLit, 'rx="6"'),
          at(1, 71 + i * 25, 1, 0.06),
        ),
      ) +
      p('M-74 202L44 222L72 360H-115Z', milk) +
      l('M-78 222L48 240', '#1a5974', 15),
    -118,
    -22,
    202,
    384,
    1.3,
  )
  add(
    'needle',
    l('M0 4V48', ink, 2.2) +
      p('M-1 3H.55L-.1 51Z', '#ebffff') +
      e(0, 0, 1.6, 4, 'none', 'stroke="#183656" stroke-width="1.2"') +
      e(-0.4, 0, 1.4, 4, 'none', 'stroke="#ffffff" stroke-width=".84"'),
    -4,
    -6,
    8,
    58,
    2.1,
  )
  add(
    'thimble',
    p('M-11 8L-8 -12Q0 -15 8 -12L12 8Z', gold) +
      l('M-10 7H11', milk, 2) +
      many(9, (j) => e(-5 + 5 * (j % 3), -8 + Math.floor(j / 3) * 5, 1, 1, leather)),
    -14,
    -17,
    28,
    32,
    2.1,
  )
}

// The cloth for the simplified cut has folds and pigments, but no stitches.
// Only an edge in the exported mesh can become a seam.
function fabric(add) {
  const blue = grad('indigo', '155182 172350/.36 216488/.61 52a6ae/.79 ffe8b2/.8 9c6864')
  const under = grad('whalebone', 'b16b59 ffe4a0 f3c387 fff4cf b37e65')
  const back = grad('blueback', '5598af 21295a/.23 0b3665/.42 148b98/.65 9c645a')
  const ripple = grad('shine', 'ffeeaa/0/0 dffbf3/.37/.33 00062e/.53/.4 46609a/1/0', 1, 0.14)
  const folds = (x, y, n, len) =>
    many(n, (i) =>
      g(
        p('M-31 -15Q-68 75 -6 ' + len + 'Q14 82 56 -3Z', ripple, o(0.48 + 0.29 * Math.cos(i))),
        at(x + 71 * i, y, 1, -18 + 26 * Math.sin(i * 0.59)),
      ),
    )
  const stars = (x, y, n) =>
    many(n, (i) => {
      const u = x + i * 32,
        v = y + Math.sin(i * 0.73) * 25
      return e(u, v, 4, 5, gold) + e(u, v - 2, 2, 2, milk)
    })
  add(
    'clothbody',
    rect(70, 139, 1316, 650, back) +
      folds(110, 140, 19, 600) +
      p('M72 457Q637 645 1400 378V800H72Z', under) +
      folds(131, 535, 18, 334) +
      l('M72 457Q637 645 1400 378', gold, 10) +
      stars(121, 392, 36) +
      e(456, 467, 42, 23, navy) +
      e(456, 465, 28, 19, brass) +
      e(450, 464, 21, 19, deep) +
      e(442, 458, 9, 8, milk),
    70,
    139,
    1316,
    650,
    0.42,
  )
  add(
    'clothtail',
    rect(990, 20, 590, 288, blue) +
      folds(1043, 18, 8, 285) +
      p('M1063 0L1090 46Q1192 76 1328 160L1406 104L1344 4Z', under) +
      p('M1082 94L1152 192L1300 263L1306 315H1043Z', under) +
      stars(1120, 120, 5) +
      stars(1384, 136, 4),
    990,
    20,
    590,
    288,
    0.83,
  )
  add(
    'clothfin',
    rect(750, 390, 670, 220, blue) +
      folds(763, 387, 10, 260) +
      p('M751 477Q984 600 1410 399V611H750Z', under),
    750,
    390,
    670,
    220,
    0.48,
  )
  add(
    'squint',
    e(-12, -20, 6, 5, peach) +
      l('M-18 -21L-9 -19L-17 -17', hair, 1.9) +
      p('M-20 -7Q-19 4 -13 0L-12 -7Z', '#cf2939') +
      l('M-22 -8H-11', hair, 1.7),
    -24,
    -27,
    20,
    32,
    3,
  )
  add(
    'measure',
    grip(0, 0, 1.22) +
      p('M1 2Q-3 -30 -10 -29Q-15 -28 -9 -14L-8 2Z', peach) +
      l('M-9 -26L-7 -19', skinLit, 3),
    -19,
    -31,
    38,
    46,
    2,
  )
}
