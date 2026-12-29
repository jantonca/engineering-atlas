import {passage} from './passage.ts'
import {ids} from './rules.ts'
self.onmessage=()=>self.postMessage({out:ids.map(id=>passage(id)),back:ids.map(id=>passage(id,true))})
