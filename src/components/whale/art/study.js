// Inspect the articulated parts at three times phone size.
import { noon } from './noon.js'
import { paints } from './paint.js'
import { defs, g, at, rect, l, p, ink, milk, coral } from './brush.js'
import { sharp } from './contact.js'
import { cloth } from './cloth.js'
import { crew } from './crew.js'
import { pattern } from './panels.js'
import { legs } from '../actors.ts'
import { limb } from '../geometry.ts'
const parts = {}
for (const draw of [crew, noon, paints]) draw((n, p) => (parts[n] = p))
const mesh = pattern(cloth((n, p) => (parts[n] = p)))
let out = ''
function put(name, x, y, s = 1, a = 0, h = s, cx = 0, cy = 0) {
  out += g(
    parts[name],
    'translate(' +
      x +
      ' ' +
      y +
      ') rotate(' +
      (a * 180) / Math.PI +
      ') scale(' +
      s +
      ' ' +
      h +
      ') translate(' +
      -cx +
      ' ' +
      -cy +
      ')',
  )
}
for (let i = 0; i < 2; i++) {
  let x = 100 + i * 210
  legs(
    put,
    [
      [x - 42, 274],
      [x + 30, 274],
    ],
    [x, 181],
    1,
    1,
    0,
    17,
  )
  put(i ? 'point' : 'beckon', x, 267, 1, 0.06)
  put('reading', x, 267, 1, 0.06)
  put(i ? 'listen' : 'shout', x, 104, i ? -1 : 1, i ? 0.16 : -0.07, 1, 0, -163)
  x = 474 + i * 173
  put('lemon', x, 93)
  put(i ? 'puzzled' : 'boy', x, 93, 1, i ? 0.23 : -0.05)
  limb(put, 'arm', [x - 16, 125], [x + 24, 132], 1)
  limb(put, 'arm', [x + 24, 132], [x + 30, i ? 125 : 73], 1)
  out += l('M' + (x - 14) + ' 94q14 105 92 12', ink, 2)
  put('cuff', x - 10, 123, 0.87, 0.2)
  put('rail', x, 147)
  put('camera', x + 65, i ? 125 : 73, 1, i ? 0.32 : 0)
  put('photo', x + 22, 204, 0.79, -0.1)
  for (const name of ['fluke', 'body', 'near']) put(name, x - 22, 213, 0.055, -0.1)
  put('peg', x + 22, 204, 0.79)
  put('slab', i * 195, 290, 0.76)
  put('foot', i * 195 + 80, 324)
  put('veil', 840 + i * 164, 170, 0.51)
  put(i ? 'coat' : 'paint', 840 + i * 164, 217, 0.85, -0.12)
  put('pot', 840 + i * 164, 316, 1.3)
}
for (const [j, key] of ['fine', 'simple'].entries())
  for (const part of ['tail', 'body', 'fin']) {
    const { points, fine, simple } = mesh[part]
    const faces = key === 'fine' ? fine : simple
    let paths = faces.map((f) => 'M' + f.map((i) => points[i]).join('L') + 'Z').join('')
    const id = part + j
    out += g(
      '<clipPath id="' +
        id +
        '">' +
        p(paths, milk) +
        '</clipPath>' +
        g(
          parts[{ body: 'body', tail: 'fluke', fin: 'near' }[part]],
          '',
          'clip-path="url(#' + id + ')"',
        ) +
        l(paths, '#ffdf8a', 2),
      at(j * 545, 365, 0.322),
    )
  }
await sharp(
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 602" width="1650" height="903"><defs>' +
      defs +
      '</defs>' +
      rect(0, 0, 1100, 602, '#90cfdf') +
      out +
      '</svg>',
  ),
)
  .png()
  .toFile('/private/tmp/atlas-guide-18-run/parts.png')
