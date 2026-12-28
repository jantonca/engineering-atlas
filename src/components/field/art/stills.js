// Regenerate with node src/components/field/art/stills.js. Reuse the exact
// camera positions, pattern numbers and placement code from the scroll scene.
import {readFileSync} from 'node:fs'
import {render,sharp,line} from './brush.js'
import {view} from '../views.ts'
import {picture} from '../decisions.ts'
import {starts} from '../morning.ts'

const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const json=name=>JSON.parse(readFileSync(file(name+'.json')))
const tiles=json('tiles'),desk=json('desk'),rounds=json('rounds')
const sheets={desk,rounds,screens:json('screens'),routes:json('routes')}
const ids=new Map()
for(const small of [false,true]){
 const prefix=small?'mobile-':''
 const camera=view(small)
 for(const [name,times] of Object.entries(starts))for(const i of times.keys()){
   if(process.argv.length>2&&!process.argv.slice(2).includes(name))continue
   let body=''
   const crops=new Set()
   function stamp(key,x,y,s=1,a=1,sy=s,angle=0,shear=0){
     if(a<=0)return
     const ocean=key==='sea'||key==='cove'
     const sheet=Object.keys(sheets).find(s=>sheets[s][key])??'field'
     const meadow=key==='early'||key==='morning'
     const plate=key==='dawn'||key==='valley'
     const [left,top,width,height,dx,dy,w,h]=ocean?[0,0,0,0,0,0,camera.w,camera.h]:plate?
      (small?[0,0,0,0,0,-2360,1160,2360]:[0,0,0,0,0,-1320,2200,1320]):meadow?[0,0,0,0,0,0,1800,1000]:(sheets[sheet]??tiles.plan)[key]
     const id=plate&&small?'small-'+key:key
     if(!ids.has(id)){
       const input=plate||meadow||ocean?sharp(file(id+'.webp')):sharp(file(sheet+'.webp')).extract({left,top,width,height})
       ids.set(id,input.png().toBuffer().then(buffer=>buffer.toString('base64')))
     }
     crops.add(id)
     body+=`<image x="${dx}" y="${dy}" width="${w}" height="${h}" opacity="${a}" preserveAspectRatio="none" transform="translate(${x} ${y}) rotate(${angle*180/Math.PI}) matrix(${s} 0 ${shear} ${sy} 0 0)" href="data:image/png;base64,@${id}@"/>`
   }
   picture(name,i,1,camera,stamp,(...args)=>{body+=line(...args)})
   for(const id of crops)body=body.replaceAll('@'+id+'@',await ids.get(id))
   await render(body,0,0,camera.w,camera.h,small?1:1.25).webp({quality:86}).toFile(file(prefix+name+i+'.webp'))
 }
}
