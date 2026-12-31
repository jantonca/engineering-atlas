// Run node src/components/maze/art/autumn.js before prints.js.
import {banks} from "./overlap.js"
import {seq,g,at,path,oval,line,box,cream,ink,round} from './brush.js'
import {coats,complexions,head} from './visitors.js'
import {keeperFace,keeperBody} from './keeper.js'
import {lateActing} from './lateActing.js'
import {writeFileSync} from 'node:fs'
import {sharp,render} from './contact.js'
const file=name=>new URL('../day/'+name,import.meta.url).pathname
const boxes={},drawings=[],width=2048
let x=0,y=0,height=0
function add(key,body,k=1.52,dx=-90,dy=-104,span=184,high=120){
  const w=Math.ceil(span*k),h=Math.ceil(high*k)
  if(x+w>width){x=0;y=height}
  boxes[key]=[x,y,w,h,dx,dy,k]
  drawings.push(g('',body,at(x-k*dx,y-k*dy,k)))
  x+=w+3;height=Math.max(height,y+h+3)
}
function limbs(pose,c,sock){
 const steps=[
 [[-10,-14,-7,0],[10,-15,9,-2]],
 [[-4,-12,-17,-6],[11,-19,17,0]],
 [[-12,-14,-12,-1],[8,-12,-5,-5]],
 [[-10,-15,-18,-3],[14,-26,23,-19]],
 [[-5,-15,-1,-6],[6,-15,12,0]]]
 return steps[pose].map(([u,v,x,y],i)=>{
 let col=i?c:ink
 return line('M'+(i?5:-5)+' -30L'+u+' '+v+'L'+x+' '+(y-4),col,10,round)+
 line('M'+(u+4)+' '+(v+1)+'L'+(x+4)+' '+(y-5),i?'#858295':'#42415c',1.6)+
 g('',path('M-5 -6H5L6 -3L11 -1L12 2L-5 2Z',ink)+path('M-5 -1Q4 1 12 0L11 3H-5Z',sock)+box(-5,-9,10,3,sock),at(x,y,1,i&&pose===3?-43:i&&pose===1?-18:!i&&pose===1?30:0))
 }).join('')
}
function measure(flip,hammer=0,span=0){
 const [lo,mid,hi,trim]=coats.brick
 const [shade,skin,glow]=complexions[flip?1:3]
 const boots=path('M-34 -9L-47 1L-70 0L-78 -7L-81 -19L-87 -19L-87 2Q-85 10 -75 8L-41 9L-24 -2Z','#30253a')+
  path('M-66 0L-76 -6L-79 -18H-88V4L-83 8H-73Z','#62332e')+
  line('M-85 -19L-84 4L-79 6','#ffb361',3)+
  path('M-65 -22Q-60 -36 -46 -29L-29 -30Q-20 -30 -21 -23L-26 -7L-16 -4L-35 -4L-36 -15L-49 -11L-57 -1L-68 -1Z','#263254')+
  path('M-62 -8L-49 -24L-26 -29L-33 -23L-48 -17L-55 -6Z','#536187')+
  path('M-26 -11L-16 -6Q-10 -6 -12 2L-37 3L-36 -12Z','#563132')+
  line('M-37 2H-12M-36 -12H-24','#f3954b',2.4)
 const jacket=path('M-67 -19Q-67 -39 -42 -56Q-22 -66 -23 -39L-33 -32L-44 -16Z',lo)+
  path('M-66 -26Q-57 -49 -40 -54L-25 -51L-32 -39Q-49 -38 -46 -23Z',mid)+
  path('M-63 -34Q-55 -51 -35 -54L-48 -46L-53 -37L-55 -42Z',hi)+
  path('M-48 -55L-36 -59L-23 -46L-27 -42Z',trim)+
  line('M-64 -24L-49 -20',trim,2)
 const face=g('',head(flip?1:3,flip?'cap':'wool',flip?0:2,20,flip?'beard':'glass'),at(-30,7,1))
 const arm=line('M-34 -43L-21 -29L-2 -27',lo,11,round)+
  line('M-34 -43L-21 -31L-2 -29',mid,8,round)+line('M-19 -34L-5 -33',hi,2,round)+
  path('M-11 -35L-6 -35L-6 -23L-11 -23Z',trim)+
  oval(-2,-27,6,6,shade)+oval(-1,-28,5,5,skin)+line('M-4 -31L3 -30M-4 -28L3 -27',glow,1.7,round)
 const tool=g('',path('M-25 -3L9 -4L8 3H-25Z','#6e3729')+box(-25,-3,31,3,'#ffbc58')+
  path('M-7 -12H7L8 10H-8Z','#2c2433')+box(-7,6,15,4,'#6d7286')+box(-6,-11,12,3,'#ffedb2')+
  line('M4 -6V4','#5b5466',2),at(1,-70,1,-34))
 const near=flip?g('',tool+line('M-46 -43L-32 -41L-13 -59',lo,13,round)+
  line('M-46 -46L-33 -44L-17 -59',mid,10,round)+line('M-32 -49L-19 -63',hi,3,round)+
  line('M-20 -62L-14 -55',trim,4)+oval(-12,-60,6,6,skin)+line('M-15 -64L-10 -58',glow,2,round),'rotate('+hammer+' -46 -43)'):
  g('',line('M-46 -44L-48 -20L-30 -17',lo,13,round)+line('M-46 -44L-48 -24L-30 -20',mid,10,round)+
  line('M-42 -27L-29 -24',hi,3)+oval(-26,-18,6,5,skin)+
  line('M-25 -18L-15 -19M-26 -16L-18 -11M-26 -19L-20 -24',skin,3,round),'rotate('+(-span*32)+' -46 -44)')
 return g('',boots+arm+jacket+face+near,'scale('+(flip?-1:1)+' 1)')
}
function gather(step){
 // The same farmhand has gathered up the surplus at the second reading.
 const [lo,mid,hi,trim]=coats.brick
 const loops=seq(6,i=>{
  const d='M0 -4C-45 12 -15 57 4 46C25 40 32 -10 0 -4Z'
  return g('',line(d,'#6e3426',6)+line(d,'#eab04d',4)+line(d,'#ffed9b',2,'stroke-dasharray="1 2"'),at(6*i-15,0,1-i*.048,i*6-17))
 })
 const coil=g('',line('M-5 8Q-28 40 -18 54Q-16 61 -27 60','#e3a442',4)+loops+
  line('M-6 -6L-2 5M-1 -6L3 5M4 -6L8 5','#b35f25',4),at(30,-59))
 const reach=line('M-8 -51L8 -39L28 -58',lo,14,round)+line('M-8 -54L7 -44L23 -60',mid,10,round)+
  line('M6 -50L22 -64',hi,3)+line('M21 -65L28 -55',trim,4)+oval(30,-62,6.6,6,'#c06034')+
  line('M27 -65L30 -60M30 -66L34 -61','#ffb875',2,round)
 const body=limbs(step,'#263254',cream)+path('M-17 -23Q-22 -46 -10 -59L9 -59L19 -27L14 -23Z',lo)+
  path('M-8 -56Q-15 -47 -12 -34L8 -29L14 -31L10 -54Z',mid)+
  path('M-17 -50L-10 -58L5 -55L-5 -51Z',hi)+line('M-10 -59L11 -56',trim,5)+
  g('',head(1,'cap',0,14,'beard'),at(1,7,1.18))
 return g('',body+coil+reach,'scale(-1 1)')
}
for(let j=0;j<=3;j++)add('low'+j,measure(false,0,j/3),2.6,-93,-100,119,115)
for(let i=0;i<=4;i++)add('high'+i,measure(true,i*9),2.6,-38,-102,131,118)
for(const i of [0,1,2,4])add('coil'+i,gather(i),2.6)
for(let i=0;i<4;i++)for(const high of [true,false]){
  const body=limbs([1,2,4,0][i],'#263254',cream)+path('M-17 -23Q-22 -46 -10 -59L9 -59L19 -27L14 -23Z','#992c29')+
    path('M-14 -28Q-15 -56 0 -59L10 -55L16 -33Z','#de5026')+line('M-12 -58L12 -56','#ffe191',5)+
    head(high?1:3,high?'cap':'wool',high?0:2,-14,high?'beard':'glass')+
    line('M-8 -48L4 -35L32 -28','#8e3131',12,round)+line('M-6 -51L4 -38L29 -30','#ea6834',9,round)+
    oval(34,-27,6,6,high?'#ba542c':'#ffb35d')
  add((high?'outHigh':'outLow')+i,g('',''+body,'scale('+(high?-1:1)+' 1)'),2.25)
}
const bottle=path('M-9 -86H10V-52Q26 -35 23 -22L22 42Q0 52 -22 42L-21 -22Q-24 -40 -9 -52Z','#1c2932')+
  path('M0 -82L8 -79L7 -47Q19 -35 19 -20L17 38L-4 41L-8 -34L1 -47Z','#46704c')+
  line('M6 -78V-48L15 -33V34','#8cbd69',4)+box(-12,-83,24,9,'#fcc243')+box(-22,0,44,32,'#ffc655')+
  path('M-22 0Q0 8 22 0V23Q2 30 -22 24Z',cream)+oval(2,14,10,9,'#bd3f27')+path('M3 8Q-3 -6 13 4Z','#54823c')
