import { path, line, group, move, oval, rng, splash } from './brush.js'

// Feet, height, facing, slope of shoulders, gesture, hair, fabric, accessory.
export const tour = [
 [793,616,1.09,1,4,'reach','crop','navy','pack'],
 [848,630,.94,-1,-5,'phone','tail','moss','tote'],
 [875,587,.95,1,6,'reach','bob','plum',''],
 [932,598,1.11,-1,-3,'phone','crop','ink',''],
 [992,552,.91,-1,4,'reach','silver','slate','pack'],
 [1037,578,.93,1,6,'phone','bun','wine','tote'],
 [1095,531,1.05,-1,4,'phone','crop','navy',''],
 [743,677,1,1,5,'case','curl','slate',''],
 [796,704,1.12,-1,7,'phone','bald','ink','pack'],
 [892,657,1.04,-1,1,'share','bob','wine',''],
 [922,653,1.09,1,1,'share','crop','denim',''],
 [970,600,.65,1,5,'head','crop','sand',''],
 [1015,648,1.12,-1,6,'phone','curl','moss','bag'],
 [1088,608,1.06,-1,3,'watch','long','ink',''],
 [1164,560,.97,-1,6,'phone','bob','sand','tote'],
 [832,771,1.23,1,4,'seated','curl','denim',''],
 [857,698,.72,-1,6,'head','bun','denim',''],
 [954,708,1.08,-1,6,'phone','long','plum','tote'],
 [1008,717,.67,1,2,'phone','crop','wine','pack'],
 [1075,693,1.12,1,7,'talk','silver','navy',''],
 [1137,667,1,-1,1,'talk','bun','moss','bag'],
 [911,785,1.06,-1,2,'guide','tail','slate',''],
 [1041,776,1.01,-1,9,'phone','grey','sand','cane'],
 [1196,646,1.11,-1,4,'phone','crop','ink','bag']
]

const palette = {
 ink:['#172739','#56728a'], navy:['#203d56','#7798ae'], slate:['#436173','#9cbcc3'],
 wine:['#713043','#b47788'], plum:['#503953','#9a809c'], moss:['#3e594f','#90ae96'],
 sand:['#a18d72','#d8cdb3'], denim:['#345a81','#80a7c2']
}

const ink='#0c1a26', shoe='#091322'
export function visitor(i,wet=true,walking=false,checking=''){
 return figure(tour[i],i,wet,walking,checking)
}

// The two timed taps are new customers, outside the tour.
export function customer(late,wet=false,walking=false){
 const person=late?[0,0,1.12,1,2,'phone','curl','plum','']:
                    [0,0,.94,1,3,'phone','bob','denim','bag']
 return figure(person,late?8:1,wet,walking,'')
}

