import {drawings,type Sheets} from './sheep.ts'
import {field} from './field.ts'
import {match,type Match} from './pitch.ts'

export type Prepared={paths:Match,pages:Sheets}
export type Part={flock:Match['flock']}|{pages:Partial<Sheets>}|{team:Match['team'],elapsed:number}

function* parts(phone:boolean):Generator<Part>{
  const {team,flock}=match(field(phone))
  for(let i=0;i<flock.length;i+=10)yield {flock:flock.slice(i,i+10)}
  const start=performance.now()
  const pages=drawings(phone?1.16:1.44)
  const elapsed=performance.now()-start
  for(const [name,page] of Object.entries(pages))yield {pages:{[name]:page}}
  yield {team,elapsed}
}
let queue:Generator<Part>
self.onmessage=({data}:MessageEvent<boolean>)=>{
  queue??=parts(data)
  const {value:part,done}=queue.next()
  if(done)return
  const transfer='flock' in part?part.flock.flatMap(a=>[a.x.buffer,a.y.buffer,a.yaw.buffer,a.stride.buffer,a.trot.buffer]):
    'pages' in part?Object.values(part.pages).map(page=>page.image):[]
  self.postMessage(part,{transfer})
}
