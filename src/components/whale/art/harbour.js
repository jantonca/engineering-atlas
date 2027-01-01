import {p,l,e,r,many,rect,g,at,o,grad,rnd,ink,milk,navy,hair,leather,sun,gold,peach,skinLit,bronze,sienna,pants,faceRed} from './brush.js'
import {shoe,sweat} from './crew.js'
const round='stroke-linecap="round" stroke-linejoin="round"'
function arm(d,width=17,base=bronze,lit=peach){
 return l(d,base,width,round)+l(d,lit,width*.62,round+' transform="translate(-2 -2)"')
}
export const fold='<g id="fold">'+
 p('M-14 0L-5 -6L2 -5L7 -1L14 -6L12 0L14 6L6 2L-3 6Z','currentColor','stroke="#0e365c" stroke-width=".6"')+
 p('M-13 0L-5 -6L6 0L14 -6L12 0Z','#fff5be',o(.39))+
 p('M-12 1L1 1L-3 6Z',ink,o(.37))+p('M0 -2L5 6L-3 2Z','#cbeded',o(.55))+
 e(-7,-1,1.55,1.55,milk)+e(-7.5,-1,1,1,ink)+'</g>'
// Place the shoal in curved streams. Reserve a clear ring around its eye.
export function shoal(total=500){
 const bands=[],profile=x=>{
  let t=(x-67)/520
  let center=328-43*Math.sin(t*4.7)
  let breadth=149*Math.pow(Math.sin(Math.PI*t),.68)*(1.3-.89*t)+18*t
  return [center,breadth]
 }
 for(let row=-11;row<=11;row++){
  const v=row/11
  const stream=x=>{let [y,b]=profile(x);return y+v*b}
  let pts=[]
  for(let x=74;x<585;x+=2){
   let y=stream(x)
   const distance=Math.hypot(x-192,y-254)
   if(Math.abs(v)*12.2>profile(x)[1] || (distance>23 && distance<40))continue
   pts.push([x,y,Math.atan((stream(x+2)-stream(x-2))/4)*57.3,v,distance])
  }
  bands.push(pts)
 }
 for(let sign of [-1,1]){
  for(let j=0;j<6;j++){
   const pts=[]
   const bend=t=>367+sign*(13+(163-j*17)*t**1.45)-51*t
   for(let x=564+j*11;x<753-j*13;x+=2){
    const t=(x-564)/180
    pts.push([x,bend(t)-sign*j*5,Math.atan((bend(t+.01)-bend(t-.01))/3.6)*57.3,sign*(j/8),500])
   }
   bands.push(pts)
  }
 }
 const fish=[],sum=bands.reduce((a,b)=>a+b.length,0)
 let used=0
 for(const band of bands){
  used+=band.length
  const count=Math.round(total*used/sum)-fish.length
  for(let i=0;i<count;i++){
   const [x,y,a,v,d]=band[Math.floor((i+r(.32,.68))*band.length/count)]
   const palette=v<-.25?['#091e55','#0e326f','#152765']:v>.36?['#158b9b','#1365a1','#3994ae']:['#0b488d','#0c3378','#04689e']
   const color=d<=24?'#06102b':d<58||rnd()<.054?'#ffae23':palette[Math.floor(r(0,3))]
   fish.push({x,y:y+r(-1.6,1.6),a:a+r(-2,2),color,k:r(.83,1.04),id:fish.length})
  }
 }
 return fish.sort((a,b)=>a.x-b.x)
}
const sage=grad('sage','caddbc 80a593/.33 486e68/.7 2d4b50',.8,.6)
const straw=grad('straw','fff3ad fdce68 e8a746 925025',1,.5)
export function caller(done, parts = false){
 const hat=g(
 p('M-41 1L-34 -37Q-29 -48 -4 -45L21 -41Q31 -39 33 -30L41 1Z',straw)+
 many(9,j=>l('M-34 '+(-34+j*4)+'q26 -7 68 4','#9d5a27',.85,o(.62)))+
 p('M-38 -15Q-6 -22 38 -10L43 3H-42Z',navy)+l('M-40 -8Q-7 -16 37 -3','#528b84',3)+
 e(0,3,75,10,'#874b2d')+e(1,0,77,10,straw)+
 e(0,-.5,75,9,'none','stroke="#fff5b5" stroke-width="1.6"')+
 l('M-71 1Q9 -17 73 0M-64 3Q1 -10 67 2','#a56731',1,o(.6)),
 at(-4,-216,1,done?4:-14))
 const head=p('M-19 -212L23 -220L34 -194L44 -188L34 -184L32 -166Q25 -157 2 -159L-1 -143L-29 -152Z',done?peach:faceRed)+
 p('M12 -207L27 -209L32 -193L43 -188L30 -186Z',done?skinLit:'#ff9756')+
 p('M-31 -211Q-53 -195 -34 -182Q-36 -170 -19 -169L-13 -190L-2 -184L1 -201L24 -214Z',hair)+
 e(3,-190,1.2,1.2,leather)+e(7,-187,1,1,leather)+e(2,-184,1.3,1.3,leather)+e(-10,-184,7,9,done?peach:'#fb8447')+l('M-12 -182Q-12 -191 -7 -184',sienna,2)+
 p('M11 -194Q20 -206 28 -197L29 -192L16 -190Z',milk)+e(24,-196,3,4,ink)+
 l(done?'M11 -202Q19 -209 26 -205':'M11 -208L28 -202',hair,3,round)+
 (done?p('M9 -181Q17 -175 33 -182Q20 -163 9 -181',hair)+l('M15 -178L29 -179',milk,2):
 p('M4 -180Q23 -190 36 -182L36 -168Q17 -163 4 -180',hair)+p('M6 -180Q21 -186 36 -182L36 -179Z',milk)+p('M13 -174Q20 -177 30 -167Q21 -166 13 -174','#ff9756')+
 sweat(-44,-211,45)+sweat(-48,-188,72)+sweat(-27,-187,21))+hat
 const coat=p('M-20 -165L10 -148L28 -135Q38 -126 30 -106L24 -83L33 -62L-50 -59L-46 -89L-55 -129L-36 -151Z',sage)+
 p('M-26 -166L-4 -145L-16 -130L-41 -155ZM4 -144L20 -133L18 -151Z','#cfdbb3')+
 p('M-42 -92L-12 -87L13 -113Q4 -84 -28 -77L24 -73L-45 -65Z','#436961')+
 l('M3 -142L12 -72','#365e57',2)+many(4,i=>e(6+i*1.4,-127+i*15,1.8,1.8,sun))+
 p('M-49 -73L27 -80L30 -67L-49 -60Z',leather)+rect(-8,-78,17,13,gold)+rect(-5,-75,11,7,leather)
 const boots=p('M-41 -76L20 -75L24 -13L3 -9L-8 -53L-27 -12L-52 -13Z',pants)+p('M-51 -14L-30 -10L-24 -3H-55ZM3 -13H23L26 0H4Z',milk)+shoe(-43,-3,1.09,2)+shoe(15,-2,1,0,-1)
 const wave=done?
  arm('M16 -131L61 -151L77 -211',17)+
  g(p('M90 -183L95 -200L106 -221Q109 -224 110 -219L104 -200Q124 -209 119 -193Q114 -184 102 -177Z',peach)+l('M115 -201L109 -194L99 -195',bronze,1.7),'translate(-20 -29)'):
  arm('M12 -137L66 -134L52 -182',17)+
  p('M45 -175L37 -193L36 -210Q40 -216 41 -210L45 -202Q47 -217 51 -212L60 -194L59 -175Z',peach)+l('M42 -205L46 -193M51 -206L55 -196',sienna,1.6)
 const left=arm('M-26 -121L-11 -89L56 -122',19)+p('M-51 -117Q-44 -151 -26 -141Q-14 -140 -6 -113L-35 -97Z','#91b3a0')+l('M-39 -103L-8 -118','#dfedc6',4)
 const list=p('M45 -140Q61 -149 93 -148L113 -41Q104 -31 62 -34L47 -117Z', '#a16a49')+
 p('M42 -144Q61 -152 92 -149Q111 -65 109 -45Q87 -42 60 -36Z', milk)+
 many(10,i=>g(l('M0 0h19m3 0h'+(i%3*3+3),ink,1.2)+l('M-8 -2l2 3 4 -6',i<6?'#ca3d2a':navy,1.6),at(60+1.53*i,-135+i*9,1,-7)))+
 p('M43 -118Q40 -130 48 -133Q56 -136 53 -121Q69 -127 62 -115L55 -108Q45 -103 43 -118',peach)+
 l('M50 -132l1 7M61 -120l-1 4M47 -118l2 3','#172547',3,round)+e(54,-112,1.8,1.4,ink)
 if(parts)return {wave,coat:coat+left+list,head,plain:coat+left}
 return boots+wave+coat+g(head,done?'':'rotate(-8 0 -163)')+left
}
