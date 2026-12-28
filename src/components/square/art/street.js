import {rng,group,path,line,oval} from './brush.js'
import {ink,frost,rect,shift,blur,linear,light,shade,text,ripples,opacity,shine,sky} from './daylight.js'
import {street,dimensions} from '../trace.ts'
import {rack,folded} from './square.js'
function stone(w,h,s,wall) {
 const r=rng(424)
 let d='<defs>'+linear('road',[['#455d71',0],['#7c95a2',.32],['#4f7186',.58],['#1d344a',1]],.18,1)+'</defs>'+rect(-500,0,w+1000,h+120,'url(#road)')
 const p=(i,j)=>[s+(i-.41)*w*.088*(1+j*.38),wall+j*(12+4*j)]
 for(let j=0;j<13;j++)for(let i=-9;i<10;i++){
   const u=i+(j%2)*.5
   const q='M'+[p(u,j),p(u+1,j),p(u+1,j+1),p(u,j+1)].join('L')+'Z'
   d+=path(q,r()>.45?'#e4f6fb':ink,r(.01,.14))+line(q,'#1a3249',1+j*.16,.58)
   d+=line('M'+p(u,j+.03)+'L'+p(u+1,j+.03),'#d4e8ef',1.6,.42)
 }
 d+=light(s,wall+35,w*.51,h*.57,.5)+shade(0,h*.86,w*.62,h,.86)+shade(w,h*.85,w*.5,h,.98)
 for(let j=0;j<950;j++){
   const x=r(-w*.3,w*1.3),y=r(wall,h+100), ww=r(.6,w*.09)
   d+=path('M'+x+' '+y+'l'+ww+' '+r(-2,1)+'l'+(-ww*.84)+' '+r(.1,3)+'Z',r()>.23?'#d6e7f6':ink,r(.028,.29))
 }
 return d+shift(opacity(ripples(w*1.6,h+100-wall,w<500?.88:1.76),.62),-w*.3,wall)
}
function building(lit) {
 const r=rng(576)
 let d='<defs>'+linear('wall',[['#102338',0],['#466078',1]])+linear('pane',[['#7996a6',0],['#1a354e',.45],['#152f42',1]])+'</defs>'
 d+=rect(-1050,-220,2100,322,'url(#wall)')
 for(let j=0;j<9;j++)for(let i=-24;i<24;i++){
   let x=i*66+(j%2)*33,y=-172+j*31
   d+=rect(x,y,65,30,r()>.43?'#cfdfdf':ink,r(.025,.14))
 }
 for(let j=-6;j<=6;j++){
   let panel=rect(-113,-185,26,276,'#132b41')+rect(-111,-185,14,276,'#385268')+
     rect(-111,-185,2,276,'#738f98')+rect(-116,64,24,28,'#2d4254')+line('M-116 64h25','#627f90',3)
   const active=!j&&lit,window=active?'#e4faf4':'url(#pane)'
   panel+=rect(-83,-91,166,149,ink)+rect(-79,-87,158,137,window)+rect(-77,-84,151,16,ink,.21)+
     path('M-77 -82H27L-64 48H-77ZM47 -82H68L-29 48H-49Z','#b2d4dc',.11)
   for(let y of [-71,-52,38])panel+=rect(-79,y,158,4,'#132638')
   for(let x of [-54,50])panel+=rect(x,-87,4,138,ink)
   if(j===0){
     if(lit)panel+=light(0,-5,143,122,.97)
     let server=rect(-37,-44,74,88,'#07192b',1,3)+rect(-34,-42,68,82,'#526879',1,2)
     for(let i=0;i<4;i++){
       let u=-39+19*i
       server+=rect(-32,u,64,17,'#152a40')+line('M-29 '+(u+2)+'h53','#829fab',1)
       for(let t=0;t<8;t++)server+=rect(-27+t*4,u+5,2,8,'#070f20')
       server+=rect(13,u+6,6,4,active?frost:'#2c4155')+oval(25,u+8,2.5,2.5,active?'#b7fff4':'#0b1f31')
     }
     panel+=server+line('M-36 -42H36V40',lit?'white':'#42556b',2.5)
   }else panel+=rect(-80,-87,160,138,'#071626',.42)
   panel+=rect(-86,48,172,12,'#162e40')+rect(-86,47,172,4,active?frost:'#9ab2be')+rect(-98,61,191,9,'#193347',.62)
   d+=shift(panel,j*200,0)
 }
 for(let i=0;i<4;i++)d+=rect(-1050,90+i*8,2100,8,'#122a3c')+rect(-1050,90+i*8,2100,2,'#8ba5b5',.72)
 d+=rect(-1050,120,2100,3,ink,.53)
 for(let j=-6;j<=6;j++)d+=rect(200*j-72,125,144,37,'#152940',.19)
 return d
}
function hand(add){
 const skin='#ad8276', edge='#724f50', tint='#dbafa0'
 let d='<defs>'+linear('knit',[['#435567',0],['#203349',.42],['#09182b',1]],.7,.35)+linear('skin',[['#ebc5ad',0],['#b18479',.46],['#6e4549',1]],.67,.59)+linear('app',[['#ffffff',0],['#d7e4e6',1]])+'</defs>'
 // Sleeve and the palm behind the phone.
 const defs=d
 const palm=(wrist)=>defs+path('M-184 234Q-199 150 -156 103L-144 -46Q-146 -93 -119 -99Q-109 -97 -81 -72L79 -112Q130 -122 129 -102L93 133Q93 196 '+wrist+'Z','url(#skin)')
 d=path('M-157 161Q-61 183 34 246L-38 528H-446Z','url(#knit)')+
  path('M-192 160Q-167 143 -115 160L38 233Q48 242 15 308L-236 231Z','#253c51')+
  line('M-192 163Q-167 146 -115 163L38 236','#7995a5',4)
 for(let i=0;i<39;i++)d+=line('M'+(-180+i*5.6)+' '+(160+i*1.96)+'l-27 61','#0d243c',2,.56)
 add('sleeve',palm('10 253')+d,-400,-130,540,650,1.5)
 // The staff cuff ends at the left edge of the phone.
 add('uniform',palm('-114 222')+
   path('M-192 160Q-167 143 -115 160L-134 420H-367Z','#195368'),-372,-130,510,558,1.5)
 d=defs
 // Bevels, speaker, glass, folded umbrellas drawn on the actual page.
 d+=rect(-125,-232,251,468,'#111e2d',1,38)+rect(-123,-237,249,468,'#8fa8af',1,38)+rect(-120,-236,243,465,'#091727',1,36)+
   rect(-110,-224,222,441,'url(#app)',1,27)+rect(-36,-215,74,14,ink,1,9)+oval(28,-208,4,4,'#395368')+
   line('M-125 -134v47M-125 -73v32M126 -115v91','#bdcdd1',4)+line('M-37 204H37',ink,5)
 d+=path('M120 -76Q132 -88 138 -77Q155 -38 153 19L135 59L121 61Z','#744e4e')
 for(let i=0;i<3;i++){
   const y=-73+55*i
   const finger='M129 '+(y-21)+'q15 -4 24 15q6 26 -11 40l-17 4q-17 0 -18 -16q-3 -14 15 -24Z'
   d+=path(finger,'url(#skin)')+line('M113 '+(y+15)+'q4 -9 13 -11',tint,3)+line('M137 '+(y+17)+'l6 -4',edge,1.6)
 }
 add('hand',d,-133,-241,296,482,2)
 d=defs
 // Left thumb comes up over the lower corner of the screen.
 const thumb='M-182 188Q-185 141 -170 94Q-164 45 -144 33Q-131 23 -119 35L-82 64Q-45 87 -53 105Q-62 128 -91 111L-114 99Q-112 146 -135 199Z'
 d+=blur(shift(path(thumb,ink,.53),8,7))+path(thumb,'url(#skin)')+
   path('M-82 75Q-72 72 -59 87Q-51 95 -60 104Q-65 109 -77 101L-90 90Z','#efc6b7')+line('M-89 89Q-84 77 -79 76',tint,3)+
   line('M-141 33Q-129 25 -119 35L-84 64','#f2cec1',3)+line('M-111 77L-104 68M-108 80L-99 70M-146 121L-127 105',edge,2,.49)
 add('bareThumb',d,-214,10,188,208,2)
 d+=path('M-251 222L-212 154Q-176 163 -113 186L-127 314L-227 395Z','url(#knit)')+line('M-212 155Q-165 167 -114 188','#8298a6',5)
 for(let j=0;j<16;j++)d+=line('M'+(-207+6*j)+' '+(161+2*j)+'l-14 41',ink,2.6,.6)
 add('thumb',d,-256,10,224,398,2)
 for(const stop of [false,true]){
  let d=light(-49,106,stop?44:24,stop?47:25,1)+oval(-49,106,6,6,'#fff')
 for(let i=0;i<(stop?9:0);i++){
  let a=1.32+i*.49
  d+=line('M'+(-49+Math.sin(a)*23)+' '+(106-Math.cos(a)*23)+'l'+(Math.sin(a)*12)+' '+(-Math.cos(a)*12),frost,2.5,.96)
 }
  add(stop?'stopped':'touch',d,-100,54,104,106,2)
 }
}

