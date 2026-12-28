import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

// Use the same rasteriser as Astro. This code only runs when redrawing the plates.
const require = createRequire(import.meta.url)
export const sharp = require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
const defs = readFileSync(new URL('defs.svg',import.meta.url),'utf8')

export function render(content,x,y,w,h,scale=1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w*scale}" height="${h*scale}" viewBox="${x} ${y} ${w} ${h}">${defs}${content}</svg>`
  return sharp(Buffer.from(svg))
}
