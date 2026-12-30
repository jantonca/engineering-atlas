import {drove} from './drives.ts'
import {drawings,type Sheets} from '../sheep.ts'
import type {Journey} from './rules.ts'
import type {Track} from '../plan.ts'

type Drawing={journey:Journey,tracks:Track[]}|{sheets:Sheets}
export type Part=Drawing|{land:ImageBitmap}|{error:string}

// A hoof path includes every footfall. Let the page ask for the next
// group only after it has had a chance to paint the previous frame.
function* parts():Generator<Drawing>{
  for(const journey of ['pitch','low','high','home','lorry'] as const){
    const tracks=drove(journey)
    for(let i=0;i<tracks.length;i+=12)yield {journey,tracks:tracks.slice(i,i+12)}
  }
  yield {sheets:drawings(1.42)}
}
// A decoded WebP can still stall the first scaled draw on the phone.
// Rasterise once at the original resolution before handing it over.
async function landscape(url:string){
  const response=await fetch(url)
  if(!response.ok)throw Error('Farm landscape unavailable')
  const bitmap=await createImageBitmap(await response.blob())
  const surface=new OffscreenCanvas(bitmap.width,bitmap.height)
  surface.getContext('2d')!.drawImage(bitmap,0,0)
  bitmap.close()
  const land=surface.transferToImageBitmap()
  self.postMessage({land},{transfer:[land]})
}
const queue=parts()
self.onmessage=({data}:MessageEvent<string|null>)=>{
  if(data){
    landscape(data).catch(error=>self.postMessage({error:String(error)}))
    return
  }
  const {value:part,done}=queue.next()
  if(done)return
  const transfer='sheets' in part?Object.values(part.sheets).map(s=>s.image):
    part.tracks.flatMap(a=>[a.x.buffer,a.y.buffer,a.yaw.buffer,a.stride.buffer,a.trot.buffer])
  self.postMessage(part,{transfer})
}
