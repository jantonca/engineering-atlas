import {prepare,type Part} from './field.ts'

let parts:ReturnType<typeof prepare>
self.onmessage=({data:tall}:MessageEvent<boolean>)=>{
  parts??=prepare(tall)
  const {value:part,done}=parts.next()
  if(done)return
  if('live' in part){
    self.postMessage(part)
    return
  }
  function send(source:OffscreenCanvas,pack:(img:ImageBitmap)=>Part<ImageBitmap>){
    const img=source.transferToImageBitmap()
    self.postMessage(pack(img),{transfer:[img]})
  }
  if('row' in part)send(part.row.img,img=>({row:{...part.row,img}}))
  else if('glow' in part)send(part.glow,glow=>({glow}))
  else if('lane' in part)send(part.lane,lane=>({lane}))
  else if('floor' in part)send(part.floor,floor=>({floor}))
  else send(part.sheet,sheet=>({sheet}))
}