function figure(person,i,wet,walking,checking){
 const [x,y,s,dir,tilt,gesture,hair,c,luggage]=person
 const returning=checking==='return'
 const pose=returning && !['guide','seated','talk'].includes(gesture)?'carry':
   !returning && checking && gesture!=='seated'?'phone':gesture
 let signal=''
 const r=rng(1052+i*9051)
 const skin=['#ae7b6c','#d2a593','#77504b','#ac8072','#977369'][i%5]
 const [cloth,shine]=palette[c]
 const hairTone=({silver:'#aab7be',grey:'#888587',bald:'#655f60'})[hair] ||
   ['#141b21','#271d25','#212937','#412c30','#101621'][i%5]
 const build=[1.16,.95,1,1.19,.97,.91,1.12,.9,1.17,1,.95,1.12,.98,.9,.92,1.03,1.09,.97,1.1,1.05,1,.97,1.08,1.21][i]
 const coatLength=[-15,-27,-19,-12,-27,-13][i%6]
 const lean=pose==='phone'?r(4,8):2
 let legs='',body='',head='',arms='',back=''
 // Weight on one foot, the other just behind it.
 const foot=r(-11,-4), fwd=r(2,10)
 for(let side of [-1,1]){
   const u=side<0?foot:fwd, v=side<0?r(-1,4):r(-5,2), k=side*5
   legs+=group(path('M-3 -3Q-4 2 -1 3Q4 4 7 1Q8 -2 5 -3L1 -4Z',shoe)+
      line('M-2 2Q3 3 7 0','#8eabb3',.75,.43),move(u,v,1,side<0?18:-17))
   legs+=path(`M${k-4} -30L${u-3} ${v}q4 2 6 -1L${k+4} -30Z`,side<0?ink:'#172535')+
     line(`M${u-2} ${v-3}l-1 -3L${k-3} -22`,'#8498a1',1,.33)
 }
 const l=coatLength
 body=path(`M-12 -42Q-11 -53 2 -53Q15 -50 13 -40L10 -30L${l< -20?11:14} ${l-3}Q4 ${l+2} -2 ${l+1}L-14 ${l-2}Q-9 -32 -12 -42`,cloth)+
   path(`M-10 -43Q-4 -42 5 -47L9 -34L11 ${l-3}L2 ${l+1}L-9 ${l-2}L-4 -32Z`,ink,.55)+
   path(`M-10 -35L-12 ${l-3}L-6 ${l}L-8 -32L-3 -37Z`,shine,.35)+
   path('M-12 -43Q-10 -56 3 -52L8 -48L2 -45L-7 -43L-9 -39Z',shine)+
   line('M-12 -43Q-11 -52 -2 -52','#cadee2',1,.74)
 body=group(body,`scale(${build} 1)`)
 if(wet)body+=path('M-13 -42Q-11 -55 3 -53Q15 -51 14 -41L10 -38L6 -42L4 -34L0 -41L-4 -39L-7 -44L-12 -38Z',ink,.63)
 if(luggage==='pack'){
   back+=path('M-5 -45Q-14 -46 -15 -39L-15 -28Q-14 -24 -4 -25L0 -28L0 -40Z','#091625')+
     path('M-15 -39Q-13 -46 -4 -43L-2 -39L-10 -38L-13 -32Z','#3c5262')+
     line('M-15 -39Q-14 -45 -6 -44M-13 -33L-5 -34','#89a9b1',1)
 }else if(luggage==='cane'){
   back+=line('M-13 -28q-5 -3 -5 1L-19 1',ink,2.7)+oval(-14,-28,3,2.3,skin)
 }else if(luggage){
   const tote=luggage==='tote'
   back+=line('M-15 -26Q-12 -50 -7 -45Q-1 -42 -6 -24','#060e19',1.9)+
     path('M-17 -29L-5 -26L-6 -13L-18 -16Z',tote?'#89999b':'#0a1723')+
     path('M-18 -29L-14 -30L-13 -17L-18 -16Z',tote?'#c5c8bb':'#33485e')+
     line('M-17 -28L-6 -26','#d1dbd9',.9,.7)
 }
 const face=path('M-3 -56L9 -59L9 -54L11 -51L9 -50L8 -46L3 -46L2 -42L-4 -48Z',skin)
 head=face+path('M-7 -50C-14 -61 -4 -68 4 -64Q10 -62 10 -54L5 -55L4 -50L0 -49L-2 -46Z',hairTone)
 if(hair==='curl'){
   for(let j=0;j<9;j++)head+=oval(Math.cos(j*.7)*6,-57+Math.sin(j*.7)*6,3,3.5,hairTone)
 }
 if(hair==='bob')head+=path('M-9 -59L-11 -44L0 -41L5 -45L5 -55Z',hairTone)+line('M-8 -58L-9 -46M-6 -53L-6 -44','#536271',1,.65)
 if(hair==='bun'||hair==='tail')head+=oval(-6,-64,4.6,4,hairTone)+line('M-10 -64Q-9 -68 -5 -67','#78838b',1.3)
 if(hair==='tail')head+=path('M-5 -63Q-12 -64 -13 -55Q-13 -49 -17 -49Q-10 -44 -8 -53L-4 -56Z',hairTone)
 head+=path('M-8 -56Q-8 -65 1 -64L5 -62L0 -62L-3 -59L-4 -55Z','#627486',.56)+
   line('M-8 -59Q-6 -64 0 -64','#d4e4e5',.95,.7)
 if(hair==='bald')head+=oval(2,-60,7.4,5.3,skin)+line('M-4 -61Q-1 -66 5 -64','#fff',1,.55)
 if(hair==='long')head+=path('M-8 -59Q-14 -44 -9 -29L-6 -34L-7 -27L1 -34L3 -50L7 -56Z',hairTone)+line('M-6 -56L-8 -39M-3 -48L-4 -35',shine,1,.6)
 if(hair==='silver'||hair==='grey')head+=path('M-8 -55Q-12 -67 2 -66L11 -61L2 -62L5 -58L-4 -59L-6 -51Z','#d0d8d7')+line('M4 -54L11 -55L10 -52L8 -52',ink,1)
 if(pose==='watch')head+=oval(1,-56,8.6,8.4,hairTone)
 if(wet && hair!=='bald')head+=path('M2 -58L10 -58L9 -51L7 -55L6 -52Z',hairTone)
 const bent=!returning&&(pose==='phone'||pose==='seated')
 head=group(head,`translate(${lean} ${bent&&wet?2:0}) rotate(${bent?wet?24:11:pose==='watch'?-18:0} 0 -54) scale(1 ${wet?.97:1})`)

 const sleeve=d=>line(d,ink,8.5)+line(d,cloth,7.1)+group(line(d,shine,2.3,.54),'translate(-1.5 -1.9)')
 if(returning&&['carry','seated'].includes(pose)){
   arms+=sleeve('M-9 -44L-15 -35L-15 -28M9 -42L15 -31L20 -34')+oval(20,-34,3,3,skin)
 }else if((!wet && ['case','head','share'].includes(pose)) || pose==='watch'){
   arms+=sleeve('M-8 -44L-11 -32L-10 -23M8 -43L11 -32L8 -25')
 }else if(pose==='talk'){
   arms+=sleeve('M-9 -42Q-13 -31 -5 -31L5 -33')
   if(hair==='silver')arms+=sleeve('M7 -43L15 -35L24 -40')+path('M22 -42Q19 -50 24 -44L30 -45Q32 -40 24 -38Z',skin)
   else arms+=sleeve('M6 -43L12 -34L13 -45')+oval(13,-48,2.7,4,skin)
 }else if(pose==='guide'){
   // The folder stays closed, with the edges of the pages visible.
   arms+=group(path('M-12 -14H12V14H-12Z','#272939')+path('M-11 -14H11V12H-11Z','#fcf7df')+
     path('M-12 -12H11V14H-12Z','#358789')+line('M-9 -11V13','#195566',1.6)+line('M-6 -8H4','#cee0d7',2),move(7,-35,1,12))+
     sleeve('M-9 -42Q-15 -20 10 -29')+oval(13,-30,3.6,2.5,skin)+sleeve('M10 -29L18 -34')+oval(19,-37,2.7,3.6,skin)
 }else if(pose==='share'){
   arms+=sleeve('M8 -42L13 -49L13 -56')+oval(13,-57,2.7,3.5,skin)
 }else if(pose==='phone'||pose==='reach'||pose==='seated'){
   const reach=pose==='reach', h=reach?r(-61,-55):r(-46,-37)
   const grip=reach?19:r(18,23)
   if(checking)signal=group(oval(0,0,22,23,'url(#pool)')+oval(0,0,10,10,'url(#pool)')+
     path('M-4 -5H4V5H-4Z','white')+line('M-9 -5l-4 -3M1 -9v-6M9 0h5', '#f1ffff',1.4),move(grip,h))
   const elbows=reach?'M6 -44Q10 -42 14 -44':'M6 -43Q8 -34 13 -32'
   arms+=sleeve(elbows+`L${grip-1} ${h+5}`)+oval(grip,h+3,3.4,3.5,skin)+
      group(path('M-4 -6H4V6H-4Z','#080d18')+path('M-3 -5H3V4H-3Z','#d9fbfb')+
        path('M-3 -5H2L-3 0Z','#fff')+oval(-3.5,1,1.1,2,skin),move(grip,h,1,reach?18:r(4,36)))
   if([1,8,15].includes(i)){
     arms+=sleeve(`M-5 -43Q2 -26 7 -29L${grip-4} ${h+6}`)+oval(grip-3,h+4,2.2,2.9,skin)
   }else if([3,12,23].includes(i)){
     arms+=sleeve('M-6 -42Q-7 -33 2 -36L6 -51')+path('M4 -49L6 -57L12 -59L13 -57L9 -55L8 -50Z',skin)
   }else if(luggage==='cane'){
     arms+=sleeve('M-8 -43L-12 -35L-14 -29')
   }else if(luggage==='pack'){
     arms+=sleeve('M-2 -41Q-1 -30 6 -30L12 -37')
   }else{
     arms+=sleeve('M-7 -42Q-12 -34 -6 -29L1 -26')
   }

 }else if(pose==='head'){
   arms+=sleeve('M-9 -43L-15 -53L-6 -62')+oval(-4,-63,4,2.5,skin)+sleeve('M9 -43L16 -54L10 -60')
 }else if(pose==='case'){
   arms+=sleeve('M-8 -41L-17 -54L-13 -65M9 -44L17 -53L13 -66')+
     oval(-13,-65,2.5,4,skin)+oval(13,-64,3,3.4,skin)
   arms+=group(
     path('M-17 -5L13 -7L17 5L-13 8Z','#101826')+
     path('M-17 -5L12 -9L16 0L-14 4Z','#455665')+
     path('M-15 -5L12 -8L-13 -1Z','#8399a2')+
     line('M-5 -6L-5 -10L4 -11L6 -7','#0d1d2b',2),move(0,-66,1,-17))
 }
 let drizzle=''
 for(let j=0;j<9;j++){
   const u=r(-9,6),v=r(-52,-25)
   drizzle+=line(`M${u} ${v}l${-.4*dir} ${r(.3,2.7)}`,'#cbdfe3',r(.48,1.1),r(.25,.61))
 }
 if(i%3!==1)drizzle+=splash(lean-2,pose==='case'?-72:-64,r(.41,.72),r)

 if(i%2===0)drizzle+=splash(-9,-49,.82,r)
 drizzle+=line('M-11 -45l-1 8M-13 -23v6M8 -55v4','#def6ff',.9,.73)+oval(-13,-15,.85,1.45,'#dfffff')
 if(checking==='signal')legs=''
 let upper=group(checking==='signal'?signal:body+back+head+arms+(wet?drizzle:''),`rotate(${returning?0:tilt+(wet&&bent?4:0)} 0 -22)`)
 if(pose==='seated'){
   legs=path('M-6 -27L20 -24L25 -6L17 -4L11 -17L-6 -13Z','#1b3142')+
     line('M16 -19L21 -6L27 -5',ink,5)+line('M-14 -36L-10 -14L19 -13L24 -1L30 -2M16 -13L12 -3','#273b51',3)+
     oval(14,-3,3.8,4.6,shoe)+oval(14,-3,1.7,2.3,shine)
   upper=group(upper,'translate(-2 9)')+(checking==='signal'?'':wheel())
   if(checking==='signal')legs=''
 }
 return group((walking ? '' : legs)+upper,`translate(${x} ${y}) scale(${dir*s} ${s})`)
}

function wheel(){
 let spokes=''
 for(let i=0;i<6;i++)spokes+=group(line('M0 -14V14','#617d90',.9),`rotate(${i*30})`)
 return group(spokes+oval(0,0,3,3,ink)+line('M0 -14a14 14 0 1 0 .1 0',shoe,4)+
   line('M-11 7A13 13 0 0 1 11 -7','#acc8d3',1.4)+line('M-11 -5Q1 -14 14 -9',ink,3),'translate(-5 -12) skewX(-6) scale(.86 1)')
}

export function jacket(){
 return group(path('M-33 -40L-28 -68Q-17 -81 7 -78L26 -75L37 -40L26 -46L20 -65L7 -62L6 -51L0 -59L-17 -61L-28 -35Z','#172939')+
   path('M-31 -49L-27 -68Q-17 -81 7 -78L26 -75L32 -57L19 -68L5 -65L-12 -69L-21 -66Z','#486373')+
   line('M-26 -68Q-17 -80 4 -78M-24 -65L-31 -48M12 -77L24 -74L28 -65','#c8e2e5',1.5)+
   splash(-14,-76,.96,rng(9)),move(907,656,1,-4))
}
