import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
export const sharp = require(require.resolve('sharp',{paths:[require.resolve('astro')]}))

export function source(name) {
  return readFileSync(new URL(name+'.svg', import.meta.url),'utf8')
    .replace(/^<svg[^>]*>|<\/svg>\s*$/g,'')
}
export function terry(svg) {
  return svg.replace(/<path [^>]*data-pile="(\w+) (\w+)"[^>]*\/>/g,(tag,lit,shade)=>{
    const d = tag.match(/ d="([^"]+)"/)[1]
    const pile = tag.includes('data-nap') ? `<path d="${d}" fill="url(#terry)" opacity=".6"/>` : ''
    return tag + pile + `<g fill="none" stroke-linecap="round">
      <path d="${d}" stroke="#${shade}" stroke-dasharray=".7 4 1 3" stroke-width="3" opacity=".5"/>
      <path d="${d}" stroke="#${lit}" stroke-dasharray="1 2 .8 4" stroke-width="2.4" opacity=".85"/></g>`
  })
}
export function paint(defs, body, x,y,w,h,k=1) {
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(w*k)}" height="${Math.round(h*k)}" viewBox="${x} ${y} ${w} ${h}">
  <defs>${defs}</defs>${body}</svg>`
  return sharp(Buffer.from(svg.replaceAll(' href=', ' xlink:href=')))
}
export function use(key,x=0,y=0,angle=0,s=1,sy=s,shear=0,opacity=1){
  return `<use href="#${key}" opacity="${opacity}" transform="translate(${x} ${y}) rotate(${angle}) matrix(${s} 0 ${shear} ${sy} 0 0)"/>`
}
