import {drove} from './drives.ts'
import {drawings,type Sheets} from '../sheep.ts'
import type {Journey} from './rules.ts'
import type {Track} from '../plan.ts'

export type Part={journey:Journey,tracks:Track[]}|{sheets:Sheets}

// A hoof path includes every footfall. Let the page ask for the next
// group only after it has had a chance to paint the previous frame.
function* parts():Generator<Part>{
  for(const journey of ['pitch','low','high','home','lorry'] as const){
    const tracks=drove(journey)
    for(let i=0;i<tracks.length;i+=12)yield {journey,tracks:tracks.slice(i,i+12)}
  }
  yield {sheets:drawings(1.42)}
}
const queue=parts()
self.onmessage=()=>{
  const {value:part,done}=queue.next()
  if(done)return
  const transfer='sheets' in part?Object.values(part.sheets).map(s=>s.image):
    part.tracks.flatMap(a=>[a.x.buffer,a.y.buffer,a.yaw.buffer,a.stride.buffer,a.trot.buffer])
  self.postMessage(part,{transfer})
}
