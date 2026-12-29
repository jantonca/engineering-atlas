import {drawings} from './sheep.js'
import {field} from './field.js'
import {match} from './pitch.js'

self.onmessage=({data:phone})=>{
  const paths=match(field(phone))
  const start=performance.now()
  const pages=drawings(phone?1.16:1.44)
  const elapsed=performance.now()-start
  self.postMessage({paths,pages,elapsed},Object.values(pages).map(page=>page.image))
}
