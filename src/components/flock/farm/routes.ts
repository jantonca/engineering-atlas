import {passage} from './passage.ts'
import type {Gate} from './rules.ts'

self.onmessage=({data}:MessageEvent<{gate:Gate,back:boolean}>)=>{
  self.postMessage(passage(data.gate,data.back))
}
