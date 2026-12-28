// The two views from the accepted screen sketch, separated for animation.
// Run node src/components/field/art/contract.js before art/stills.js.
import {writeFileSync} from 'node:fs'
import {pack} from './pack.js'
import {g,at,pt,rect,line,path,oval,grad,horizontal,lamp,many} from './brush.js'
import {leather,pole,brass,steel,inside,hull} from './basket.js'
import {teal,camel,ink,skin} from './people.js'
const place=(p,x,y,s=1,r=0)=>'<g transform="'+at(x,y,s)+' rotate('+r+')">'+p+'</g>'
const stroke=(d,c,w,o=1)=>line(d,c,w,o,'stroke-linecap="round" stroke-linejoin="round"')
const hair="#211a28"
const slant='x2=".74" y2="1"'
function rig(){
 const enamel=grad('enamel',[[0,'#352237'],[.06,'#ffa94c'],[.13,'#feecaa'],[.24,'#88c8b6'],[.44,'#377d80'],[.78,'#174253'],[1,'#132036']],horizontal)
 const hose='M-70 -27C-36 -48 -66 41 -32 38Q-12 37 -16 3M70 -27C34 -43 73 36 28 34Q12 34 16 3'
 let p=stroke(hose,'#181628',5)+stroke(hose,'#9c5842',1.4)
 for(const x of [-74,74]){
  p+=place(rect(-4,-32,8,16,brass)+rect(-10,-31,20,4,'#782039',1,2)+rect(-8,-29,16,2,'#ec6742')+
   rect(-12,-25,24,8,steel,1,2)+rect(-17,38,34,7,steel,1,2)+
   path('M-20 37V-4Q-20 -17 -9 -20H9Q20 -17 20 -4V37Q18 43 0 43T-20 37',enamel)+
   path('M-20 -4Q0 1 20 -4V3Q0 9 -20 3Z',brass)+
   path('M-20 24Q0 29 20 24V31Q0 37 -20 31Z',steel)+
   stroke('M-15 19V9M-14 -9Q-13 -15 -6 -16','#fff9cd',2.2,.86)+
   line('M-20 -4Q0 1 20 -4M-20 24Q0 29 20 24','#ffd77d',1.3),x,0)
 }
 const flame=grad('fire',[[0,'#ff7125',.22],[.48,'#ff8b16'],[.89,'#ffe844'],[1,'#fffef2']])
 p+=oval(0,-26,65,62,lamp,.76)+rect(-50,3,100,8,steel,1,3)+rect(-49,3,98,1.8,'#ffe988')
 for(const x of [-16,16]){
  p+=place(path('M-9 -10C-18 -28 -4 -32 -9 -54Q3 -42 3 -28L8 -42Q16 -24 9 -10Z',flame)+
   path('M-7 -11Q-10 -19 -3 -24L0 -36Q1 -26 6 -22L9 -13Z','#fffdd9')+
   rect(-14,-13,28,24,steel,1,2)+many(5,i=>rect(-14,-12+i*4,28,1.8,ink))+
   rect(-14,-14,28,2,'#ffe694')+rect(-12,10,24,7,leather,1,2)+rect(-4,17,9,5,brass),x,0)
 }
 return p
}
function mooring(){
 let p=''
 for(const side of [-1,1]){
  const peg=rect(-4,-19,8,37,steel,1,1)+path('M-4 17L0 27L4 17Z',steel)+rect(-9,-23,18,6,brass,1,2)+rect(-6,-13,12,7,pole)+line('M-3 -5V17','#ffdfa0',1.5)
  p+=place(peg,side*91,0,1,-side*19)
  const d='M'+pt(95*side,-10)+'q'+pt(-29*side,39)+' '+pt(-51*side,12)+'t'+pt(-26*side,-2)
  p+=stroke(d,'#33202e',6)+stroke(d,'#f8b65d',3.5)+line(d,'#612c2c',3,.68,'stroke-dasharray="1.6 5"')
 }
 for(let i=0;i<5;i++){
  const d='M-47 0C-47 -16 48 -16 48 0S-47 16 -47 0Z'
  p+=place(line(d,'#321b2f',7)+line(d,'#d48442',5)+line(d,'#ffc061',3,.75,'stroke-dasharray="3 2"')+line(d,'#ffe691',1.2,.74),0,10-5*i,1,-4)
 }
 return p+place(rect(-9,-11,18,22,pole,1,3)+rect(-5,-12,3,24,brass),11,11,1,-8)
}
function device(isPhone){
 const id=isPhone?'phone':'tablet'
 const w=isPhone?82:158,h=isPhone?158:130,r=isPhone?24:17,m=isPhone?9:14
 const metal=grad(id+'-rim',[[0,'#fff6bd'],[.27,'#d49366'],[.41,'#301d32'],[.6,'#67818e'],[1,'#101023']],slant)
 const glass=grad(id+'-glass',[[0,'#aaccd6'],[.31,'#f7e8d2'],[.59,'#fff2d4'],[1,'#f4bf85']])
 const shine=grad(id+'-polish',[[0,'#fffcea',.48],[.19,'#fffee1',.09],[.65,'#fff',0],[1,'#fff',.22]],slant)
 let p=rect(-w-3,-h+4,w+6+w,h*2,'#110f20',1,r)+rect(-w-1.5,-h-1.5,w*2+3,h*2+3,metal,1,r+1)+
 rect(-w,-h,w*2,h*2,ink,1,r)+rect(-w+3,-h+3,w*2-6,h*2-6,'#0d1724',1,r-1)+
 rect(-w+m,-h+m,2*(w-m),2*(h-m),glass,1,r*.6)+oval(0,-h+5,2.6,2.6,'#3e5160')
 return p+rect(-w+m,-h+m,2*(w-m),2*(h-m),shine,1,r*.6)+line('M'+pt(-w+r,-h+1)+'h'+(w-6),'#fffed3',1.5,.72)
}


