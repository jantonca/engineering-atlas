// Rebuild from src/components/springs with node art/day.js && node art/stories.js (Node 24).
// Uses the opening's unmodified costume atlas. Text is always set in HTML.
import { readFileSync, mkdirSync } from 'node:fs'
import { sharp, paint, source, use } from './brush.js'
import { figure } from '../people.ts'
import { step } from '../walk.ts'
import { stationery } from './stationery.js'

const file = name => new URL('../'+name,import.meta.url)
mkdirSync(file('day'),{recursive:true})
const tiles=JSON.parse(readFileSync(file('plates/tiles.json')))
const cast=readFileSync(file('plates/cast.webp'))
const pieces={}
function person(id,x,y,k,turn=0,gesture=0,time=0){
  const pose=step(id,time)
  let parts=''
  function draw(key,u,v,a=0,w=1,h=w,s=0,opacity=1){
    const [left,top,width,height,dx,dy,r]=tiles[key]
    pieces[key]??=sharp(cast).extract({left,top,width,height}).png().toBuffer()
    parts+='<image href="data:image/png;base64,@'+key+'@" transform="translate('+u+' '+v+') rotate('+a+') matrix('+w+' 0 '+s+' '+h+' 0 0)" x="'+dx+'" y="'+dy+'" width="'+width/r+'" height="'+height/r+'" opacity="'+opacity+'"/>'
  }
  figure(draw,id,pose,turn,0,gesture,0,.31)
  return '<g transform="translate('+x+' '+y+') scale('+k+') translate('+(-pose.x)+' 0)">'+parts+'</g>'
}

const defs=(source('fabric')+source('snow')+source('mountains'))
  .replaceAll('#ffe7ca','#d9f0ff').replaceAll('#b4c5e6','#93c9f6')
  .replaceAll('#e6d5e0','#c9e3ff').replaceAll('#fcd0bf','#fff9ec')+source('day')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
async function save(name,body,w,h,k=1){
  for(const [key,img] of Object.entries(pieces)){
    if(body.includes('@'+key+'@'))body=body.replaceAll('@'+key+'@',(await img).toString('base64'))
  }
  await paint(defs,body,0,0,w,h,k).webp({quality:90}).toFile(file('day/'+name+'.webp').pathname)
}
function pine(x,y,h){
  const branches=repeat(9,i=>{
    const k=1-i*.097,v=281-i*31
    return use('bough',0,v,4-i%3*4,k)+use('bough',0,v+12,-3,-k,k)+use('bough',0,v+18,-10,k*.53,k)
  })
  return '<g transform="translate('+x+' '+(y-h)+') scale('+h/354+')"><path d="M-7 354L0 28L7 354" fill="#675067"/>'+branches+use('pine-top')+'</g>'
}
function valley(w,h){
  const trees=repeat(189,i=>use('spruce',i*8.5,347+26*Math.cos(i*.14)+i%7*3,2,.15+(i*17%29)/65))
  const k=Math.max(.85,w/1600)
  return '<g transform="translate(0 '+(h-402*k)+') scale('+k+')">'+
    use('sky')+use('ridges')+use('valley')+'<g opacity=".48">'+trees+'</g>'+use('slope')+'<path fill="url(#day-slope)" d="M0 410Q330 445 789 440T1600 360V1600H0Z"/></g>'
}
function village(x,y,k=1){
  return use('village',x-202*k,y-399*k,0,k)+use('steamPlume',x,y,0,k)
}
function trail(d,ink,width){
  return '<path d="'+d+'" stroke="'+ink+'" stroke-width="'+width+'" stroke-linecap="round" fill="none"/>'
}
function prints(points,n=3){
  return points.slice(1).map(([x,y,b],j)=>{
    const [u,v,a]=points[j], angle=Math.atan2(y-v,x-u)
    const count=Math.ceil(Math.hypot(x-u,y-v)/(24*(a+b)))
    return repeat(count,i=>repeat(n,r=>{
      const t=(i+(r*7+i*3)%5/5)/count,k=a+t*(b-a)
      const off=(r*32-16*(n-1)+(i%2?10:-10))*k
      return use('track',u+(x-u)*t-off*Math.sin(angle),v+(y-v)*t+off*Math.cos(angle),angle*57.296+(i*17+r*3)%23-9,k)
    }))
  }).join('')
}
const snow=(w,h)=>'<rect width="'+w+'" height="'+h+'" fill="url(#deepSnow)"/>'
function edge(w,h){
  return '<path fill="url(#bank)" d="M0 '+(h-115)+' Q200 '+(h+70)+' '+w*.6+' '+(h-12)+' Q'+(w-154)+' '+(h-16)+' '+w+' '+(h-142)+'V'+h+'H0Z"/>'+
    use('stone',w-85,h-66,0,1.12)+use('rye',w-13,h-118)+use('tuft',w-128,h-51)+use('stone',w-198,h-39,0,.5)+
    use('grass',29,h-62)+use('stone',28,h-39)+use('rye',94,h-24)
}
function fork(s,w,h){
  const y=s?255:244
  const bed=s?'M192 265 C793 257 913 494 348 694 L246 593 C688 470 773 340 193 287Z':
    'M153 257 C-225 408 253 622 861 309 L959 407 C290 804 -278 404 139 255Z'
  const steps=s?[[195,275,.21],[427,289,.38],[612,350,.52],[677,437,.7],[590,535,.85],[320,644,1.16]]:
    [[147,257,.13],[62,306,.26],[64,394,.42],[159,464,.62],[387,502,.94],[602,474,1.02],[901,358,1.15]]
  return snow(w,h)+valley(w,y)+village(159,y)+
    (s?pine(758,274,266)+pine(682,292,192):'')+
    '<path fill="url(#day-slope)" d="'+(s?'M0 260 Q320 296 780 244V1040H0Z':'M0 248 C512 340 434 12 810 34 Q1109 79 1500 -90V640H0Z')+'"/>'+
    '<path fill="#afbdda" d="'+bed+'"/>'+prints(steps)+
    (s?pine(11,405,230)+use('grass',98,369):pine(9,274,172)+pine(1465,388,253)+pine(1398,408,173)+edge(w,h)+use('grass',114,371))
}