function screen(add){
 add('onCall',rect(-109,-194,220,42,'#154e5d')+text(0,-165,'Error report',26,'white',700),-111,-196,224,46,2)
 const cuff=path('M-252 290L-212 210Q-157 218 -115 245L-125 428H-337Z','#195368')+
   path('M-214 208L-163 213L-128 315L-267 346Z','#347889')+
   path('M-229 231L-153 254L-150 271L-238 248Z','#d9efd8')+
   line('M-212 210Q-193 208 -163 214','#d2e9ec',3)
 add('cuff',cuff,-340,202,236,240,2)
 const chat=rect(-109,-194,220,42,'#124456')+line('M-88 -184l-11 11 11 11M-99 -173h24',frost,3)+
   text(11,-165,'Walking tour',24,'white',700)
 const bar=rect(-99,-188,198,27,'#d6e4e7',1,13)+text(0,-168,'square.example',17,ink,500)
 let small=rack(6)
 for(const i of [0,1,3,4,5])small+=shift(folded(),14+i*27,-4-i*7.56)
 const page=rect(-103,-151,208,338,'#f6fbfc')+text(0,-111,'Near rack',30,ink,700)+
   shift(small,-66,29,.81)+rect(-91,52,182,75,'#124456',1,21)+text(17,97,'Unlock',28,'white',700)
 for(const [name,top] of [['plain',bar],['chat',chat]])add(name,top,-111,-196,224,46,2)
 add('page',page,-104,-151,210,342,2)
 add('report',rect(-105,-151,211,348,'#f6fbfc'),-106,-151,212,348)
 for(const [name,release] of [['morning','This morning'],['yesterday','Yesterday']]){
   add(name,text(0,164,release,22,ink,700),-100,132,200,52,2)
 }
}

