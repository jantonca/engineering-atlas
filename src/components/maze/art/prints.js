// Run node src/components/maze/art/prints.js from the root after day.js
// ears.js and autumn.js. These are the reduced-motion and script-free pictures.
import {createCanvas,loadImage} from './node.js'
import {sharp} from './contact.js'
import {writeFileSync} from 'node:fs'
import {stage,width,height} from '../stage.ts'
import {printAt} from '../chapters.ts'
import autumn from '../day/autumn.json' with {type:'json'}
import poses from '../day/poses.json' with {type:'json'}
import tiles from '../plates/tiles.json' with {type:'json'}
const file=name=>new URL('../day/'+name,import.meta.url)
const load=name=>loadImage(file(name+'.webp').pathname)
const art={props:{image:await load('autumn'),banks:await load('banks'),tiles:autumn},cast:await load('../plates/cast'),extra:await load('poses'),ears:await load('ears'),poses,tiles}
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
      const target=file('still-'+kind+i+(small?'-m':'')+'.webp')
      if(kind==='wait'||kind==='decide'){
        await sharp(canvas.toBuffer('image/png')).webp({quality:68,effort:6}).toFile(target.pathname)
      }else writeFileSync(target,canvas.toBuffer('image/webp',77))
    }
  }
}