// Tight over-the-shoulder views of the passenger and the launch crew.
function profile(passenger){
 const id=passenger?'traveller':'crew'
 const face=grad(id+'-face',[[0,'#29182c'],[.45,'#6c3032'],[.75,'#b95538'],[.96,'#f49552'],[1,'#ffe296']],horizontal)
 const locks=grad(id+'-hair',[[0,'#0f1225'],[.5,'#23192a'],[.86,'#492434'],[1,'#893832']],horizontal)
 const wool=grad(id+'-wool',passenger?[[0,'#182b25'],[.36,'#364126'],[.74,'#788330'],[.93,'#b9ba44'],[1,'#ffb75a']]:[[0,'#121626'],[.48,'#12283b'],[.82,'#23465a'],[.97,'#448283'],[1,'#ffcd75']],horizontal)
 const jacket=grad(id+'-jacket',passenger?[[0,'#101426'],[.43,'#143044'],[.77,'#235a60'],[1,'#629591']]:[[0,'#21192a'],[.55,'#61302e'],[.88,'#cf712c'],[1,'#ffcc62']],horizontal)
 let p=path('M-320 1080V260L20 218L126 254L139 373Q165 393 169 518L238 1080Z',jacket)
 const chin=passenger?'M101 323L156 332Q181 337 185 321L188 299L197 292L193 285L198 280L198 268L211 265Q217 261 211 254L194 225L200 215L196 136L72 143Z':
 'M95 327L161 341Q195 348 191 315L201 301L196 292L202 287L199 273L220 268Q225 265 216 255L197 226L203 213L197 168L71 146Z'
 p+=path(chin,face)+path('M116 165L193 171L199 213L183 210L151 211L175 220L185 216L194 227L176 233L163 230L174 239L150 272L124 265Z','#793230',.49)+
 path('M173 236L193 230L210 257L191 254L196 246L173 253Z','#ffb956',.48)+
 path('M182 264Q191 258 197 265L208 265L198 269Z','#813635')+
 path('M158 211Q178 200 195 209L197 215L178 210Z',hair)+
 path('M168 222L190 219L192 228L180 227Z','#ffc983')+oval(187,224,4.5,5,hair)+oval(189,223,1.1,1.2,'#fff0b9')+
 stroke('M167 218Q178 217 191 221L197 220','#291726',3.6)+
 stroke(passenger?'M173 282Q183 289 194 285':'M173 290Q184 294 197 292','#722437',3)+
 stroke(passenger?'M196 163L199 213L194 225L213 258L211 263L200 266M196 274L197 280M186 301L182 320':'M198 172L202 213L197 227L220 264L202 271M200 282L201 288M197 304L190 311','#ffdb83',3.5)+
 path('M-190 334V140L171 139L181 165Q169 208 137 215Q141 250 129 272L114 271L107 284L62 352Z',locks)+
 path('M116 200Q148 234 126 283Q153 253 145 211L170 189Z','#572432')+
 path('M117 221C86 199 89 257 119 264Q133 258 125 241Z',face)+stroke('M102 231Q109 218 117 236L112 243','#703337',5)+
 stroke('M100 221Q106 212 118 224','#e17c47',2)
 if(passenger){
  p+=oval(118,264,6.7,7.6,brass)+oval(121,262,2.9,3.2,'#ffe392')+
   path('M-253 462L-44 222Q15 251 66 303Q98 327 160 316L174 332Q192 344 171 373L187 403L127 440L119 488Z',camel)+
   path('M-39 285Q79 370 169 336Q150 373 96 370L166 374Q111 409 9 360L77 409L-67 362Z','#81302b')+
   path('M77 320Q112 337 163 316L178 342L162 332Q110 345 77 320M126 394L178 366L187 403L171 425L149 434L165 405Z','#ffbf4b')+
   stroke('M102 324Q136 328 159 316L173 331M174 375L185 401L170 419','#fff19c',4)+
   path('M-110 100C-45 -32 121 24 151 58Q195 86 201 164Q42 157 -103 273Z',wool)+
   path('M-164 251Q38 147 203 144L212 199Q95 189 -134 316Z',wool)+
   many(37,i=>{const x=197-i*8,y=146+(197-x)**2*.00108;return stroke('M'+pt(x,y)+'l11 48','#260f2a',4,.38)+line('M'+pt(x+3,y)+'l11 45','#ebce67',1.5,.48)})+
   many(16,i=>stroke('M'+pt(93-6*i,48+i*.24)+'Q'+pt(179-16*i,70)+' '+pt(189-17*i,142+i*3),'#39102b',3,.24))+
   stroke('M-9 22Q92 20 159 67Q193 94 199 144L204 145L212 199L181 198','#ffb458',4)+
   stroke('M30 177Q148 141 204 145L212 196','#ffd079',3)+
   path('M-86 236Q99 173 112 206C84 215 103 301 73 328Q37 378 -29 370Q31 351 28 308Q6 342 -72 345Z',locks)+
   stroke('M84 232Q98 306 57 335M71 315Q82 307 85 289','#ad4932',2)
 }else{
  p+=path('M127 256L143 274L144 291L164 305L186 303L199 300L191 331L181 348L145 342L115 327Z',locks)+
    path('M139 298L167 321L190 319L182 333L175 325L158 328Z','#613132')+
    path('M-143 181L-100 75Q3 -2 133 67Q168 81 195 153L195 176L-53 199Z',wool)+
    path('M72 58C137 90 120 148 141 160L180 155Q161 74 72 58Z','#31636b')+
    path('M-96 151Q73 156 186 148L283 183Q295 194 268 197L190 181L-106 189Z','#142134')+
    path('M145 155L188 147L286 184L265 184L211 172Z','#4a7977')+
    path('M-27 175Q133 169 192 161L276 195L186 180L-22 191Z','#0e1528')+
    stroke('M4 39Q129 38 166 101L192 147L283 183Q296 194 269 196','#ffd580',4)+
    stroke('M40 54Q120 84 116 149M13 164L195 156','#57827b',2)+
    path('M-120 883L-120 283L36 250L108 299L142 344L165 416L41 393L-106 403Z',ink)+
    path('M-48 244L36 250L96 297L144 365L102 339L54 287Z','#514048')+
    path('M-171 871L68 328L137 371L174 463L140 526Z',camel)+
    path('M86 334L140 366L171 457L142 414L128 412Z','#ffdb71')+
    path('M-52 333L39 345L84 603L12 657Z',ink)
 }
 p+=path('M-267 1070V365Q-101 301 68 391Q117 421 147 529L173 566L227 1080Z',jacket)+
   path('M32 388Q111 418 127 528L96 504L113 548L-11 461L63 481Z',passenger?'#337376':'#c26c37',.64)+
   stroke('M37 376Q101 398 128 468L148 529','#ffc86d',3.4,.7)
 if(!passenger)p+=path('M-38 359L5 368L189 908H111Z','#ebbc73',.83)+path('M-29 361L-4 366L178 908H121Z','#ffeac2',.61)
 return p
}


