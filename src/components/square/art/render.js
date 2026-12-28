// From the project root, run node src/components/square/art/render.js.
// Bake the editable SVG drawings into grounds, sprite sheets and
// stills for first paint and script-free reading. No browser or server needed.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { render, sharp } from './output.js'
import { group, move, oval, line, splash, rng } from './brush.js'
import { routes, racks } from './layout.js'
import { rack, pavement, folded } from './square.js'
import { visitor, tour, jacket, customer } from './tour.js'
import { legs, walker } from './walkers.js'
import { rainfall, rings, echo } from './weather.js'
import { canopy } from './umbrella.js'
import { windowTiles } from './window.js'
import { lessons } from './lessons.js'
import { crew } from './staff.js'
import { gather } from '../gather.ts'
import { wide, tall, scene, finish } from '../paint.ts'

const file=name=>fileURLToPath(new URL('../plates/'+name,import.meta.url))
const plan={crowd:routes(),group:tour.map(p=>p.slice(0,3)),racks}
const art={}, bounds={}
const blur=(drawing,filter)=>group(drawing,'',`filter="url(#${filter})"`)
const tile=(key,d,x,y,w,h,res=1)=>{art[key]={d,x,y,w,h,res}}

for(const [,,,n] of racks){
  const length=n*27,h=Math.ceil(length*.28)
  const drawing=rack(n)
  tile('rail'+n,blur(line(`M-7 0l${length+15} ${-h}`,'#162f42',16,.38),'contactSoft')+drawing,
    -26,-h-102,length+52,h+120,n===11?1:2)
  tile('mirror'+n,blur(group(drawing,'skewY(-24.67) scale(1 -.64)','opacity=".52"'),'ripples'),
    -26,-h-20,length+52,h+100)
}

tile('folded',folded(),-14,-96,32,100,2)
tile('glint',blur(group(folded(),'scale(1 -.64)','opacity=".43"'),'ripples'),-19,-6,40,78)
let reflections=''
tour.forEach(([x,y],i)=>{
  for(const wet of [false,true]){
    const d=visitor(i,wet)
    tile((wet?'soaked':'guest')+i,group(d,move(-x,-y)),-40,-92,80,100,2)
    if(wet)reflections+=group(d,`translate(0 ${y*1.77}) scale(1 -.77)`,'opacity=".44"')
  }
})
tile('tourEcho',blur(reflections,'ripples')+group(blur(reflections,'soft'),'','opacity=".45"'),690,458,556,417)
tile('jacket',jacket(),862,562,96,72,2)
for(let i=0;i<12;i++)for(const pose of ['turn','tap','cross']){
  tile(pose+i,walker(i,pose),-30,-78,64,76,1.5)
}
for(const grade of [-1,0,1])for(let i=0;i<20;i++){
  tile('legs'+grade+'-'+i,legs(i/20,.35*grade),-24,-30,52,44,1.5)
}
for(const angle of [-90,-60,-36,36,60,90])for(let i=0;i<20;i++){
  tile('step'+angle+'-'+i,legs(i/20,0,angle),-24,-40,52,68,1.5)
}
for(let i=0;i<12;i++)tile('open'+i,canopy(i,10),-46,-46,92,92,2)
for(let i=0;i<12;i++)for(let j=0;j<10;j++){
  tile('unfold'+i+'-'+j,canopy(i,j),-50,-46,100,96)
}
for(let i=0;i<5;i++)tile('echo'+i,echo(i),-62,-34,124,128)
tile('shadow',blur(oval(0,0,17,4,'#052036',.54)+oval(7,-2,25,7,'#122036',.23),'contactSoft'),-40,-16,80,32)
tile('rain',rainfall(),0,0,512,512)
tile('rings',rings(),0,0,512,256)
tile('drop',oval(0,0,10,4.5,'#0f2a40',.8)+line('M-11 0a11 5 0 1 0 3 -3','#fff',1.6)+splash(1,0,1.65,rng(24)),-15,-10,30,20)
tile('ring',oval(0,0,10,4,'#1b3144',.14)+line('M-10 0a10 4 0 1 0 3 -3','#fff',1.5,.95)+splash(1,0,1,rng(4)),-15,-10,30,20)

