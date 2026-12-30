import {createRequire} from 'node:module'
import {mkdirSync} from 'node:fs'
import {visitor,spaniel} from './visitors.js'
import {keeperFace} from './keeper.js'
import {g,at,line} from './brush.js'
const require=createRequire(import.meta.url)
export const sharp=require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
export const render=(body,w,h,k=1)=>sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w*k)}" height="${Math.ceil(h*k)}" viewBox="0 0 ${w} ${h}">${body}</svg>`))
if(import.meta.main){
 mkdirSync('.astro/phase1-shots',{recursive:true})
 const sheet=['dad','mum','kid','elder','teen','dog'].map((who,i)=>
 [1,1,1,1,.63,0,-.63,-1].map((yaw,j)=>{
  const flag=!i||i===3, phone=!i||i===4
  return g('',who==='dog'?g('',spaniel(j===2?1:j===1?.5:0,j===3,Math.sin(j*3.8),yaw),at(0,0,.74)):
   (flag?line("M-21 -24V-97",'#392237',2):'')+visitor(who,{stride:j===0?1.4:j===3?4.8:0,down:j===1?1:0,yaw,phone,flag,kick:(!i&&j===3)?1:0,leaves:j===3}),at(j*151+67,i*103+96))
 }).join('')).join('')
 await render(sheet,1210,626,3).flatten({background:'#c58354'}).jpeg({quality:95}).toFile('.astro/phase1-shots/walkers.jpg')
 await render([0,.25,.5,.75,1].map((turn,i)=>g('',keeperFace(turn,i?0:1),at(68+i*136,92))).join(''),680,165,3).flatten({background:'#483343'}).jpeg({quality:95}).toFile('.astro/phase1-shots/looks.jpg')
}
