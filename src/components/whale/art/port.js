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
  grad,
  radial,
  ink,
  milk,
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
  wood,
  coral,
} from './brush.js'
import { eveningProps } from './evening.js'
import { shoe, grip } from './crew.js'
import { shoal, fold, caller } from './harbour.js'
import { spectators, harbour, windowBay } from './street.js'
import { fish as total } from '../acts.ts'

const paper = grad('page', 'fffef4 fffce6 ffefbd', 0.22, 1),
  shade = '#325993'
const arm = (d, w) =>
  l(d, bronze, w, 'stroke-linecap="round"') + l(d, peach, w * 0.71, 'stroke-linecap="round"')
function orders(done, fish) {
  if (done) {
    return g(
      rect(-4, 4, 69, 93, navy, o(0.4)) +
        rect(0, 0, 69, 93, paper, 'stroke="#b88b53" stroke-width="1"') +
        g(
          fish.map((f) => rect(n(f.x * 0.109), n(f.y * 0.112), 2, 1.52, f.color)).join(''),
          'translate(70 0) rotate(90)',
        ) +
        p('M53 93L69 79V93Z', '#d1b67c') +
        p('M53 93L53 79H69Z', '#fff'),
      at(44, -128, 0.91, -10),
    )
  }
  // A continuous strip, with each curl casting a shadow on the next.
  let roll = ''
  const lengths = [41, 72, 156]
  lengths.push(total - lengths.reduce((a, b) => a + b))
  const curves = [
    [
      [54, -139],
      [46, -62],
      [87, -23],
      [151, -29],
      [51, -3],
      [51, -3],
      [41, -22],
      [18, 25],
    ],
    [
      [151, -29],
      [197, -29],
      [234, -82],
      [290, -82],
      [18, 25],
      [20, 25],
      [21, 21],
      [20, 23],
    ],
    [
      [290, -82],
      [488, -81],
      [254, 6],
      [122, 9],
      [20, 23],
      [-75, 12],
      [5, -22],
      [3, -23],
    ],
    [
      [122, 9],
      [-70, 10],
      [151, 91],
      [383, 33],
      [3, -23],
      [-82, -18],
      [-31, 28],
      [6, 26],
    ],
  ]
  for (let [j, points] of curves.entries()) {
    const atT = (i, t) =>
      points[i].map(
        (q, v) =>
          q * (1 - t) ** 3 +
          3 * points[i + 1][v] * t * (1 - t) ** 2 +
          3 * points[i + 2][v] * t * t * (1 - t) +
          points[i + 3][v] * t ** 3,
      )
    const pt = (t, f) => atT(0, t).map((v, k) => n(v + atT(4, t)[k] * f))
    let d =
      'M' +
      pt(0, 0) +
      many(70, (i) => 'L' + pt((i + 1) / 70, 0)) +
      many(71, (i) => 'L' + pt(1 - i / 70, 1)) +
      'Z'
    const rule = many(lengths[j], (i) => {
      const t = (i + 0.48) / lengths[j]
      return 'M' + pt(t, 0.08) + 'L' + pt(t, 0.16) + 'M' + pt(t, 0.22) + 'L' + pt(t, r(0.59, 0.92))
    })
    roll +=
      p(d, shade, 'transform="translate(-16 9)" opacity=".77"') +
      p(d, [paper, '#ebce93', paper, '#fff9dc'][j], 'stroke="#966645" stroke-width="1.3"') +
      l(rule, navy, j === 0 ? 0.85 : 0.51, o(j === 0 ? 0.8 : 0.57)) +
      l('M' + pt(0, 0.05) + many(70, (i) => 'L' + pt((i + 1) / 70, 0.05)), ochre, 0.9)
  }
  return roll
}
function visitor(done) {
  // The visitor has a folded street map and one raised finger.
  const question =
    arm('M16 -107L45 -92L45 -147', 13) +
    g(
      p(
        'M50 -143Q42 -160 49 -163L55 -181Q59 -184 60 -179L59 -165Q74 -168 70 -155L62 -142Z',
        peach,
      ) + l('M67 -163L64 -157L55 -158M54 -163V-155', bronze, 1.7),
      'translate(-11 0)',
    )
  return (
    p('M-30 -69L17 -63L11 -12L-6 -9L-9 -47L-25 -12H-39Z', bronze) +
    shoe(-33, -4, 0.81) +
    shoe(4, -6, 0.86, 0, -1) +
    g(question, done ? 'rotate(42 16 -107)' : '') +
    p(
      'M-22 -130L14 -132Q30 -122 18 -88L35 -47Q3 -29 -53 -51L-34 -103Q-42 -118 -22 -130Z',
      '#fcfaf0',
    ) +
    many(7, (i) =>
      l(
        'M' + (-33 - i * 1.7) + ' ' + (-116 + 10 * i) + 'q32 8 ' + (55 + i * 3) + ' 1',
        '#278290',
        4,
      ),
    ) +
    p('M-12 -159L-14 -129Q6 -119 8 -136L23 -139L29 -153L34 -155L21 -178L-9 -174Z', peach) +
    e(17, -157, 4, 5, milk) +
    e(19, -159, 2.3, 3, deep) +
    l('M12 -165Q17 -170 23 -166', hair, 1.7) +
    p(done ? 'M13 -147Q20 -145 26 -148Q20 -137 13 -147' : 'M19 -144Q22 -151 26 -144Z', plum) +
    p(
      'M28 -171Q22 -191 2 -183Q-15 -194 -24 -175Q-45 -177 -40 -156Q-55 -130 -21 -135L-12 -137L-4 -159L4 -156L7 -172Z',
      hair,
    ) +
    e(-3, -155, 5, 6, peach) +
    e(-5, -149, 3, 3, brass) +
    l('M-31 -176Q-14 -158 -23 -139', sun, 4) +
    p('M-9 -115L18 -105L47 -114L51 -75L17 -65L-14 -76Z', '#f7d189') +
    p('M-9 -115L18 -105L17 -65L-14 -76Z', sun) +
    l('M-7 -89L9 -100L24 -87L47 -97', '#4299b1', 4) +
    arm('M-28 -98L-24 -66L8 -87', 14) +
    grip(9, -88, 0.79, 79)
  )
}