function inHand(phone,pointing=false){
 // Hand and sleeve are drawn in local coordinates at the near edge of each device.
 const coat=phone?teal:camel
 const hand=phone?skin:grad('suede',[[0,'#241d30'],[.52,'#673336'],[.9,'#b55a32'],[1,'#ffbe62']],horizontal)
 const cuff=path('M-167 377L-87 115L-76 77L8 95L9 140L-17 229L-7 317L-40 530H-198Z',coat)+
 path('M-90 122L-80 75L13 89L2 144L-26 187L-17 143Z',coat)+path('M-84 78L-72 57L16 87L11 111Z',ink)+
 line('M-84 89L5 117M-85 98L4 126','#ffd177',2,.47)
 const palm=path('M-66 59L-54 29L-47 -4L-8 -50L54 -48L87 69L46 91L6 97Z',hand)+cuff
 const reach=path('M-66 59L-58 12Q-55 -8 -29 -22L20 -50Q35 -64 45 -52Q55 -40 40 -30L5 -5L0 18Q5 49 -1 87L-29 79Z',hand)+
  stroke('M-58 10Q-51 -9 -28 -21L21 -50Q35 -64 45 -52','#ffe192',3)+
  path('M-45 5L-27 -17L15 -40L-20 -7L-38 21Z','#f59e56')+
  (phone?path('M24 -47Q44 -60 44 -46L36 -38L22 -38Z','#ffd9ac'):stroke('M9 -42L21 -28M-39 25L-8 45','#ec9d4b',3))
 const thumb=path('M-66 59Q-61 27 -51 4L-35 -13L-19 -44Q-9 -74 3 -67Q13 -59 3 -35L-5 -7L3 25L-7 22Q5 49 -1 87L-29 79Z',hand)+
  path('M-54 11L-36 -9L-17 -42L-6 -49L-22 -6L-47 33Z',phone?'#e89155':'#d17a42')+
  stroke('M-51 5L-36 -14L-22 -42Q-11 -72 1 -67L6 -60','#ffdc8a',2.8)+
  (phone?path('M-12 -57Q1 -76 4 -58L-1 -46L-14 -51Z','#ffcc98'):stroke('M-8 -24L-20 1L-12 25M-42 39L-4 60','#d88a50',2))
 const fingers=many(phone?3:4,i=>place(
   path('M-15 -8L4 -10Q20 -8 16 7Q12 16 -15 13L-23 9Q-28 -4 -15 -8Z',hand)+
   stroke('M-23 1Q-21 -7 -9 -7L2 -8','#ffbd70',2.3,.93),0,22*i,1,-9))
 function grip(p){return '<g transform="'+(phone?'translate(-78 55)':'translate(154 44) scale(-1 1)')+'">'+p+'</g>'}
 const support=phone?'':path('M-138 52Q-195 68 -167 135L-134 183L-94 165L-68 61Z',hand)+path('M-166 151L-91 126L-8 330L-94 380Z',coat)+path('M-164 150L-98 125L-90 145L-151 169Z',ink)
 return support+grip(palm)+device(phone)+grip(pointing?reach:thumb)+place(fingers,phone?83:-151,62,phone?.97:1.02)
}
const tiles=[],plan={}
function tile(key,body,x,y,w,h,k=1.5){tiles.push({key,body,x,y,w,h,k})}
tile('customer',profile(true),-144,-16,392,1100,1.24)
tile('technician',profile(false),-144,-16,444,1100,1.24)
tile('mobile',inHand(true),-291,-170,419,765,2)
tile('slate',inHand(false),-191,-149,557,754,1.8)
tile('monitor',device(false),-170,-144,340,294)
tile('jets',rig(),-99,-89,198,141,2.75)
tile('tub',inside(false)+hull('detail',false),-108,712,216,128,2.75)
tile('cord',mooring(),-118,-37,236,76,2.5)
const hand=path('M-235 180L-107 37L-81 -14Q-76 -24 -47 -20L-9 -14Q9 -9 -1 2L-58 1L-40 26L-37 53L-93 91L-119 186Z',skin)+
 path('M-219 157L-108 33L-54 90L-455 599L-585 552Z',teal)+
 line('M-107 37L-83 -15Q-75 -23 -50 -19L-8 -14','#ffda8a',3)+
 path('M-4 -11L-19 -12L-18 -4L-3 -4Z','#ffe2b1')+
 many(3,i=>stroke('M'+pt(-61+i*3,2+12*i)+'l22 9l-1 10','#6f3230',3))