const lamp=line('M-34 68Q-35 -20 0 0Q36 12 33 65','#542237',8)+
  path('M-38 42H38L31 123H-35Z','#48203a')+path('M-30 49H30L22 114H-26Z','#ff9f27')+
  box(-17,49,32,65,'#fff590')+oval(0,89,13,23,cream)+box(-39,113,78,7,'#cc552b')+
  path('M-43 45L-20 26H17L43 45Z','#773526')+line('M-40 42H38','#ffb657',6)
function keeper(step){
 const {boots,arm,suit}=keeperBody(step)
 const turn=26
 const hand=path('M117 -265L120 -283Q132 -301 149 -285L155 -268L148 -249L119 -254Z','#97352b')+
   g('',lamp,at(137,-273,1,-turn))+
   path('M116 -262L119 -288Q122 -294 145 -290L149 -267Q138 -249 116 -262Z','#f79746')+
   line('M122 -288L144 -285M120 -280L144 -277M119 -273L143 -269','#ffd599',5,round)
 return boots+g('',arm+hand,'rotate('+turn+' 61 -207)')+suit+
  g('',keeperFace(0,0),at(0,-260,1,9))
}
lateActing(add,limbs,bottle)
for(let j=-1;j<=1;j++)add('lamp'+j,keeper(j),1,-120,-376,355,410)
add('bottle',bottle,2,-31,-96,65,150)
function squash(j){
 const lit=j>2,skin=lit?'#ff8521':['#c35622','#c04c20','#d46e29'][j],hi=lit?'#ffde48':'#ef9542'
 const leaf=path('M0 0L-14 -1L-28 -15L-14 -12L-9 -25L-4 -16L10 -20L7 -11Z','#505138')+
   line('M1 2L-15 -15M-6 -6L-6 -19M-9 -11L-16 -9','#a58b42',1.4)
 const vine=g('',leaf,at(-22,-8,1,j*73))+g('',leaf,at(25,-5,1,100+j*17))+
   line('M-46 0Q-37 -14 -10 -6Q33 2 47 -21Q59 -28 51 -18Q46 -13 47 -18','#92723e',2)
 const eyes=path('M-20 -21L-12 -32L-7 -19ZM7 -19L14 -32L20 -21ZM-3 -16L0 -21L4 -16Z',cream)
 const mouth=path(j===3?'M-17 -15L-8 -11L-8 -8L-4 -8L-4 -11L6 -11L16 -15Q3 4 -17 -15Z':'M-16 -5Q-2 -23 16 -6L6 -9V-6L2 -7L2 -11Z',cream)
 return oval(-7,-1,41,6,'#21132c','opacity=".65"')+vine+
   oval(0,-19,31,21,lit?'#ff5a13':'#742234')+
   seq(5,i=>g('',oval(0,0,11,19,skin)+path('M-9 -3Q-9 -20 3 -18Q-3 -16 -9 -3Z',hi)+
     path('M-8 10Q1 21 9 4Q3 25 -8 15Z',lit?'#df4014':'#8e2b21'),at((i-2)*10,-19+(i===2?1:0),1,(i-2)*7)))+
   path('M-4 -35L-2 -45L7 -51L9 -47L4 -42L5 -36Z','#555332')+line('M2 -37L1 -44L8 -49','#c79b48',2)+
   (lit?eyes+mouth:'')
}
for(let j=0;j<5;j++)add('fruit'+j,squash(j),2,-65,-59,131,70)
// Small, irregular stands. Leave the spaces between them as bare soil.
for(let j=0;j<6;j++){
 const stand=seq(3+j%3,i=>{
   const old=(i+j)%3===1,h=66+17*Math.sin(25*i+j*7),x=(i-1.5)*14+4*Math.cos(i*42+j)
   const shape=old?'M0 0L38 12L0 23Z':'M0 0Q15 -4 35 0L25 12L36 22Q15 20 0 23Z'
   return g('',line('M-3 1L-27 6','#663128',2)+line('M0 0V-'+h,'#53273a',3)+
     line('M1 -1V-'+h,'#ffbf67',1.1)+g('',path(shape,old?'#9c174d':'#04807e')+
       path('M1 0Q11 -5 32 0L2 4Z',old?'#ff8072':'#9dffe1')+
       path('M1 2L20 3L4 15L1 18Z',old?'#d03350':'#18b8aa')+oval(0,-3,2.6,2.4,cream),at(0,-h)),
      at(x,-8+6*Math.cos(i+j),.8+.13*Math.cos(i*4+j),8*Math.sin(i*7+j*51)))
 })
 add('pennant'+j,stand,1.8,-73,-105,173,124)
}
// Broken stalks, pale husks and pairs of frost crystals on the soil.
for(let j=0;j<2;j++){
  const pale=j?'#fffce5':'#ffe088',shadow=j?'#52456a':'#602e26'
  const blade=(i)=>{
    const x=7+(.5+.5*Math.sin(51.34*i))*209,y=16+(.5+.5*Math.cos(4.791*i))*37
    return g('',path('M0 0L-21 6L-5 2L-9 1Z',shadow,'opacity=".48"')+
      path('M0 0L-2 -16L1 -14L1 -6L7 -10L5 -6L1 -3L2 0Z',i%2?'#ae6744':'#955743')+
      path('M0 -1L-1 -15L2 -15L1 -5L7 -10L3 -4Z',pale)+
      (i%3?'':path('M0 0Q-6 -9 -11 -9Q-6 -10 0 -3Z',pale)),at(x,y,.3+(i%6)*.12,27*Math.sin(i*7)))
  }
  add('stubble'+j,seq(74,blade),1.6,-19,-2,254,69)
}
async function sheet(name){
  const png=await render(drawings.join(''),width,height).png().toBuffer()
  await sharp(png).webp({quality:77,effort:6,alphaQuality:81}).toFile(file(name+'.webp'))
  if(process.argv.includes('--sheet'))await sharp(png).resize(840).flatten({background:'#af805a'}).jpeg().toFile('.astro/'+name+'.jpg')
}
// Only the moving finale needs the leaves in front of the walkers.
await sheet('autumn')
drawings.length=0
x=y=height=0
for(const m of [false,true])banks(m,add)
await sheet('banks')
writeFileSync(file('autumn.json'),JSON.stringify(boxes)+'\n')
