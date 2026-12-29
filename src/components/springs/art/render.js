// Run from the repository root with Node 24 and the installed project dependencies.
// node src/components/springs/art/render.js
import { writeFileSync } from 'node:fs'
import { landscape } from './landscape.js'
import { paint, sharp, source, use, terry } from './brush.js'
import { head } from './heads.js'
import { shrug } from './arms.js'
import { walkers } from '../walk.ts'

const file=name=>new URL('../plates/'+name,import.meta.url).pathname

if(!process.argv.includes('--actors')){
  for(const small of [true,false]){
    const terrain=await landscape(small).png().toBuffer()
    const name=small?'portrait':'wide'
    await sharp(terrain).webp({quality:91}).toFile(file(name+'.webp'))
    await sharp(terrain).resize({width:560}).blur(7).webp({quality:80}).toFile(file(name+'-soft.webp'))
  }
}
const defs=terry(['fabric','legs','bathers','visitors','snow'].map(source).join(''))
const boxes={}, tiles=[]
async function add(key,body=use(key),left=-275,top=-490,w=550,h=540,k=1.38){
  const {data,info}=await paint(defs,body,left,top,w,h,k)
    .trim({threshold:1,background:'#00000000'}).png().toBuffer({resolveWithObject:true})
  const {width,height,trimOffsetLeft:x,trimOffsetTop:y}=info
  if(!x||!y||width-x>=Math.round(k*w)||height-y>=Math.round(k*h))throw Error('Check bounds of '+key)
  tiles.push({key,data,width,height,x:left-x/k,y:top-y/k,k})
}
for(const id of Object.keys(walkers)){
  await add(id)
  const skin=id==='search'||id==='ice'?'umber':'calf'
  await add(id+'Neck',`<path fill="url(#${skin})" d="M-20 -21H18L21 20L7 35L-21 21Z"/>`,-36,-40,72,90)
  for(let i=0;i<=7;i++)await add(id+i,terry(head(id,i)),-102,-132,204,206,1.65)
}
for(let i=0;i<=12;i++)await add('shrug'+i,terry(shrug(i/12)),-210,-110,440,380)
for(const key of ['leg','tan','shoe','slipper','sunken','palm','whiteBack','float','sleeve','giggle','balance','towel','reach','roll','rest','beard','kick','steamPlume','track','touch','breath']){
  await add(key,use(key),-266,-250,540,540)
}
for(const key of ['shadow','spindrift']) await add(key,use(key),-420,-100,670,250,.9)
await add('near-bank',use('near-bank'),-32,-32,680,172,1)
let left=4,top=4,bottom=4
const parts=[]
for(const {key,data,width,height,x,y,k} of tiles.sort((a,b)=>b.height-a.height)){
  if(left+width>2044){left=4;top=bottom}
  boxes[key]=[left,top,width,height,+x.toFixed(2),+y.toFixed(2),k]
  parts.push({input:data,left,top})
  left+=width+7
  bottom=Math.max(bottom,top+height+7)
}
writeFileSync(file('tiles.json'),JSON.stringify(boxes,null,0)+'\n')
await sharp({create:{width:2048,height:bottom,channels:4,background:'#0000'}}).composite(parts)
  .webp({quality:90,alphaQuality:85,effort:5}).toFile(file('cast.webp'))
await paint(source("hand"),use("close-up"),-54,-8,534,476,2).webp({quality:93}).toFile(file("hand.webp"))
await import('./stills.js')
