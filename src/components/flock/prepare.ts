import {drawings} from './sheep.ts'
import {field} from './field.ts'
import {match} from './pitch.ts'

export type Prepared={paths:ReturnType<typeof match>,pages:ReturnType<typeof drawings>,elapsed:number}
self.onmessage=({data:phone}:MessageEvent<boolean>)=>{
  const paths=match(field(phone))
  const start=performance.now()
  const pages=drawings(phone?1.16:1.44)
  const elapsed=performance.now()-start
  self.postMessage({paths,pages,elapsed} satisfies Prepared,{transfer:Object.values(pages).map(page=>page.image)})
}
