// node src/components/square/art/game.js builds the compact subset used
// when the animation sheets are absent, and the script-free opening.
import {writeFileSync} from 'node:fs'
import {sharp,render} from './output.js'
import {oval,group,move,line,rng,path} from './brush.js'
import {rack,folded,pavement} from './square.js'
import {shade,rect,sky,linear,ripples} from './daylight.js'
import {canopy} from './umbrella.js'
import {walker,legs} from './walkers.js'
import {crew} from './staff.js'
import {rainfall} from './weather.js'
import {layout,paintGame} from '../gathering.ts'
import {start} from '../game.ts'
const file=name=>new URL('../plates/'+name,import.meta.url)
const sprites={}
function add(key,d,x,y,w,h){sprites[key]={d,x,y,w,h}}
const r=rng(39)
const ground=group(pavement(true),'translate(-130 -48) scale(.72)')+
 rect(0,0,900,620,'#294e6a',.38)+ripples(900,620,1.24)+
 '<defs>'+linear('weather',[['#071b2e',0,.96],['#102b40',.16,.92],['#16384e',.32,.13],['#112e46',.66,.07],['#0c2137',.87,.94]])+'</defs>'+
 rect(0,0,900,620,'url(#weather)')
add('ground',ground,0,0,900,620)
for(let i=0;i<6;i++){
  add('open'+i,canopy(i,10),-46,-46,92,92)
  add('cross'+i,walker(i),-32,-80,64,82)
}
for(let i=0;i<10;i++)add('unfold'+i,canopy(1,i),-51,-49,102,104)
add('legs0-2',legs(.1,0),-24,-32,52,48)
add('staff',crew(true),-40,-108,98,120)
for(const key of [false,true]){
  let d=rack(9)
  for(let i=0;i<(key?2:9);i++)d+=group(folded(),move(14+27*i,-4-7.56*i))
  if(key)d+=line('M241 -68L199 36V-24L241 -130Z','#c9dae4',5)
  add(key?'opened':'rack',d,-21,-172,290,224)
}
add('shadow',shade(0,0,40,12),-42,-14,84,28)
add('echo',group(oval(0,9,30,20,'#ff5300',.7),'','filter="url(#soft)"'),-54,-27,108,78)
add('figure',group(oval(0,-52,22,21,'#243847')+path('M-14 -48H14L19 -22L10 -19L8 2H2L-1 -14L-7 2H-14L-11 -20H-17Z','#102539'),'','filter="url(#soft)"'),-44,-100,88,114)
// Feather the edge of a single area of condensation across a group.
const fog=rng(259)
let mist='<defs><filter id="fog" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="21"/></filter></defs>'+
 group(path('M-139 -92Q-123 -162 -58 -137T65 -141Q156 -164 139 -62T145 58Q150 135 86 127T-43 144Q-136 162 -130 91T-139 -92Z','#d6edfa',.4)+
   path('M-142 -56Q-48 -111 108 -76L129 -8Q51 -35 -114 32ZM-96 128L90 66L127 112Z','#f5ffff',.15),'','filter="url(#fog)"')
for(let j=0;j<660;j++)mist+=oval(fog(-144,144),fog(-135,135),fog(.4,1.8),fog(.6,2.1),'#efffff',fog(.06,.34))
add('mist',mist,-200,-200,400,400)
let glass=group(rainfall(),'scale(1.8 1.3)','opacity=".30"')
for(let j=0;j<155;j++){
 const x=j<70?r(0,58):j<140?r(842,900):r(0,900),y=r(165,463),s=r(.22,1.04)
 const drop=oval(0,0,4,6,'#123247',.48)+oval(.4,.7,3.3,4.8,'#d2e7ed',.43)+
   line('M-1 3Q1 6 3 1','#ffffff',1.6,.89)+oval(-1,-3,1,1,'white')
 glass+=group((j%8||y<270?'':line('M0 0C-5 -65 13 -45 5 -154','#f1ffff',3,.29))+drop,move(x,y,s))
}
add('glass',glass,0,0,900,620)
const bounds={},sheet=[]
let u=0,v=0,H=0
for(const [name,{d,x,y,w,h}] of Object.entries(sprites).sort((a,b)=>b[1].h-a[1].h)){
 if(u+w>1820){u=0;v=H}
 sheet.push({input:await render(sky+d,x,y,w,h).png().toBuffer(),left:u,top:v})
 bounds[name]=[u,v,w,h,x,y]
 u+=w+2
 H=Math.max(H,v+h+2)
}
writeFileSync(file('game.json'),JSON.stringify(bounds))
const save=(name,img)=>img.webp({quality:68,alphaQuality:56,effort:5}).toBuffer().then(b=>writeFileSync(file(name+'.webp'),b))
await save('game',sharp({create:{width:1820,height:H,channels:4,background:'#0000'}}).composite(sheet))
let d='',defs=''
const used=new Set()
const people=layout(start('page'),'start')
paintGame((key,x,y,k=1,a=1,f=1,h=1)=>{
 used.add(key)
 d+=group(`<use href="#g-${key}"/>`,`translate(${x} ${y}) scale(${f*k} ${k*h})`,`opacity="${a}"`)
},people,people,1)
for(const key of used)defs+=`<g id="g-${key}">${sprites[key].d}</g>`
await save('situation',render(sky+'<defs>'+defs+'</defs>'+d,0,0,900,620))
