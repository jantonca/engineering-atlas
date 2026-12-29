import {image,shared} from './play'
import type {Routes,FarmArt} from './fieldwork'
import car from '../pasture/motorist.webp?url'

const plans=new Promise<Routes>((resolve,reject)=>{
  const worker=new Worker(new URL('./routes.ts',import.meta.url),{type:'module'})
  worker.onmessage=e=>{resolve(e.data);worker.terminate()}
  worker.onerror=e=>{reject(e);worker.terminate()}
  worker.postMessage(null)
})
export const farmArt:Promise<FarmArt>=Promise.all([shared,plans,image(car)]).then(([art,routes,motorist])=>({...art,...routes,motorist}))
