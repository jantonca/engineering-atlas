// From the project root run node src/components/whale/art/contact.js
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { crew } from './crew.js'
import { g, at, defs, l, e, milk } from './brush.js'
import { lead, actor } from '../actors.ts'
const require = createRequire(import.meta.url)
export const sharp = require(require.resolve('sharp', { paths: [require.resolve('astro')] }))
if (import.meta.main) {
  const parts = {}
  crew((name, art) => (parts[name] = art))
  let page = ''
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 2; k++) {
      const effort = k ? 1 : 0
      const top = [
        [-130, -264],
        [-32, -288],
        [-80, -370],
        [-92, -272],
        [-130, -330],
      ][i]
      const feet = [
        [-36, 0],
        [37, -3],
      ]
      const c = lead(i, 0, 0, 1, k * 0.17, feet, top, [76, -280], effort, k * 0.68, [-14, -224])
      let ink = e(0, 0, 65, 6, '#294a76')
      for (const p of c.poles) {
        const path =
          'M' +
          p.top +
          'Q' +
          ((p.top[0] + p.bottom[0]) * 0.5 + 2 * p.bend) +
          ' ' +
          (p.top[1] + p.bottom[1]) * 0.5 +
          ' ' +
          p.bottom
        ink += l(path, '#552234', 13) + l(path, '#ed9a39', 9) + l(path, milk, 2)
      }
      actor(
        (name, x, y, s, a = 0, sy = s) =>
          (ink += g(parts[name], at(x, y, 1, (a * 180) / Math.PI) + ' scale(' + s + ' ' + sy + ')')),
        c,
      )
      page += g(ink, at(130 + 252 * i, 325 + k * 335))
    }
  }
  mkdirSync('.astro', { recursive: true })
  await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="3780" height="2070" viewBox="0 0 1260 690"><defs>${defs}</defs>${page}</svg>`,
    ),
  )
    .flatten({ background: '#ffe7bc' })
    .jpeg({ quality: 95 })
    .toFile('.astro/five.jpg')
}
