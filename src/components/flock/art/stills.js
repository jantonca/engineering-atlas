// Use the same Canvas drawings as playback. The Node canvas shim is only
// needed for regeneration, never by Astro or the delivered page.
// mkdir -p .astro/flock-art
// pnpm --dir .astro/flock-art add --ignore-scripts @napi-rs/canvas@0.1.80
// node src/components/flock/art/render.js && node src/components/flock/art/stills.js
import {createRequire} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
import {field} from '../field.ts'
import {match} from '../pitch.ts'
import {drawings} from '../sheep.ts'
import {picture} from '../picture.ts'
import {finish,replay} from '../story.ts'
const require=createRequire(process.cwd()+'/.astro/flock-art/package.json')
const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas')
globalThis.Path2D=Path2D
globalThis.OffscreenCanvas=class {
  constructor(w,h){this.canvas=createCanvas(w,h)}
  getContext(type){return this.canvas.getContext(type)}
  transferToImageBitmap(){return this.canvas}
}
const sheets=drawings(1.45)
globalThis.document={createElement:()=>createCanvas(1,1)}
const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const people=await loadImage(file('people.webp'))
const boxes=JSON.parse(readFileSync(file('tiles.json')))
for(const phone of [false,true]){
  const scene=field(phone)
  const {W,H,margin}=scene
  const name=phone?'tall':'wide'
  const land=await loadImage(file(name+'.webp'))
  const fence=await loadImage(file(name+'-fence.webp'))
  const canvas=createCanvas(W,H)
  const movie=picture(canvas,scene,match(scene),{land,fence,people,boxes},sheets)
  movie.size(W+margin*2,H,1)
  movie.draw(finish())
  writeFileSync(file(name+'-end.webp'),canvas.toBuffer('image/webp',91))
  movie.size(W+margin*2,H,.45)
  movie.draw(replay())
  writeFileSync(file(name+'-start.webp'),canvas.toBuffer('image/webp',72))
}
