import {mix} from '../math.ts'
import {project} from './map.ts'
import type {Label,Shot,View} from './view.ts'
import type {Point} from '../field.ts'

// Frame offsets in hands.webp, shared with the drawing in art/hands.js.
export const personFrame={helper:10,count:11,yard:15,stare:16,down:20,torch:21}

export const pan=(a:Shot,b:Shot,t:number):Shot=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
export function frame(small:boolean,[x,y,width]:Shot,person:Point,pose=0,labels:Label[]=[]):View{
  const [u,v]=project(x,y),height=width/(small?390/554:2.48)
  return {small,width,height,left:u-width/2,top:v-height/2,labels,person,pose}
}
export const label=(x:number,y:number,text:string,kind='report'):Label=>({x,y,text,kind})
