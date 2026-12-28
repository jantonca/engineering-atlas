import { path, line, oval, group } from './brush.js'
import { rect, linear, shade, ink, shift, ripples, light } from './daylight.js'
import { tour, visitor } from './tour.js'
import { returningTour } from '../clearing.ts'
import { dimensions } from '../trace.ts'

// A straight spine with the neck turned to a companion or tilted up at the sky.
function strolling(i){
 const body=['#3f566e','#354950','#405763','#663e55','#456780','#2c465b'][i%6]
 const face=['#b07f6f','#815951','#debaa2'][i%3]
 const child=i===1
 let head=oval(0,-61,9,11,face)+path('M5 -63L13 -58L8 -57L6 -53H1Z',face)+
  path('M-8 -54Q-17 -70 1 -73Q12 -72 11 -64L4 -65L-1 -59L-1 -55L-6 -56Z',i===3?'#bfc9c7':ink)+
  line('M-8 -67Q-3 -73 6 -70','#cfe4ea',1.4)+line('M6 -57l2 -1',ink,.9)
 if(i%3===1)head+=oval(-6,-70,5,5,ink)
 let d=path('M-12 -42Q-10 -54 2 -53Q14 -52 13 -34L15 -18L-14 -18Z',body)+
  path('M-9 -44L1 -49L-5 -28L3 -18L-15 -18Z',ink,.31)+line('M-11 -44Q-7 -55 5 -52','#c0d5db',2)
 const arm=p=>line(p,ink,8)+line(p,body,6)+line(p,'#efffff',1,.29)
 const talk=i===0||i===2
 d+=arm('M-9 -45L-18 -34L-21 -24')+oval(-21,-22,2.6,3,face)
 d+=talk?arm('M8 -45L17 -31L30 -40')+oval(32,-42,4,3,face)
  :arm('M8 -45L17 -32L22 -26')+oval(22,-23,3,3,face)
 return d+group(head,'rotate('+(child?-36:i===0?18:-5)+' 0 -54)')
}

export function cast(add){
 tour.forEach(([x,y],i)=>{
   add('holding'+i,shift(visitor(i,true,false,'holding'),-x,-y),-45,-96,90,108,1.5)
   add('phoneLight'+i,shift(visitor(i,true,false,'signal'),-x,-y),-55,-88,110,88,1)
 })
 for(const i of returningTour){
   const [x,y,k,dir]=tour[i]
   const d=group(visitor(i,false,i!==15,'return'),`scale(${dir/k} ${1/k}) translate(${-x} ${-y})`)
   add('home'+i,d,-40,-85,80,95,2)
 }
 for(let i=0;i<6;i++)add('stroll'+i,strolling(i),-40,-85,80,85,2)
 const arm=path('M-8 -45L-19 -29L-29 -44',ink)+line('M-8 -45L-19 -29L-29 -44','#384e64',7)+oval(-30,-46,3,3,'#bb947d')
 add('returning',arm,-42,-54,60,60,2)
}

export function courtyard(m){
 const {w,h}=dimensions(m)
 return rect(-460,-96,w+920,h+192,'#11364c',.23)+light(w*.69,h*.43,w*.63,h*.62,.48)+shade(w*.23,h,w*.7,h*.35,.74)+
   group(ripples(w*1.65,h+192,m?.87:1.63),'translate('+(-w*.32)+' -96)','opacity=".61"')+
   '<defs>'+linear('cool',m?
     [['#092139',0,.99],['#092139',.16,.82],['#0c2943',.41,0],['#0c2943',.7,0],['#092139',.96,.95]]:
     [['#092139',0,.98],['#092139',.31,.79],['#0c2943',.55,0],['#0c2943',.82,.21],['#092139',1,.82]],m?0:1,m?1:.21)+'</defs>'+
   rect(-460,-96,w+920,h+192,'url(#cool)')
}
export function sunshine(m) {
 const {w,h}=dimensions(m)
 return '<defs>'+linear('sunlight',[['#fff9db',0,.85],['#ffffea',.68,.2],['#fff8ec',1,0]],-.3,1)+'</defs>'+
   path(m?'M234 -111L-148 695V981L81 981L544 -81V-111Z':'M882 -111L-466 795L-233 874H321L1670 -111Z','url(#sunlight)')+
   path(m?'M627 -130L34 960H183L777 -130Z':'M2000 -174L206 932H636L2332 -174Z','url(#sunlight)',.69)+
   oval(w*.71,h*.06,w*.56,h*.68,'url(#rimLight)',.63)+shade(0,h,w*.67,h*.66,.5)+
   (m?'':shade(-25,10,800,650,.86))
}
