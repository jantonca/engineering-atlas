// Node setup as in stills.js. Run node src/components/flock/art/pasture.js
// then node src/components/flock/art/hands.js and node src/components/flock/art/prints.js from the repo root.
import {createRequire} from 'node:module'
import {writeFileSync} from 'node:fs'
const require=createRequire(process.cwd()+'/.astro/flock-art/package.json')
export const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas')
export const file=name=>new URL('../pasture/'+name,import.meta.url).pathname
export function write(canvas,name,quality=85) {
  writeFileSync(file(name+'.webp'),canvas.toBuffer('image/webp',quality))
}
globalThis.Path2D=Path2D
globalThis.OffscreenCanvas=class {
  constructor(w,h){this.canvas=createCanvas(w,h)}
  getContext(type){return this.canvas.getContext(type)}
  transferToImageBitmap(){return this.canvas}
}
