import {prepare} from './field.js'
let parts
self.onmessage=({data:tall})=>{
  parts??=prepare(tall)
  const {value:part}=parts.next()
  const transfer=[]
  const target=part.row??part
  for(const [name,value] of Object.entries(target)){
    if(value instanceof OffscreenCanvas){
      target[name]=value.transferToImageBitmap()
      transfer.push(target[name])
    }
  }
  self.postMessage(part,{transfer})
}
