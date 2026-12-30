// From the repo root, node src/components/flock/art/render.js
import {createRequire} from 'node:module'
import {writeFileSync} from 'node:fs'
import {landscape} from './ground.js'
import {field} from '../field.ts'
import {drawings} from './poses.js'
const require=createRequire(import.meta.url)
const sharp=require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
const file=name=>new URL('../plates/'+name,import.meta.url).pathname
function render(body,x,y,w,h,k=1){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w*k)}" height="${Math.round(h*k)}" viewBox="${x} ${y} ${w} ${h}">${body}</svg>`
  return sharp(Buffer.from(svg))
}

if(!process.argv.includes('--people')){
  for(const phone of [false,true]){
    const view=field(phone)
    const {W,H,margin,detail}=view
    const {defs,land,gate}=landscape(view)
    const name=phone?'tall':'wide'
    const width=W+2*margin
    await render('<defs>'+defs+'</defs>'+land,-margin,0,width,H)
      .webp({quality:89}).toFile(file(name+'.webp'))
    await render(gate,-margin,0,width,phone?810:500,phone?2:1.75)
      .webp({quality:84}).toFile(file(name+'-fence.webp'))

    // Feather only the outer rim so the grain meets the main plate smoothly.
    const {x,y,w,h,density}=detail
    const rim=render(`<defs><filter id="blend"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <rect x="17" y="17" width="${w-34}" height="${h-34}" filter="url(#blend)" fill="white"/>`,0,0,w,h,density)
    await render('<defs>'+defs+'</defs>'+land,x,y,w,h,density)
      .composite([{input:await rim.png().toBuffer(),blend:'dest-in'}])
      .webp({quality:81,alphaQuality:65}).toFile(file(name+'-detail.webp'))
  }
}
const tiles=[],boxes={}
for(const [key,{figure,shadow,contact}] of Object.entries(drawings())){
  // Keep the three close-up poses and the hand on the hat crisp.
  const density=/^(tap0|seven0|wait0|halt14)$/.test(key)?2.25:
    /^(fan|wait|save|seven|dash|appeal)/.test(key) ? .78:/^(card|push|nine[0-9]|captain)/.test(key)?1.22:1
  for(const [id,body,k] of [[key,figure,density],['s'+key,shadow+contact,.42]]){
    const {data,info}=await render(body,-100,-215,350,310,k)
      .trim({threshold:1,background:'#0000'}).png().toBuffer({resolveWithObject:true})
    const {width,height,trimOffsetLeft:x,trimOffsetTop:y}=info
    if(!x||!y||width-x>=Math.round(k*350)||height-y>=Math.round(k*310))throw Error('Check '+id)
    tiles.push({id,data,width,height,x:-100-x/k,y:-215-y/k,k})
  }
}
let left=3,top=3,height=0
const parts=[]
for(const tile of tiles.sort((a,b)=>b.height-a.height)){
  if(left+tile.width>3069){left=3;top=height}
  boxes[tile.id]=[left,top,tile.width,tile.height,+tile.x.toFixed(2),+tile.y.toFixed(2),tile.k]
  parts.push({input:tile.data,left,top})
  left+=tile.width+4
  height=Math.max(height,top+tile.height+4)
}
writeFileSync(file('tiles.json'),JSON.stringify(boxes)+'\n')
await sharp({create:{width:3072,height,channels:4,background:'#0000'}}).composite(parts)
  .webp({quality:71,alphaQuality:54,effort:5}).toFile(file('people.webp'))
