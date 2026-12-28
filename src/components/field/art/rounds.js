// Run with node src/components/field/art/rounds.js after editing the fabrics.
import {writeFileSync} from 'node:fs'
import {clip,grad,g,rect,oval,path,line,many,pt,horizontal} from './brush.js'
import {pack} from './pack.js'
import {patterns,envelope} from './silk.js'
import {drape} from './drape.js'

import {tailor,sleeve,loose,patch} from './repair.js'
import {inside,hull} from './basket.js'
import {traveller,companion,passenger} from './people.js'
import {roll} from './equipment.js'
const colors=['#815783','#bf632c','#20696c','#446d9c','#624880','#b35e36','#304976','#226a74','#b86436','#454c79','#196674']
const flax='#ffebb5'
const shade=grad('fold',[[0,'#2b0d30',.76],[.15,'#ffd07d',.34],[.32,'#ffd173',.03],[.63,'#521233',.14],[1,'#1e1139',.94]])
function bundle(i){
 const d='M-94 -79Q-90 -89 -58 -87L-28 -89L-4 -84Q27 -89 67 -86Q98 -82 97 -44Q99 -1 68 -1H-82Q-113 -15 -94 -79Z'
 const motif=[
  ()=>oval(-16,-49,30,30,flax),
  ()=>many(6,j=>many(4,k=>(j+k)%2?rect(j*29-100,k*23-90,29,23,flax):'')),
  ()=>rect(-105,-90,90,90,flax),
  ()=>many(4,j=>path('M'+pt(j*68-200,0)+'l108 -90h36L'+pt(j*68-164,0)+'Z',flax)),
  ()=>path('M-20 -87L-9 -60H24L-1 -40L8 -8L-20 -26L-51 -6L-40 -39L-66 -60H-32Z',flax),
  ()=>many(2,j=>path('M-106 '+(-61+j*31)+'q21 -29 50 -9t51 1t56 0t54 0v16q-26 22 -54 0t-56 0t-51 1t-50 8Z',flax)),
  ()=>many(3,j=>path('M'+pt(-77+j*60,-83)+'l28 36 -28 36 -29 -36Z','#ffca65')),
  ()=>line('M-112 -18C-40 7 46 -12 22 -60C4 -90 -57 -88 -55 -47C-52 -22 -7 -24 -10 -47Q-10 -63 -34 -53',flax,12),
  ()=>rect(-106,-91,210,25,'#ffb245')+rect(-106,-49,210,26,flax),
  ()=>many(8,j=>oval(-19+32*Math.cos(j*Math.PI/4),-44+31*Math.sin(j*Math.PI/4),9,9,flax)),
  ()=>many(5,j=>rect(-106+j*38,-87,17,87,flax))
 ]
 let body=path(d,colors[i])+g('pattern',motif[i](),' ',clip('pack'+i,d))+path(d,shade)+
 many(6,j=>line('M-86 '+(-78+13*j)+'q68 4 138 0','#3e1932',1.3,.45))+
 line('M-98 -60Q-94 -89 -74 -86L-27 -88','#ffda88',2)+oval(71,-44,29,43,'#231832')+
 many(5,j=>line('M'+pt(72,-83+j*8)+'a'+pt(25-j*5,39-j*8)+' 0 1 1 -3 1',j%2?colors[i]:'#fdb764',4,.86))
 for(const x of [-67,34]){
   const d='M'+x+' -86q-22 37 1 84'
   body+=line(d,'#281929',10)+line(d,'#e99250',1.5)+rect(x-18,-39,13,11,'#f7ba6c')+rect(x-16,-37,9,7,'#372535')
 }
 return body
}
const plan={},tiles=[]
for(const [i,id] of patterns.entries()){
 tiles.push({key:'bundle'+i,body:bundle(i),x:-108,y:-96,w:216,h:104,k:i<4?2.6:1.65})
 for(let j=2;j<=10;j++){
   const t=j/10,{cy,y,depth}=drape(t),top=Math.floor(cy-12),key='air'+i+'-'+j
   tiles.push({key,body:envelope(id,t,key),x:-326,y:top,w:608,h:Math.ceil(y+depth+28-top),k:j===10?.48:.24})
 }
}
tiles.push({key:'radio',x:-25,y:-71,w:50,h:118,k:2,body:
 rect(-17,-65,6,58,'#201c30',1,2)+rect(-21,-29,44,72,'#1a1d2d',1,6)+
 rect(-18,-25,38,61,'#4c4952',1,4)+rect(-13,-21,28,16,'#c5e4a8')+rect(-9,-17,17,7,'#1d2537')+
 many(4,i=>rect(-13,7+i*6,27,3,'#151326'))+rect(11,-32,7,6,'#ff9935')})
tiles.push(
 {key:'bigRoll',body:roll(),x:-104,y:-96,w:212,h:102,k:4.25},
 {key:'kneel',body:tailor(),x:-86,y:-123,w:172,h:136,k:4.5},
 {key:'sleeve',body:sleeve(),x:-70,y:-13,w:87,h:37,k:4.5},
 {key:'patch',body:patch(),x:-46,y:-34,w:92,h:68,k:3.5},
 {key:'loose',body:loose(),x:-160,y:-82,w:344,h:93,k:3.5})
// Both sizes use the same portraits. The green hat stays with the chevrons.
const outfits=[
 ['#28577a','#d5823e','#fff0cb','#714022','#bd7235','#632f25','#ab5737'],
 ['#375544','#554477','#e69344','#282233','#e0c59b','#be7443','#ffd39c'],
 ['#694474','#35506e','#86d3e1','#bdb7a9','#231825','#542a24','#935239'],
 ['#aa6733','#337373','#b489d0','#201932','#cf8a37','#c97d53','#ffc481'],
 ['#35637f','#816338','#ffbf40','#e7d6ac','#66351e','#7a3c2a','#cb7640'],
]
outfits.forEach(([jacketColor,coatColor,hat,hairA,hairB,faceColor,light],index)=>{
 const i=index+1
 const man=traveller({jacketColor,locks:hairA,faceColor,light})
 const woman=companion(.7,{coatColor,hat,locks:hairB,faceColor,light})
 const pair=inside(false)+passenger('pilot'+i,0,805)+g('a'+i,man,'translate(-46 816)')+
   g('b'+i,woman,'translate(43 817)')+hull('pair'+i,false)
 tiles.push({key:'pair'+i,body:pair,x:-108,y:638,w:216,h:205,k:1.1},
   {key:'manGame'+i,body:man,x:-32,y:-165,w:80,h:130,k:1.45},
   {key:'womanGame'+i,body:woman,x:-52,y:-160,w:104,h:128,k:1.45})
})
await pack(tiles,plan,'rounds',85)
writeFileSync(new URL('../plates/rounds.json',import.meta.url),JSON.stringify(plan)+'\n')
