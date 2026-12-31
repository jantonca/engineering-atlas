// Run node src/components/maze/art/prints.js from the root after day.js
// and ears.js. These are the reduced-motion and script-free pictures.
import {createCanvas,loadImage} from './node.js'
import {writeFileSync} from 'node:fs'
import {stage,width,height} from '../stage.ts'
import {printAt} from '../season.ts'
import poses from '../day/poses.json' with {type:'json'}
import tiles from '../plates/tiles.json' with {type:'json'}
const file=name=>new URL('../day/'+name,import.meta.url)
const load=name=>loadImage(file(name+'.webp').pathname)
const art={cast:await load('../plates/cast'),extra:await load('poses'),ears:await load('ears'),poses,tiles}
for(const kind of process.argv.length>2?process.argv.slice(2):Object.keys(printAt)){
  const show=(await import('../'+kind+'.ts'))[kind]
  for(const small of [false,true]){
    art.field=await load(small?'portrait':'valley')
    const scale=small?1.45:1
    const canvas=createCanvas(Math.round(width(small)*scale),Math.round(height*scale))
    const c=canvas.getContext('2d')
    c.scale(scale,scale)
    for(const [i,t] of printAt[kind].entries()){
      show(stage(c,art,small,t),i)
      writeFileSync(file('still-'+kind+i+(small?'-m':'')+'.webp'),canvas.toBuffer('image/webp',77))
    }
  }
}
