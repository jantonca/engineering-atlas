import {image,shared} from './play'
import {ids} from './rules'
import type {Track} from '../plan'
import type {Routes,FarmArt} from './fieldwork'
import car from '../pasture/motorist.webp?url'

const plans=new Promise<Routes>((resolve,reject)=>{
  const worker=new Worker(new URL('./routes.ts',import.meta.url),{type:'module'})
  // Deserialising eight flocks of footsteps in one message can stall
  // the previous scene. Request one crossing per frame.
  const routes:Routes={out:[],back:[]}
  const queue=ids.flatMap(gate=>[false,true].map(back=>({gate,back})))
  function request(){
    const route=queue.shift()
    if(!route){worker.terminate();resolve(routes);return}
    const {gate,back}=route
    worker.onmessage=({data}:MessageEvent<Track[]>)=>{
      routes[back?'back':'out'][gate-1]=data
      requestAnimationFrame(request)
    }
    worker.postMessage(route)
  }
  worker.onerror=e=>{reject(e);worker.terminate()}
  request()
})
export const farmArt:Promise<FarmArt>=Promise.all([shared,plans,image(car)]).then(([art,routes,motorist])=>({...art,...routes,motorist}))