// Each group has one hundred strings. Export both ends of the journey.
export function port(add) {
  const fish = shoal(total)
  const groups = [
    [194, 208, 146, 106, 8],
    [263, 411, 108, 78, -77],
    [445, 345, 73, 159, 182],
    [611, 176, 136, 79, 166],
    [658, 413, 82, 111, -91],
  ]
  const points = fish.map(({ x, y, a, k, color }, i) => {
    const j = i % 100,
      [u, v, w, h, angle] = groups[Math.floor(i / 100)]
    const phi = j * 2.39996,
      rad = Math.sqrt((j + 0.42) / 100)
    return [
      x,
      y,
      a / 57.3,
      k,
      u + Math.cos(phi) * w * rad,
      v + Math.sin(phi) * h * rad,
      (angle + (j % 13 === 0 ? 135 : 0) + r(-24, 24)) / 57.3,
      0,
      ...[1, 3, 5].map((j) => parseInt(color.slice(j, j + 2), 16) / 255),
    ].map(n)
  })
  for (let i = 0; i < 2; i++) {
    add('girl' + i, visitor(i), -66, -201, 155, 207, 1.35)
    add(
      'list' + i,
      orders(i, fish),
      i ? 32 : -10,
      i ? -153 : -160,
      i ? 105 : 462,
      i ? 126 : 260,
      i ? 1.28 : 0.68,
    )
    const print = points
      .map((row, j) =>
        g(
          fold.replace('id="fold"', 'color="' + fish[j].color + '"'),
          at(...row.slice(i ? 0 : 4, i ? 2 : 6), 1, row[i ? 2 : 6] * 57),
        ),
      )
      .join('')
    add(
      'catch' + i,
      rect(12, 13, 800, 530, shade, o(0.32)) +
        rect(0, 0, 800, 520, milk) +
        rect(30, 26, 740, 447, sky) +
        print,
      0,
      0,
      819,
      552,
      0.23,
    )
  }
  add(
    'bonnet',
    fold.replace('id="fold"', 'color="#fa5731"') +
      p('M-10 -4L-8 -10L-1 -11L2 -5Z', gold) +
      l('M-10 -7L2 -7', navy, 1.5) +
      e(-5, -5, 10, 1.1, brass),
    -16,
    -13,
    32,
    21,
    5,
  )
  add(
    'note',
    rect(-22, -31, 44, 62, milk) +
      l('M-14 -18H12M-14 -10H17M-14 -2H12M-14 6H14M-14 14H3', ink, 1.9),
    -23,
    -32,
    46,
    64,
    1.4,
  )
  const assistant = caller(true, true)
  add('coatOnly', assistant.plain, -62, -170, 133, 122, 0.99)
  add(
    'reply',
    arm('M19 -128L54 -96L97 -85', 18) +
      grip(98, -84, 0.9, 6) +
      assistant.plain +
      grip(54, -120, 0.9, 46),
    -62,
    -170,
    182,
    122,
    1.15,
  )
  add('clerk', assistant.head.replaceAll('#341e30', '#7e3f1e'), -96, -277, 195, 145, 1.17)
  add(
    'baby',
    p('M-21 -38Q-4 -53 17 -34Q36 -19 23 12Q12 36 -7 25Q-37 12 -21 -38Z', milk) +
      p('M-23 -22Q2 -4 27 -9Q21 30 3 29Q-24 25 -23 -22Z', '#69d3ca') +
      l('M22 0L-9 14M17 12L-4 22', milk, 3) +
      e(-5, -35, 23, 22, peach) +
      e(16, -30, 5, 5, skinLit) +
      l('M-22 -50Q-9 -56 -13 -63Q-19 -68 -21 -62', hair, 3) +
      l('M-25 -34q4 -7 8 -1M-13 -37q4 -7 9 -1', ink, 2.3) +
      p('M-23 -29Q-15 -25 -4 -32Q-12 -11 -23 -29Z', plum) +
      l('M-18 -24L-11 -25', '#ff8166', 3) +
      arm('M-15 -11L-37 -36', 9) +
      e(-38, -38, 6, 6, peach),
    -46,
    -70,
    81,
    109,
    1.16,
  )
  add(
    'azure',
    rect(0, 0, 800, 530, sky) +
      g(harbour(), 'translate(0 535) scale(1.47 1.5) translate(-788 -766)'),
    0,
    0,
    800,
    530,
    0.56,
  )
  add(
    'house',
    p('M0 0L210 121V539L0 663Z', chalk) +
      windowBay(51, 193, 82, 133, 5, true) +
      p('M0 436L203 395V542L0 663Z', '#34598a') +
      l('M0 429L206 390', milk, 14),
    0,
    -1,
    223,
    664,
    0.51,
  )
  add('cat', g(spectators('cat'), at(-1539, -546)), -38, -83, 110, 122, 1.38)
  cargo(add)
  evening(add)
  eveningProps(add)
  return points
}
function cargo(add) {
  const deepBlue = grad('foldBlue', '84ceca 295c8b 112355/.56 0c153a 167485', 0.18, 0.96)
  const silk = grad('silkLine', '86fff7/0/.04 fff7d3/.51/.23 162661/1/.05', 1, 0.07)
  add(
    'silk',
    rect(0, 0, 500, 152, deepBlue) +
      many(12, (i) => g(p('M0 0Q-15 35 50 160Q30 72 49 -4Z', silk), at(i * 44, 0))) +
      many(5, (i) =>
        g(
          l('M0 2L50 142L100 2', brass, 1.3, 'stroke-dasharray="3 3"') +
            e(6, 8, 6, 6, gold) +
            e(6, 8, 2, 2, ink),
          at(i * 100, 0),
        ),
      ) +
      many(6, (i) =>
        g(l('M0 23Q32 46 67 6L103 36', milk, 1.1, o(0.68)) + e(37, 32, 2, 2, brass), at(i * 87, 0)),
      ) +
      l('M0 2H500M0 147H500', sun, 3),
    0,
    0,
    500,
    152,
    1.07,
  )
  add(
    'parcel',
    p('M-107 -41L-87 -84H102L93 -16L-100 -4Z', deepBlue) +
      many(4, (i) => l('M-104 ' + (-10 - i * 7) + 'h197', '#75c9cf', 3)) +
      l('M-106 -35L-3 -40L103 -84M-84 -84L-3 -40L-4 -6', sun, 1.7) +
      e(-3, -40, 5, 5, gold),
    -110,
    -87,
    217,
    88,
    1.03,
  )
  add(
    'box',
    p('M-81 -1L-61 -44H81L62 0Z', wood) +
      p('M-72 -6L-56 -39H71L58 -6Z', '#331c2e') +
      p('M61 0L82 -44L82 31L62 78Z', '#995130') +
      rect(-80, 0, 145, 78, grad('case', 'fff0a6 f3b653 ab5728')) +
      many(7, (i) => l('M-79 ' + (8 + 9 * i) + 'q52 -5 142 1', '#9b5727', 0.88, o(0.33))) +
      [-80, 52]
        .map((x) =>
          g(rect(0, 0, 13, 78, wood) + e(6, 11, 3, 3, gold) + e(6, 65, 3, 3, gold), at(x, 0)),
        )
        .join('') +
      rect(-81, -3, 148, 8, gold) +
      rect(-18, 1, 24, 26, leather, 'rx="4"') +
      e(-6, 16, 4, 5, gold),
    -84,
    -46,
    170,
    127,
    1.21,
  )
  add(
    'lid',
    p('M-84 0L-64 -48H84L66 0Z', '#fdbc61') +
      l('M-82 -2H66L84 -47H-64Z', leather, 3) +
      l('M-74 -3l19 -43M52 -2L70 -46', gold, 9),
    -87,
    -52,
    176,
    56,
    1.03,
  )
  add(
    'boat',
    p('M-191 -46L185 -56L152 2H-126Z', navy) +
      p('M-178 -36L176 -50L160 -19H-154Z', coral) +
      l('M-194 -48L187 -57', milk, 7) +
      e(0, 7, 172, 7, milk, o(0.63)),
    -200,
    -63,
    400,
    81,
    0.65,
  )
  add(
    'bag',
    e(0, -48, 62, 46, coral) +
      p('M-21 -93L-36 -122L0 -115L24 -125L19 -92Z', coral) +
      l('M-19 -94H18M-16 -88H21', brass, 5) +
      l('M-21 -89Q-60 -38 -11 -5', skinLit, 4),
    -66,
    -131,
    132,
    135,
    1.07,
  )
}
function evening(add) {
  const sky = grad('twilight', '080f36 192868/.37 655897/.78 ffa660')
  const sea = grad('nightsea', '266595 142858/.44 091833')
  const glow = radial('halo', 'fff1a0/0/.93 ffb935/.3/.43 ff7631/1/0')
  let view =
    rect(0, 0, 1200, 346, sky) +
    rect(0, 344, 1200, 170, sea) +
    many(270, () => e(r(0, 1200), r(0, 263), r(0.45, 1.65), 1.4, milk, o(r(0.26, 0.96)))) +
    p('M0 246L225 302L405 283L652 326L814 272L915 303L1200 196V347H0Z', '#2e3569')
  for (let i = 0; i < 51; i++) {
    const h = r(14, 44) + Math.abs(25 - i) ** 2 * 0.087
    view += g(
      rect(0, -h, 25, h, i % 3 ? '#15204d' : '#414074') +
        p('M-3 ' + -h + 'l14 -13l17 13', ink) +
        many(5, () => rect(r(1, 20), -r(9, h), 4, 6, r(0, 1) < 0.7 ? '#ffb35e' : '#fff1a1')),
      at(i * 24, 348),
    )
    if (i % 3 === 0)
      view += many(28, () =>
        e(i * 24 + r(-12, 12), r(353, 505), r(2, 16), r(0.5, 2), brass, o(r(0.09, 0.64))),
      )
  }
  view += many(480, () => e(r(0, 1200), r(349, 510), r(3, 32), 1.6, '#65afdf', o(0.39)))
  add('night', view, 0, 0, 1200, 510, 0.68)
  add(
    'lantern',
    e(0, 0, 60, 60, glow) +
      e(0, 0, 10, 15, '#ff772f') +
      e(-1, 0, 7, 13, '#ffed90') +
      rect(-7, -16, 14, 4, navy) +
      rect(-6, 13, 13, 4, brass),
    -62,
    -62,
    124,
    124,
    1,
  )
  add(
    'bell',
    p('M-37 3Q-26 -5 -25 -32Q-22 -62 0 -62Q26 -62 26 -21L38 4Z', gold) +
      e(1, 3, 39, 8, leather) +
      e(0, 7, 8, 8, brass),
    -42,
    -64,
    84,
    82,
    1.07,
  )
}