// A hand seen inside the family's video inset, reaching up from its
// bottom edge. The height marks and snapshot belong to this screen alone.
const snapshot=rect(-115,-90,230,174,ink,1,6)+rect(-110,-85,220,164,'#64859c')+
 oval(57,-43,26,26,'#ffe8a5')+path('M-110 29L-42 -20L23 11L65 -18L109 26V78H-110Z','#cda88d')+
 path('M-110 30L-51 17L8 42L63 6L109 34V78H-110Z','#214458')+
 line('M-93 -65V47M-103 -54L-93 -67L-83 -54','#fffde3',6)+
 many(4,i=>line('M-92 '+(-28+20*i)+'h15','#ffe5a9',4))
tile('snapshot',snapshot,-120,-96,242,190,2)
tile('tap',g('touch',hand,'rotate(-48)'),-44,-23,95,165,2)
tile('askingPhone',inHand(true,true),-291,-170,419,765,1.55)
tile('askingSlate',inHand(false,true),-191,-149,557,754,1.45)
// Parent and child sharing a screen in a lit window.
const spectator=(x,y,k,coat)=>place(
 path('M-81 143L-68 55Q-61 26 0 28Q67 32 72 79L80 144Z',coat)+
 oval(0,-6,52,66,hair)+oval(0,0,43,54,skin)+
 path('M-46 -5Q-52 -64 0 -66Q54 -66 45 -9L22 -35Q8 -11 -46 -5Z',hair)+
 oval(-16,5,5,7,ink)+oval(19,5,5,7,ink)+stroke('M-13 26Q2 39 16 25',hair,4),x,y,k)