const save=(name,img,quality)=>img.webp({quality,effort:5}).toFile(file(name+'.webp'))
// Upload walkers first. Keep the shower out of the first frame's texture.
// At full zoom a rack unit covers 2.1 CSS pixels on a laptop. Keep
// the larger drawings out of the sheets used by the opening.
for(const key of ['rail9','folded','open2','open4']){
  art['detail-'+key]={...art[key],res:key==='rail9'?5:6}
}
tile('detail-staff',crew(true),-36,-105,84,117,5)
tile('detail-staffWalk',crew(true,true),-36,-105,84,117,5)
tile('detail-staffEcho',blur(group(crew(true),'scale(1 -.72)','opacity=".46"'),'ripples'),-44,-10,100,100)
for(const name of ['early','late']){
  const late=name==='late'
  const whole=customer(late)
  tile('detail-'+name,whole,-40,-92,80,100,6)
  tile('detail-'+name+'Walk',customer(late,late,true),-40,-92,80,100,5)
  tile('detail-'+name+'Echo',blur(group(whole,'scale(1 -.66)'),'contactSoft'),-38,-8,76,80)
}
tile('detail-lateWet',customer(true,true),-40,-92,80,100,6)
const extra=new Set()
windowTiles((key,...args)=>{extra.add(key);tile(key,...args)})
const drySprite=/^(folded|shadow|guest|legs|rail|cross)/
for(const [index,name] of ['sprites','rain','details','window'].entries()){
  const entries=Object.entries(art).filter(([key])=>(extra.has(key)?3:key.startsWith('detail-')?2:drySprite.test(key)?0:1)===index)
  let left=0,top=0,height=0,sheet=[]
  for(const [key,{d,x,y,w,h,res}] of entries.sort((a,b)=>b[1].h*b[1].res-a[1].h*a[1].res)){
    if(left+w*res>2048){left=0;top=height}
    bounds[key]=[left,top,w*res,h*res,x,y,res,index]
    const input=await render(d,x,y,w,h,res).png().toBuffer()
    sheet.push({input,left,top})
    // Reuse the clipped sprites for the stills, especially filtered reflections.
    art[key].d=`<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/png;base64,${input.toString('base64')}"/>`
    left+=w*res+4
    height=Math.max(height,top+h*res+4)
  }
  await save(name,sharp({create:{width:2048,height,channels:4,background:'#0000'}}).composite(sheet),85)
}
writeFileSync(file('plan.json'),JSON.stringify({...plan,bounds}))

for(const wet of [false,true]) {
  const name=wet?'wet':'dry'
  const ground=pavement(wet)
  art[name]={d:ground}
  await save(name,render(ground,0,-150,1600,1180),87)
  if(wet)await save('square',render(ground,0,-740,1600,2420,.7),82)
  for(const phone of [false,true]){
    let drawing=''
    const {x,y,w,h}=phone?tall:wide
    scene(plan,phone)((key,u,v,s=1,a=1,flip=1,stretch=1)=>{
      const sprite=art[key]
      const d=sprite.d
      drawing+=group(d,`translate(${u} ${v}) scale(${s*flip} ${s*stretch})`,`opacity="${a}"`)
    },wet?finish:0,false)
    await save((phone?'phone-':'')+(wet?'shower':'start'),render(drawing,x,y,w,h),85)
  }
}

// The five stops are also ordinary, captioned illustrations without motion.
for (const phone of [false,true]) {
  const paint = gather(plan,phone)
  for (const [i,p] of [.33,.46,.70,1].entries()){
    let drawing='', view
    paint((key,u,v,s=1,a=1,flip=1,stretch=1)=>{
      if(key==='square')return
      if(i===3 && art['detail-'+key])key='detail-'+key
      drawing+=group(art[key].d,`translate(${u} ${v}) scale(${s*flip} ${s*stretch})`,`opacity="${a}"`)
    },camera=>{view=camera},p,false)
    const {x,y,w,h}=view
    await save((phone?'phone-':'')+'beat'+(i+2),render(drawing,x,y,w,h,(i===3?(phone?780:3024):(phone?620:1280))/w),i===3?91:80)
  }
}

await lessons(plan,art,save)
