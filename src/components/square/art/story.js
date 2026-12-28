// Run node src/components/square/art/story.js after render.js. Rebuilds
// the story sheet, close views, script-free end frames and server view.
import {readFileSync, writeFileSync} from 'node:fs'
import {sharp,render} from './output.js'
import {background,devices} from './street.js'
import {sky} from './daylight.js'
import {staff} from './staff.js'
import {cast,courtyard,sunshine} from './clearing.js'
import {dimensions,margins} from '../trace.ts'
import {finish, scene, wide, tall} from '../paint.ts'
import {group} from './brush.js'

import {fileURLToPath} from 'node:url'
const file=name=>fileURLToPath(new URL('../plates/'+name,import.meta.url))
const save=(name,img,quality=85)=>img.webp({quality,alphaQuality:74,effort:5}).toFile(file(name+'.webp'))
const art=[],bounds={}
const add=(key,d,x,y,w,h,res=1)=>art.push({key,d,x,y,w,h,res})
devices(add)
staff(add)
cast(add)
if(!process.argv.includes('--stills')){
  const sheet=[]
  let left=0,top=0,height=0
  for(const {key,d,x,y,w,h,res} of art.sort((a,b)=>b.h*b.res-a.h*a.res)){
    const W=w*res,H=h*res
    if(left+W>2048){left=0;top=height}
    sheet.push({input:await render(sky+d,x,y,w,h,res).png().toBuffer(),left,top})
    bounds[key]=[left,top,W,H,x,y,res]
    left+=W+4
    height=Math.max(height,top+H+4)
  }
  await save('story',sharp({create:{width:2048,height,channels:4,background:'#0000'}}).composite(sheet),84)
  writeFileSync(file('story.json'),JSON.stringify(bounds))
  for(const m of [true,false]){
    const prefix=m?'phone-':''
    const {w,h}=dimensions(m)
    const {mx,my}=margins(m)
    const wet=(await sharp(file('wet.webp')).png().toBuffer()).toString('base64')
    const paving=`<image x="${m?-520:-500}" y="${m?-156:-490}" width="${m?1600:2560}" height="${m?1180:1888}" href="data:image/png;base64,${wet}"/>`

    for(const [name,d] of [['street',background(m)],['plaza',sky+paving+courtyard(m)],['day',sky+paving+sunshine(m)]]){
      await save(prefix+name,render(d,-mx,-my,w+2*mx,h+2*my,m?1.5:1),83)
    }
  }
}

// Read the packed crops once. The same draw commands also make the
// reduced-motion views, with the labels left for HTML.
import {story,startsFor} from '../storyboard.ts'
const plan=JSON.parse(readFileSync(file('plan.json')))
const tiles=JSON.parse(readFileSync(file('story.json')))
const sources=await Promise.all(['sprites','rain','story'].map(name=>sharp(file(name+'.webp')).ensureAlpha().raw().toBuffer({resolveWithObject:true})))
const cache={}
async function sprite(key,m){
 const {w,h}=dimensions(m)
 if(['day','street','plaza'].includes(key)){
   const {mx,my}=margins(m),z=m?1.5:1
   const src=await sharp(file((m?'phone-':'')+key+'.webp')).extract({left:mx*z,top:my*z,width:w*z,height:h*z}).png().toBuffer()
   return embed(src,0,0,w,h)
 }
 if(!cache[key]){
   const [left,top,width,height,x,y,z,index]=tiles[key]??plan.bounds[key]
   const {data,info}=sources[index??2]
   const png=await sharp(data,{raw:info}).extract({left,top,width,height}).png().toBuffer()
   cache[key]=embed(png,x,y,width/z,height/z)
 }
 return cache[key]
}
function embed(src,x,y,w,h){
 return `<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/png;base64,${src.toString('base64')}"/>`
}
for(const m of [true,false])for(const kind of ['trace','incident']){
 const {w,h}=dimensions(m)
 const play=story(kind,m,plan.group.map(p=>p[2]))
 const starts=startsFor(kind)
 for(const [i,start] of starts.entries()){
   let d='',defs=''
   const used=new Set()
   play((key,x,y,k=1,a=1,flip=1,height=1,angle=0,clip=1,shear=0)=>{
     if(a<=0)return
     used.add(key)
     d+=group(`<use href="#tile-${key}"/>`,`translate(${x} ${y}) rotate(${angle}) matrix(${k*flip} ${k*shear} 0 ${k*height} 0 0)`,`opacity="${a}"`)
   },start+((starts[i+1]??1)-start)*.92)
   for(const key of used)defs+=`<g id="tile-${key}">${await sprite(key,m)}</g>`
   await save((m?'phone-':'')+kind+(i+1),render('<defs>'+defs+'</defs>'+d,0,0,w,h,m?1.5:1),67)
 }
}

// Reduced motion already has the finished shower as a still. Its other
// button needs just this view, without loading the animated crowd.
for(const small of [false,true]){
 const {x,y,w,h}=small?tall:wide
 const used=new Set()
 let d='',defs=''
 scene(plan,small)((key,u,v,k=1,a=1,flip=1,height=1)=>{
   used.add(key)
   d+=group(`<use href="#tile-${key}"/>`,`translate(${u} ${v}) scale(${k*flip} ${k*height})`,`opacity="${a}"`)
 },finish,true)
 for(const key of used){
   const tile=key==='wet'?embed(await sharp(file('wet.webp')).png().toBuffer(),0,-150,1600,1180):await sprite(key,small)
   defs+=`<g id="tile-${key}">${tile}</g>`
 }
 await save((small?'phone-':'')+'server',render('<defs>'+defs+'</defs>'+d,x,y,w,h),74)
}
