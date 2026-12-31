// From the project root, run node src/components/maze/art/render.js.
// The page only needs the packed WebP and the positions of the tiles.
import {writeFileSync} from 'node:fs'
import {sharp,render} from './contact.js'
import {visitor,spaniel} from './visitors.js'
import {keeperFace,keeperBody,tally} from './keeper.js'
import {archway,lookout,crow,maize} from './farm.js'
import {g,at} from './brush.js'
import {groups} from '../play.ts'
const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const tiles=[]
function add(key,body,k,x=-48,y=-102,w=135,h=116){
  tiles.push({key,body,k,x,y,width:Math.ceil(w*k),height:Math.ceil(h*k)})
}
const roles=new Set()
for(const {members,map} of groups){
  for(const {kind,flag,phone} of members){
    if(kind==='dog')continue
    const role=kind+Number(flag)+Number(phone)
    const lead=kind==='dad'||kind==='mum'
    // These visitors stay on the distant paths, outside the close view.
    const distant=['rambler','son','neighbour','potter','skater'].includes(kind)
    const scale=lead?2.43:kind==='scout'?1.82:distant?.83:1.02
    const pose=(key,options,s=scale)=>add(role+key,visitor(kind,{flag,phone,...options}),s,-44,-100,kind==='mum'?134:kind==='dad'?120:92,112)
    if(!roles.has(role)){
      roles.add(role)
      for(const leaves of (lead?[false,true]:[false])){
        for(let j=0;j<12;j++)pose((leaves?'h':'w')+j,{stride:(j+.1)*Math.PI/6,leaves,down:lead?leaves?.88:.1:.72},scale)
      }
      // The old-map patrol keeps walking except for the scout. The
      // junior also stands at the rail in the counting scene.
      if(lead||kind==='scout'){
        for(let j=0;j<=6;j++)pose('s'+j,{down:j/6})
      }else if(map==='new'||kind==='junior')pose('s0',{down:.72})
      if(kind==='dad')for(let j=0;j<6;j++)pose('k'+j,{leaves:true,kick:(j+1)/6,down:.84})
      if(kind==='boy'||kind==='son')for(let j=0;j<4;j++)pose('a'+j,{wave:(j+1)/4})
    }
    const patrol=map==='old'&&kind!=='scout'
    // The father and child also walk back to find the hat in lesson 3.
    if(patrol||kind==='student'||kind==='boy'){
      for(let j=0;j<12;j++)pose('b'+j,{stride:(j+.1)*Math.PI/6,yaw:-1,down:.72})
    }
    if(patrol)for(let j=-3;j<=3;j++)pose('t'+j,{yaw:j/3,down:.34})
  }
}
for(let i=0;i<12;i++){
  for(let j=0;j<=1;j++)add('dog'+j+i,spaniel(0,j,Math.sin(i*Math.PI/6)),1.48,-68,-78,148,93)
}
for(let i=0;i<=6;i++)add('pup'+i,spaniel(i/6,0,0),1.72,-66,-106,137,120)
const {arm,suit,boots}=keeperBody()
add('arm',arm,1.3,33,-277,140,148)
add('suit',suit,1.35,-116,-261,211,194)
add('boots',boots,1.25,-75,-129,165,146)
for(let j=0;j<=8;j++)add('face'+j,keeperFace(j/8,0),1.48,-82,-95,174,155)
add('understood',keeperFace(1,0,true),1.48,-82,-95,174,155)
add('smile',keeperFace(0,.5),1.48,-82,-95,174,155)
add('grin',keeperFace(0,1),1.48,-82,-95,174,155)
for(let i=0;i<2;i++){
  add('count'+i,tally(i),1.62,-58,-55,108,112)
  add('crow'+i,crow(i),1.62,-26,-29,55,35)
  add('ear'+i,maize(0,0,0,1,i),1.8,-70,-181,140,190)
}
add('gate',archway(),2,-140,-150,225,190)
add('tower',lookout(g('',visitor('guard',{yaw:-1,wave:1}),at(0,0,.91))),1.5,-174,-176,268,225)
const boxes={}
let x=0,y=0,height=0
const width=3584
const drawing=tiles.sort((a,b)=>b.height-a.height).map(tile=>{
  const {key,body,k,x:dx,y:dy,width:w,height:h}=tile
  if(x+w>width){x=0;y=height}
  boxes[key]=[x,y,w,h,dx,dy,k]
  const s=g('',body,at(x-k*dx,y-k*dy,k))
  x+=w+3
  height=Math.max(height,y+h+3)
  return s
}).join('')
writeFileSync(file('tiles.json'),JSON.stringify(boxes)+'\n')
const png=await render(drawing,width,height).png().toBuffer()
console.log(await sharp(png).webp({quality:72,alphaQuality:52,effort:6}).toFile(file('cast.webp')))
