import {evening} from './evening.js'
import {works} from './works.js'
import {station} from './station.js'
// Rebuild from src/components/springs with node art/day.js && node art/stories.js (Node 24).
// Uses the opening's unmodified costume atlas. Text is always set in HTML.
import { readFileSync, mkdirSync } from 'node:fs'
import { sharp, paint, source, use } from './brush.js'
import { figure } from '../people.ts'
import { step } from '../walk.ts'
import { baths } from './baths.js'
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

// The pool is in the foreground of some views.
const houses=source('mountains').split('<g id="village"')[1].split('<g id="pool"')[0]
const defs='<g id="houses"'+houses+'</g>'+(source('fabric')+source('snow')+source('mountains'))
  .replaceAll('#ffe7ca','#d9f0ff').replaceAll('#b4c5e6','#93c9f6')
  .replaceAll('#e6d5e0','#c9e3ff').replaceAll('#fcd0bf','#fff9ec')+source('day')+source('office')+source('lift')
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
function town(x,y,k=1){return use('houses',x-202*k,y-399*k,0,k)}
function village(x,y,k=1){
  return use('village',x-202*k,y-399*k,0,k)+use('steamPlume',x,y,0,k)
}
const snow=(w,h)=>'<rect width="'+w+'" height="'+h+'" fill="url(#deepSnow)"/>'
function edge(w,h){
  return '<path fill="url(#bank)" d="M0 '+(h-115)+' Q200 '+(h+70)+' '+w*.6+' '+(h-12)+' Q'+(w-154)+' '+(h-16)+' '+w+' '+(h-142)+'V'+h+'H0Z"/>'+
    use('stone',w-85,h-66,0,1.12)+use('rye',w-13,h-118)+use('tuft',w-128,h-51)+use('stone',w-198,h-39,0,.5)+
    use('grass',29,h-62)+use('stone',28,h-39)+use('rye',94,h-24)
}
await works({save,repeat,pine,snow,valley,town})
await evening({save,valley,pine,town,repeat,edge})
await station({save,repeat,valley,pine,snow,edge})
await baths(save)
await save('fir',pine(90,333,320),180,342)
await save('foot-shadow',use('shadow',361,11),420,140)
await save('flurry',repeat(95,i=>'<ellipse fill="#fffdf4" cx="'+(i*53%336)+'" cy="'+(i*39%80)+'" rx="'+(i%11+2)+'" ry="'+(i%4+1)+'"/>'),350,89)
const dust=repeat(62,i=>{
  const x=i*179%190,y=i*i*13%24+5
  return use('track',x,y,-7+i%19,.085+i%9*.022,.13+i%7*.015)
})
await save('dust','<g opacity=".66">'+dust+'</g>',200,40)
await save('boot',use('track',22,11),44,22,2)
const lip=`
  <path fill="#72788d" d="M55 296Q122 344 225 354L242 365Q123 343 55 296M677 386Q772 365 838 346L827 356Q769 381 677 386M902 324Q961 286 966 263Q955 313 902 324"/>
  <path fill="#fffdf0" d="M14 256Q12 184 254 150Q188 176 125 190Q62 206 70 229Q35 229 37 276ZM540 122Q774 125 885 180Q828 170 778 174Q798 163 743 160Q648 152 540 122M245 384Q389 406 678 391Q648 370 549 382Q520 368 457 380Q385 387 245 370M848 359Q923 333 949 307Q893 328 861 329Q873 337 832 348Z"/>
  <path fill="#cfdae9" d="M228 365Q283 385 383 387L300 384ZM671 395Q771 373 805 368L773 383Z"/>`
await save('spa',use('water')+lip+use('steamPlume',500,180,0,3.8),1000,420)
await save('lost',person('ring',157,336,.7,4)+person('child',313,347,.72,3)+person('white',467,328,.71,3,1),600,375)
await save('mist',use('steamPlume',120,160,0,2.6),300,180)
for(const s of [false,true]){
  const w=s?780:1500,h=s?1040:640
  const plate=(name,art)=>save((s?'m-':'')+name,art,w,h,s?1:1.25)
  const fw=w*1.6,base=s?191:183
  const banks='<path d="M0 '+base+' Q530 '+(base+64)+' '+(fw*.392)+' 45T'+fw+' -30V'+h+'H0Z" fill="url(#day-slope)"/>'
  await save((s?'m-':'')+'fork',snow(fw,h)+valley(fw,base)+(s?
    town(594,base-11,1.33)+pine(894,188,112)+pine(954,181,157)+
    '<path fill="url(#day-slope)" d="M0 193Q445 219 813 192T1248 207V1040H0Z"/>':
    town(fw*.225,base,.95)+banks)+
    pine(27,base+120,320)+pine(fw*.18,base+29,170)+pine(fw*.2,base+20,231)+
    use('stone',fw*.27,h*.96)+use('grass',fw*.56,h*.997)+use('tuft',fw*.78,h*.96)+use('stone',fw*.79,h*.985),fw,h)
  const high=s?334:218
  const outside=snow(w,h)+valley(w,high)+village(s?380:1178,high,s?1.13:1.44)+
    pine(w-18,high+140,373)+pine(w-106,high+135,219)+pine(38,high+94,319)+pine(117,high+89,175)+edge(w,h)
  await plate('valley',outside)
  await plate('baths',outside.replace(village(s?380:1178,high,s?1.13:1.44),town(s?380:1178,high,s?1.13:1.44)))
  await plate('split',snow(w,h)+valley(w,high)+town(s?180:307,high,1.33)+
    use('dip',s?-862:-310,s?-245:-381,0,s?1.08:1.2,s?1.12:1.37)+
    (s?pine(30,650,392):pine(1479,320,382))+edge(w,h))
  await plate('office',outside+use('office',s?90:713,s?105:13,0,s?.93:1.06)+
    use('bench',s?381:1092,s?698:575,-4,s?.84:.87))
  await plate('rack',outside+use('rail',w*.025,0,0,1,3)+use('rail',w*.975,0,0,1,3))
}
await stationery({save,repeat,valley,pine,village,snow})
