import { g,rect,path,line,oval,grad,clip,reseed,rand,range,pick,many,rad,wash,pt,horizontal,lamp } from './brush.js'
const {sin,cos,PI,pow,abs}=Math
const sunlight=rad('sunlight',[.04,.46,.74],[[0,'#fff6a5',.83],[.24,'#ffb452',.42],[.62,'#ff4852',.08],[1,'#521443',0]])
const volume=grad('volume',[[0,'#ffec97',.9],[.035,'#ffbd55',.45],[.17,'#fa8259',.04],[.31,'#f53454',0],[.48,'#620f49',.05],[.678,'#150c39',.42],[.871,'#12122f',.63],[.98,'#1d2241',.51],[1,'#4a528b',.38]],horizontal)
const silk=grad('silk',[[0,'#852149'],[.16,'#c61c44'],[.51,'#ea1a3d'],[.73,'#b40f39'],[.98,'#501336']])
const cream=grad('cream',[[0,'#fffdeb'],[1,'#ffdfae']])
// Radius and altitude of one latitude of the envelope. The visible meridians
// meet a little above the crown, then gather into a narrow throat.
function ring(t){
 if(t<.5)return [250*sin(t*PI),246*(1-cos(t*PI))]
 const a=2*t-1,b=1-a
 return [250*b*b*b+750*b*b*a+267*b*a*a+52*a*a*a,246*b*b*b+1212*b*b*a+1566*b*a*a+602*a*a*a]
}
import { drape } from './drape.js'
let pose
function point(u,t){
 const {cx,cy,x,y,width,r,depth,slack,drop}=pose
 const theta=(u-6)*PI/12, [radius,altitude]=ring(t)
 const z=cos(theta),edge=cos(2*PI*u)
 const v=altitude/602, bulge=sin(PI*v)
 const span=radius*width+(r-width*52)*v**5
 const folds=slack*bulge
 const wrinkle=sin(31*t+u*.71)+.54*sin(53*t-u*1.36)+.23*cos(79*t+u*2.4)
 const X=cx+(x-cx)*v+(span+folds*7*wrinkle)*sin(theta)*(1-.005*edge)
 const Y=cy+(y-cy)*v+bulge*drop*(.65-.65*sin(theta))
  -z*(radius*.195*(1-slack)+v**5*(depth-10.14*(1-slack)))
  -(1-edge)*1.9*cos(PI*t)*radius/250+folds*(4*wrinkle+5*sin(7*u+4*t))
 // The underside settles into the dew long before it leaves the ground.
 const rest=Math.max(0,Math.min(1,(slack-.4)*2))
 const sag=rest*(1-z*z)*bulge
 return pt(X,Y+sag*Math.max(0,812-Y)*.72)
}
function curve(fn,n=30,a=0,b=1){
 let d=''
 for(let j=0;j<=n;j++)d+=(j?'L':'M')+fn(a+(b-a)*j/n)
 return d
}
const join=(a,b)=>a+'L'+b.slice(1)+'Z'
const meridian=(u,a=0,b=1)=>curve(t=>point(u,t),44,a,b)
const belt=(t,q=0,r=12,n=72)=>curve(u=>point(u,typeof t==='function'?t(u):t),n,q,r)
const band=(a,b,c,i=0,j=12,o=1)=>path(belt(a,i,j)+'L'+meridian(j,typeof a==='function'?a(j):a,typeof b==='function'?b(j):b).slice(1)+'L'+belt(b,j,i).slice(1)+'L'+meridian(i,typeof b==='function'?b(i):b,typeof a==='function'?a(i):a).slice(1)+'Z',c,o)
function chevrons(){
 const wave=u=>abs(((u+.166667+3)%6)-3)/3
 const edge=t=>u=>t-.186*wave(u)
 return band(edge(.554),edge(.682),cream)+band(edge(.494),edge(.512),'#ffcb55')+
 band(edge(.714),edge(.738),'#ffefcf')+band(.87,.883,'#ffbd42')+band(.899,.931,'#fff3c2')
}
// These patterns follow the same latitude lines as the cut of the cloth.
const fabrics={
 heron:['#815783',()=>oval(0,206,119,121,'#ffe3af')],
 wren:['#ce773a',()=>many(4,j=>many(4,i=>(j+i)%2?'':band(.19+j*.18,.37+j*.18,'#fff2bc',i*3,i*3+3)))],
 finch:['#306e72',()=>band(0,1,'#ffe8af',0,6)],
 jay:['#507994',()=>many(3,i=>path('M-270 '+(284+i*175)+'l540 -421v83l-540 421Z','#ffedac'))],
 tern:['#6f5685',()=>path('M0 10L44 142H191L74 231L112 377L0 291L-117 377L-74 231L-195 142H-47Z','#ffecb1')],
 lark:['#9e6047',()=>many(2,i=>band(u=>.36+.24*i+.058*sin(1.52*u),u=>.46+.24*i+.058*sin(1.52*u),'#fff4cf'))],
 kite:['#476d84',()=>many(3,i=>path('M'+pt(-155+i*155,80)+'l77 137 -77 137 -77 -137Z','#f9d083'))],
 swift:['#43757a',()=>line('M-239 303C-206 70 134 39 132 195S-80 341 -77 226Q-75 155 3 194M227 221Q212 459 -113 449','#ffedcd',60)],
 linnet:['#865445',()=>band(0,.31,'#ffbe6e')+band(.44,.64,'#fff2c7')+band(.76,1,'#ee995a')],
 dove:['#525477',()=>path('M-250 131H-62V0H62V131H250V254H62V602H-62V254H-250Z','#e9cea3')],
 martin:['#1b6f79',()=>{
  let pattern=band(.24,.29,'#e9c979')+band(.76,.8,'#edbb6f')
  for(let i=0;i<12;i++){
   pattern+=band(.29,.76,i%2?'#fff0ba':'#16657b',i,i+1)

  }
  return pattern
 }]
}
const farSide=grad('far-side',[[0,'#fff4b6',.8],[.18,'#ffb667',.24],[.39,'#f78155',0],[.83,'#282153',.52],[1,'#2b1c54',.31]],horizontal)
// Stitches, panel changes and small creases where each load tape takes tension.
function stitching(){
 reseed(387)
 let p=''
 for(const t of [.14,.221,.296,.371,.443,.51,.576,.65,.72,.795,.854,.917,.96]){
  const seam=u=>t-.0024*sin(PI*u)**2*cos(t*PI*1.67)
  p+=line(belt(seam),'#3b1235',.95,.18)+line(belt(u=>seam(u)+.0017),'#fff4ca',.8,.27)
  for(let k=0;k<12;k++){
   const x=rand()
   if(x<.39)p+=band(t-.064,t,x<.17?'#ffd484':'#150b33',k,k+1,range(.012,.067))
   if(k===0||k===11||t<.22)continue
   for(const dir of [-1,1]){
    const u=k+(dir<0?.995:.005)
    const len=range(.05,.31),lift=range(-.01,.01)
    const crease='M'+point(u,t)+'Q'+point(u+len*.16*dir,t+lift*.75)+' '+point(u+len*dir,t+lift)+'L'+point(u,t+.002)+'Z'
    p+=path(crease,'#490c32',.17)+path(crease,'#ffecb4',.15,'transform="translate(0 -1)"')
   }
  }
 }
 for(let i=0;i<12;i++)for(let k=0;k<9;k++){
  const u=i+rand(),v=u+range(-.24,.24),a=range(.81,.99),b=a+range(.012,.074)
  p+=path('M'+point(u,a)+'Q'+point(u,a+.011)+' '+point(v,b)+'L'+point(u+.09,a+.02)+'Z',pick(['#350e2a','#ffb759']),range(.06,.35))
 }
 return p
}
const roseLight=wash('rose-light',[[0,'#ffef7a',.9],[.37,'#ff7c26',.65],[.82,'#f62617',.17],[1,'#fb1f29',0]])
const iceLight=rad('cool-light',[.84,-.11,.6],[[0,'#7389c1',.45],[.68,'#574770',.1],[1,'#1a1c42',0]])
const bounce=rad('bounce',[.12,.8,.4],[[0,'#ffc887',.43],[.47,'#fa6442',.37],[1,'#ea1834',0]])
function topLight(){
 return oval(-20,626,165,212,roseLight,.54*(1-pose.slack))+
 line(meridian(0,.145,.73),'#ffe492',5,.65,'stroke-linecap="round"')+line(meridian(0,.208,.636),'#fffed3',2.75,.94)
}
export function envelope(id,time=1){
 pose=drape(time)
 const hero=id.startsWith('silk')
 const {x,y,r,depth,slack}=pose
 const outline=meridian(0)+belt(1).replace('M','L')+meridian(12,1,0).replace('M','L')+'Z'
 const cut=clip(id+'-cut',outline)
 let p=hero?chevrons():fabrics[id][1]()
 if(hero){
   const patch=band(.65,.706,'#852349',4.25,4.82,.56)
   p+=patch+line(belt(.654,4.26,4.81),'#ffba74',1,.62,'stroke-dasharray="2 2"')
   // Crease shadows open out and disappear under tension.
   reseed(48)
   for(let i=0;i<140;i++){
     const u=range(.25,11.7), t=range(.17,.89), v=u+range(-.22,.22), end=t+range(.04,.19)
     const fold='M'+point(u,t)+'Q'+point(v-.19,t+.05)+' '+point(v,end)+'L'+point(u+.09,t+.02)+'Z'
     p+=path(fold,'#260e2c',.5*slack)+path(fold,'#fff8dc',.55*slack,'transform="translate(1 -2)"')
   }
 }
 let seams=''
 for(let i=0;i<12;i++){

   // A light overlay follows the narrowing width of each fabric panel.
   const fade=curve(t=>point(i,t),42)
   for(let j=0;j<(hero?26:6);j++){
    const n=hero?26:6, u=j/n
    const alpha=.29*pow(2*u-1,6)+.14*sin(2*PI*(u-.49))+.056*(2*u-1)
    seams+=path(join(meridian(i+u),meridian(i+u+1/n+.002,1,0)),alpha>0?'#1b0a2c':'#fff5cc',abs(alpha))
   }
   seams+=line(fade,'#330e36',hero?1.3:1.7,.43)+line(meridian(i+.026),'#fff8c9',hero?1:1.5,.43)
 }
 const wrap=Math.max(0,1-time/.18)
 const skin=g('cloth',path(outline,hero?silk:fabrics[id][0])+g(id+'-panels',p+seams+(hero?stitching():'')+
 path(outline,hero?volume:farSide)+(hero?path(outline,sunlight)+path(outline,iceLight)+path(outline,bounce)+topLight():'')+oval(x-12,y,122,126,lamp,.92*(1-slack)**3)+
 band(.956,1,'#25132b',0,12,.73)+(hero?many(11,k=>line(meridian(k+1,.952,1),'#0d1426',2,.38)):''),'',cut)+oval(x,y,r,depth,'#38172d')+
 oval(x+1,y+depth*.18,r*.92,depth*.78,'#140e23',slack)+
 line('M'+pt(x-r,y)+'a'+pt(r,depth)+' 0 0 0 '+pt(2*r,0),'#ffb34c',3,.86*slack), '', wrap?clip('spill'+id,'M-300 '+(822-188*(1-wrap))+'h600v250h-600Z'):'')+
  (wrap?g('bundle',roll(Math.min(1,wrap*3)),'translate('+(wrap-1)*110+' '+(wrap-1)*114+') translate(92 775) scale(1 '+(.48+.52*wrap)+') translate(-92 -775)'):'')
 return skin
}
const pack=grad('pack',[[0,'#741330'],[.16,'#ed3845'],[.58,'#ad1134'],[.87,'#501634'],[1,'#27192a']])
function roll(opacity){
 const d='M18 738 Q40 732 55 736L87 732L143 736 Q183 731 190 769Q204 810 170 822L55 822L16 817Q-8 793 2 760Z'
 let body=path(d,pack)
 for(const x of [34,111]){
   body+=path('M'+pt(x,736)+'q-19 18 0 54l17 -14 22 17q-16 -38 1 -59l-22 16Z','#ffe2ac')+
   line('M'+pt(x,790)+'l17 -14 22 17','#ffc061',3)
 }
 body+=many(6,i=>line('M18 '+(744+i*13)+'q52 6 106 -1t39 2','#31122f',2,.34))
 for(const x of [25,104]){
   const strap='M'+pt(x,735)+'q-20 32 2 83'
   body+=line(strap,'#241a2c',11)+line(strap,'#ffbe73',1.2)+rect(x-13,776,14,13,'#ffb453',1,2)+rect(x-11,778,10,9,'#362535')
 }
 body+=oval(170,779,28,43,'#5c1833')+many(5,i=>line('M'+pt(168,740+i*8)+'a'+pt(25-i*5,39-i*8)+' 0 1 1 -3 1',i%2?'#e34441':'#f29865',4,.73))
 return g('roll',body,'','opacity="'+opacity+'"')
}

export function fan(){
 let blades=''
 for(let i=0;i<7;i++){
  blades+=path('M-6 0L-12 -27Q0 -35 11 -27L5 -4Z','#cc792b',1,'transform="rotate('+i*360/7+')"')
 }
 return line('M-35 1L-42 37H41L33 4','#161c31',5)+
   rect(-47,35,15,9,'#18162a',1,4)+rect(31,34,15,10,'#18162a',1,4)+
   oval(0,0,38,38,'#182035')+oval(0,0,35,35,'#ebac58')+oval(0,0,32,32,'#232035')+
   blades+many(5,i=>'<circle r="'+(8+i*6)+'" fill="none" stroke="#20182e" stroke-width="1.8"/>')+
   line('M-34 0H34M0 -34V34M-23 23L23 -23M-23 -23L23 23','#26172b',2)+
   oval(0,0,9,9,'#e8a042')+oval(1,2,5,5,'#462336')+
   line('M-37 2A37 37 0 0 1 -1 -37','#fff6b1',2)
}

export const patterns=Object.keys(fabrics)
