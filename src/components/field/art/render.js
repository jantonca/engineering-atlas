// From the project root run node src/components/field/art/render.js.
// With --stills, reuse the existing landscapes and sprites after blocking changes.
if(!process.argv.includes('--stills')){
 await import('./terrain.js')
 await import('./sprites.js')
}
const {drawField}=await import('../drawing.ts')
import {readFileSync} from 'node:fs'
import {render,sharp,line} from './brush.js'
import {scene,start} from '../booking.ts'

const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const {plan,patterns}=JSON.parse(readFileSync(file('tiles.json')))
if(patterns.length!==scene(start(false)).balloons) throw Error('Check the flight path')
const sheet=readFileSync(file('field.webp'))
const stills=[
 {prefix:'small-',w:1080,h:2040,small:true,bottom:215,copy:686},
 {prefix:'tablet-',w:1570,h:2040,small:true,bottom:95,copy:825},
 {prefix:'',w:2016,h:970,small:false,bottom:48,copy:420}
]
for(const view of stills){
 const {small,prefix}=view
 const ids=new Map()
 for(const finish of [false,true]){
   let body=''
   const crops=[]
   function stamp(key,x,y,s=1,a=1,sy=s,angle=0,shear=0){
     if(a<=0)return
     const plate=key==='dawn'||key==='valley'
     const [left,top,width,height,dx,dy,w,h]=plate?
      (small?[0,0,0,0,0,-2360,1160,2360]:[0,0,0,0,0,-1320,2200,1320]):plan[key]
     if(!ids.has(key)){
       const input=plate?sharp(file((small?'small-':'')+key+'.webp')):sharp(sheet).extract({left,top,width,height})
       ids.set(key,input.png().toBuffer().then(buffer=>buffer.toString('base64')))
     }
     crops.push(key)
     body+=`<image x="${dx}" y="${dy}" width="${w}" height="${h}" opacity="${a}" preserveAspectRatio="none" transform="translate(${x} ${y}) rotate(${angle*180/Math.PI}) matrix(${s} 0 ${shear} ${sy} 0 0)" href="data:image/png;base64,@${key}@"/>`
   }
   drawField(stamp,(...args)=>{body+=line(...args)},view,scene(start(true,finish)),0)
   for(const key of new Set(crops))body=body.replaceAll('@'+key+'@',await ids.get(key))
   await render(body,0,0,view.w,view.h,small?.77:.89).webp({quality:finish?90:78}).toFile(file(prefix+(finish?'end':'start')+'.webp'))
 }
}