function lock(open){
 const d=path('M-12 -65L10 -71V-54L-12 -48Z','#182c3b')+line('M-11 -64L9 -69','#aec4ce',1)+line('M-9 -60L7 -64',open?'#fff':'#060f1a',4)
 if(!open)return d+line('M-6 -63v-6q6 -11 11 -3v6','#92a7ab',2)+oval(0,-57,1.5,1.4,'#0b151f')
 return d+line('M-9 -61v-18q8 -14 15 -4v4','#142b41',5)+line('M-9 -61v-18q8 -14 15 -4v4',frost,2.9)+light(-2,-62,24,24,.88)+line('M-8 -58L6 -62','#fff',2.8)
}

export function devices(add){
 hand(add)
 screen(add)
 add('litWindow',building(true),-80,-86,160,138,2)
 add('borrow',folded(),-15,-96,34,104,4)
 add('fastened',lock(false),-16,-92,33,96,4)
 add('unlocked',lock(true),-28,-92,58,96,4)
 add('beam',light(0,0,28,30),-29,-32,58,64,2)
 add('spark',light(0,0,74,63)+light(0,0,43,38)+oval(0,0,11,9,frost)+shine(0,0,29,17,983,35),-76,-64,152,128,1)
 add('glimmer',light(0,0,81,29,.235)+shine(0,0,54,18,48,28),-85,-32,170,64,1)
 add('night',rect(0,0,1600,900,'#071a30'),0,0,1600,900,.1)
 add('shade',shade(0,0,130,80),-130,-80,260,160)
}

export function background(m) {
 const {w,h}=dimensions(m)
 const {sx,sy,k,rx,ry,rk,slot}=street(m)
 const wall=sy+120*k
 let d=sky+stone(w,h,sx,wall)+shift(building(false),sx,sy,k)+shade(w*.5,wall+51,w*.88,140,.62)
 // The whole foreground falls into the building's shadow. This is
 // below the phone, reflected signal and hardware.
 d+='<defs>'+linear('overhang',[['#0c2538',0,0],['#0b263d',.34,.72],['#0c253d',1,.48]])+'</defs>'+
   rect(-500,m?189:280,w+1000,h-(m?189:280)+105,'url(#overhang)')
 let rail=rack(m?4:8)
 for(let i=0;i<(m?4:8);i++){
   const x=i*27+14
   if(x!==slot)rail+=shift(folded()+lock(false),x,-.28*x)
 }
 d+=shift(blur(group(rail,'skewY(-25) scale(1 -.64)'),'soft'),rx,ry,rk)+
    shade(rx+rk*80,ry+rk*20,rk*155,82,.88)+opacity(shine(rx+90,ry+40,145,100,271,126),m?.44:.77)+shift(rail,rx,ry,rk)
 return d
}
