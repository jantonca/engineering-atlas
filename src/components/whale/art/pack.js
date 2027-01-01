import { writeFileSync } from 'node:fs'
import { sharp } from './contact.js'
import { defs } from './brush.js'
const file = (name) => new URL('../plates/' + name, import.meta.url).pathname
export async function pack(name, width, parts) {
  const pad = 7,
    layout = {},
    rows = [],
    inputs = []
  for (const { name, picture, x, y, w, h, d } of parts.sort((a, b) => b.d * b.h - a.d * a.h)) {
    const W = Math.round(w * d),
      H = Math.round(h * d)
    let row = rows.find((r) => r.x + W + 2 * pad <= width)
    if (!row) {
      row = { x: pad, y: rows.reduce((v, r) => v + r.h, 0) + pad, h: H + 2 * pad }
      rows.push(row)
    }
    const svg =
      '<svg width="' +
      W +
      '" height="' +
      H +
      '" viewBox="' +
      [x, y, w, h].join(' ') +
      '" xmlns="http://www.w3.org/2000/svg"><defs>' +
      defs +
      '</defs>' +
      picture +
      '</svg>'
    const input = await sharp(Buffer.from(svg)).png().toBuffer()
    inputs.push({ input, left: row.x, top: row.y })
    layout[name] = { x, y, w, h, u: row.x, v: row.y, W, H }
    row.x += W + 2 * pad
  }
  const height = rows.reduce((v, r) => v + r.h, 0)
  const out = await sharp({ create: { width, height, channels: 4, background: '#0000' } })
    .composite(inputs)
    .webp({ quality: 87, alphaQuality: 85, smartSubsample: true, effort: 5 })
    .toBuffer()
  writeFileSync(file(name + '.json'), JSON.stringify(layout) + '\n')
  writeFileSync(file(name + '.webp'), out)
  console.log(name, width, height, out.length)
}