const frame=rect(-228,-310,456,462,pole)+rect(-207,-293,414,432,ink)+rect(-193,-281,386,393,'#e6995a')+
 oval(-90,-169,136,140,lamp)+rect(-192,-258,384,7,'#ffce78')+
 many(2,i=>g('curtain',path('M-51 -3H50Q25 114 -18 148L29 320H-53Z',teal),'translate('+(i?143:-143)+' -280) scale('+(i?-1:1)+' 1)'))+
 spectator(-66,-203,1,teal)+spectator(64,-171,.67,camel)+device(false)+
 rect(-255,119,510,43,pole)+rect(-254,119,509,9,'#ffd989')+rect(-243,159,486,13,ink)
tile('familyWindow',frame,-260,-318,520,496,1.38)
tile('pilotHead',path('M-20 18L-11 8H7L21 18Z',teal)+
 path('M-12 -9L-7 -17H10L14 -4L17 1H13L9 9H-5Z',skin)+
 path('M-18 -1Q-20 -23 -2 -23Q9 -24 14 -12L24 -8L11 -7H-4L-5 9Z',ink)+
 line('M-10 -10H9L21 -7','#e5913d',3),-25,-26,51,49,2)
await pack(tiles,plan,'screens',89)
writeFileSync(new URL('../plates/screens.json',import.meta.url),JSON.stringify(plan)+'\n')
