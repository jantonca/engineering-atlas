import { readFileSync } from 'node:fs'
import { sharp, paint } from './brush.js'
import { scene } from '../scene.ts'
import { replay, phone } from '../phone.ts'

const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const boxes=JSON.parse(readFileSync(file('tiles.json')))
const cast=readFileSync(file('cast.webp'))
const images={}
for(const small of [false,true]){
  const name=small?'portrait':'wide'
  const view=small?{small,width:930,height:1756}:{small,width:1856,height:870}
  const {width,height}=view
  const terrain=await sharp(file(name+'.webp')).resize(width,height,{fit:'fill'}).png().toBuffer()
  let art=''
  scene((key,x,y,a=0,w=1,h=w,s=0,opacity=1)=>{
    const [left,top,width,height,dx,dy,k]=boxes[key]
    images[key]??=sharp(cast).extract({left,top,width,height}).png().toBuffer()
    art+=`<image href="data:image/png;base64,@${key}@" transform="translate(${x} ${y}) rotate(${a}) matrix(${w} 0 ${s} ${h} 0 0)" x="${dx}" y="${dy}" width="${width/k}" height="${height/k}" opacity="${opacity}"/>`
  },view,phone(replay(true)),9.4)
  for(const [key,buffer] of Object.entries(images))art=art.replaceAll('@'+key+'@',(await buffer).toString('base64'))
  const input=await paint('',art,0,0,width,height).png().toBuffer()
  await sharp(terrain).composite([{input}]).webp({quality:91}).toFile(file(name+'-end.webp'))
}
