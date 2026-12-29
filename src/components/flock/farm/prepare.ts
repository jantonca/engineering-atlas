import {drove} from './drives.ts'
import {drawings} from '../sheep.ts'
import type {Journey} from './rules.ts'
self.onmessage=({data}:MessageEvent<Journey[]>)=>{
  const tracks=Object.fromEntries(data.map(j=>[j,drove(j)]))
  const sheets=drawings(1.42)
  self.postMessage({tracks,sheets},{transfer:Object.values(sheets).map(s=>s.image)})
}
