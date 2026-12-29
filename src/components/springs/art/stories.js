// Run after day.js, and after changing any beat composition.
import { sharp,paint } from './brush.js'
import { readFileSync } from 'node:fs'
import { picture } from '../picture.ts'

const dir=name=>new URL('../day/'+name+'.webp',import.meta.url).pathname
// The child's costume and the paper cargo both have a drawing called "roll".
const cache=new Map(),costumes=new Map()
const atlas=new URL('../plates/cast.webp',import.meta.url).pathname
const tiles=JSON.parse(readFileSync(new URL('../plates/tiles.json',import.meta.url)))
async function bitmap(name){
  if(!cache.has(name)){
    const buf=await sharp(dir(name)).png().toBuffer()
    cache.set(name,'data:image/png;base64,'+buf.toString('base64'))
  }
  return cache.get(name)
}
for(const [kind,scene] of Object.entries(picture)){
  for(let i=0;i<5;i++)for(const s of [false,true]){
    const w=s?780:1500,h=s?1040:640
    let body=''
    for(const item of scene(i,1,s).art){
      if('parts' in item){
        body+='<g transform="translate('+item.x*w/100+' '+item.y*h/100+') scale('+item.k+')">'
        for(const part of item.parts){
          const {key,x,y,angle,w,h,shear,alpha}=part
          const [left,top,width,height,dx,dy,r]=tiles[key]
          if(!costumes.has(key))costumes.set(key,'data:image/png;base64,'+(await sharp(atlas).extract({left,top,width,height}).png().toBuffer()).toString('base64'))
          body+=`<image href="${costumes.get(key)}" transform="translate(${x} ${y}) rotate(${angle}) matrix(${w} 0 ${shear} ${h} 0 0)" opacity="${alpha}" x="${dx}" y="${dy}" width="${width/r}" height="${height/r}"/>`
        }
        body+='</g>'
      }else if('d' in item){
        body+=item.width===0?`<path d="${item.d}" fill="${item.fill}"/>`:`<path d="${item.d}" stroke="${item.fill}" stroke-width="${item.width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      }else{
        const {name,x,y,angle,alpha}=item,a=item.w*w/100,b=item.h*h/100
        body+='<image href="'+await bitmap(name)+'" transform="translate('+x*w/100+' '+y*h/100+') rotate('+angle+')" opacity="'+alpha+'" preserveAspectRatio="none" x="'+(-a/2)+'" y="'+(-b/2)+'" width="'+a+'" height="'+b+'"/>'
      }
    }
    await paint('',body,0,0,w,h).webp({quality:89}).toFile(dir('still-'+(s?'m-':'')+kind+i))
  }
}