const castOrder=['search','laugh','peer','ice','ring','child','white']
function bath(n){
  const group=castOrder.slice(0,n)
  const back=group.map((id,i)=>{
    const x=n===7?[101,225,322,452,604,731,895][i]:120+i*754/3,y=[335,344,303,346,354,314,340][i]
    return person(id,x,y,n===7?.49:.56,i%3+2,id==='white'||id==='laugh'?1:0)
  }).join('')
  return use('water')+use('steamPlume',320,193,6,4)+use('steamPlume',797,178,0,2.8)+
    '<g clip-path="url(#swim)">'+back+'</g>'+use('splashes')
}

const dust=repeat(62,i=>{
  const x=i*179%190,y=i*i*13%24+5
  return use('track',x,y,-7+i%19,.085+i%9*.022,.13+i%7*.015)
})
await save('dust','<g opacity=".66">'+dust+'</g>',200,40)
await save('boot',use('track',22,11),44,22,2)
await save('wait',use('shadow',241,355,0,.64)+use('shadow',449,367,0,.76)+use('shadow',717,346,0,.81)+
  person('child',241,355,.78,0,0,.45)+person('ring',449,367,.78)+person('white',717,346,.76),860,444,1.35)
await save('swimmers',bath(7),1000,420,1.42)
await save('spray',repeat(6,i=>use('splash',101+i*157,121+i%2*15,i%2?6:-8,1,1.3)),1000,195)
await save('lucky',bath(4),1000,420)
await save('spa',use('water')+use('steamPlume',500,180,0,3.8),1000,420)
await save('lost',person('ring',157,336,.7,4)+person('child',313,347,.72,3)+person('white',467,328,.71,3,1),600,375)
await save('mist',use('steamPlume',120,160,0,2.6),300,180)
for(let i=0;i<8;i++){
  const body=castOrder.map((id,j)=>person(id,100+j*141,241+j%2*42,.46,0,0,(i+3*j)%8/4)).join('')
  await save('walk'+i,body,1050,325,.8)
}
for(const s of [false,true]){
  const w=s?780:1500,h=s?1040:640
  const plate=(name,art)=>save((s?'m-':'')+name,art,w,h,s?1:1.25)
  await plate('fork',fork(s,w,h))
  const high=s?334:218
  const outside=snow(w,h)+valley(w,high)+village(s?380:1178,high,s?1.13:1.44)+
    pine(w-18,high+140,373)+pine(w-106,high+135,219)+pine(38,high+94,319)+pine(117,high+89,175)+edge(w,h)
  await plate('valley',outside)
  await plate('split',snow(w,h)+valley(w,high)+village(s?180:307,high,1.33)+
    use('dip',s?-862:-310,s?-245:-381,0,s?1.08:1.2,s?1.12:1.37)+
    (s?pine(30,650,392):pine(1479,320,382))+edge(w,h))
  const road=s?'M-20 644Q285 759 360 617':'M-20 508Q440 643 895 410'
  const lane=s?[[0,649,.87],[218,679,.8],[360,635,.7]]:[[0,510,.94],[209,533,.84],[484,520,.78],[759,446,.65],[888,418,.61]]
  await plate('road',outside+trail(road,'#b4c0df',84)+prints(lane)+use('grass',w*.21,h*.965))
  await plate('office',outside+use('chalet',w*.63,h*.58,0,s?8:9)+
    trail(s?'M-20 644Q272 734 484 653':'M-20 508Q437 641 941 416','#b4c0df',70)+prints([...lane.slice(0,-2),[w*.6,h*.64,.74]])+use('bench',w*.57,h*.67,-4,s?.91:1.14))
  await plate('rack',outside+use('rail',w*.025,0,0,1,3)+use('rail',w*.975,0,0,1,3))
}
await stationery({save,repeat,valley,pine,village,snow})
