// Temporary Node canvas for the prints. No runtime package needed.
// mkdir -p .astro/maze-art
// pnpm --dir .astro/maze-art add --ignore-scripts @napi-rs/canvas@0.1.80
import {createRequire} from 'node:module'
const require=createRequire(process.cwd()+'/.astro/maze-art/package.json')
const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas')
globalThis.Path2D=Path2D
globalThis.OffscreenCanvas=class {
  constructor(w,h){this.canvas=createCanvas(w,h)}
  getContext(type){return this.canvas.getContext(type)}
}
export {createCanvas,loadImage}
