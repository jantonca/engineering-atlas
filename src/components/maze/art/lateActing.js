// Full figure poses for the last two lessons. Hand positions are also the
// attachment points for the cloth, cork and loose flags in the scene.
import {g,at,oval,path,line,box,cream,ink,round} from './brush.js'
import {keeperFace,keeperBody} from './keeper.js'
import {head} from './visitors.js'
import {fingers,cuff,pocket} from './acting.js'

const {boots,torso,purse}=keeperBody()
const rust='#99553b',wool='#dfa779',peach='#ffcf84',skin='#ef9147'
function sleeve(x,y,u,v,a,b){
  // Shoulder, bent elbow, wrist. Each knitted sleeve narrows into its cuff.
  const angle=Math.atan2(b-v,a-u),dx=Math.cos(angle),dy=Math.sin(angle)
  const seam='M'+x+' '+y+'Q'+((x+u)/2)+' '+((y+v)/2-12)+' '+u+' '+v+'L'+(a-17*dx)+' '+(b-17*dy)
  return line(seam,rust,45,round)+g('',line(seam,wool,38,round),at(1,-3))+
    g('',line(seam,'#ffe3a6',8,round),at(6,-12))+
    g('',path('M-17 -11L6 -6L-7 -2L15 3L-14 9Z','#bc7750'),at(u,v,1,12))+
    cuff(a-18*dx,b-18*dy,angle*180/Math.PI+90)
}
const palm=path('M-10 -9L6 -15L20 -6L24 0L22 6L4 11L-9 8Z','#a24126')+
  path('M-11 -7L2 -12L15 -8L23 0L18 5L-9 6Z',skin)+
  line('M2 -10L17 -6M3 -5L20 0M5 0L17 4',peach,3,round)
const point=path('M-9 9L-9 -11L5 -21L12 -18L9 -11L41 -8L45 -4L40 -1L18 -2L14 10L4 13Z','#9b402e')+
  path('M-9 6L-9 -9L7 -19L4 -9L41 -8L41 -3L17 -3L13 7L5 11Z',skin)+
  line('M13 -9L41 -6M11 -1L14 6M4 1L7 9',peach,3,round)
function toast(bottle,j){
  // Set it on the crate, lift it to a toast, lower it, reach over the
  // stopper and push. j=5 is the shared pose at the change of beat.
  const [x,y,e,f,angle,lean]=[
    [133,-103,97,-152,0,10],[137,-117,92,-142,2,8],[143,-159,103,-136,9,3],
    [154,-201,114,-141,13,0],[159,-247,118,-151,16,-3],[163,-277,124,-164,13,-5],
    [156,-230,110,-146,9,-2],[139,-182,97,-139,5,1],[109,-141,97,-143,1,5],
    [85,-106,104,-141,0,9],[72,-102,101,-136,0,10],[72,-102,101,-136,0,11],
    [72,-102,103,-136,0,14],[72,-102,95,-136,0,12]
  ][j]
  const pressing=j>=9
  const pos=[[1,-182],[44,-217],[72,-214],[72,-186],[72,-185]][j-9]
  const joy=j===5?1:j<7?.5:0
  const face=g('',keeperFace(0,joy),at(lean*1.9,-260+Math.max(0,lean),1,lean*1.85))
  const opposite=pressing?sleeve(-49,-199,-30,-148,...pos)+g('',palm,at(...pos,1.08,5)):pocket
  const cork=j<=4||j>=11?g('',box(-10,-103,20,20,'#83432a')+box(-11,-103,15,17,'#db8742')+oval(0,-103,13,5,'#ffe4a0'),at(0,j===11?-26:0)):''
  const grip=g('',bottle+cork+g('',fingers(0,0,-75),at(-12,-10,1.15)),at(x,y,1,angle))
  return boots+g('',torso+purse,'skewX('+(-lean*.21)+')')+face+
    sleeve(57,-202,e,f,x-12,y-12)+grip+opposite
}
function stop(j){
  const p=Math.min(j/3,1),q=Math.max(0,(j-3)/3)
  const rx=64+p*134,ry=-112-76*p
  const lx=-76-111*q,ly=-126-147*q
  const face=g('',keeperFace(1,0,true),at(-14,-253,1,18))
  return boots+torso+purse+face+
    sleeve(54,-207,90+34*p,-147-18*p,rx,ry)+g('',palm,at(rx,ry,1.18,20))+
    sleeve(-55,-204,-100-14*q,-166-56*q,lx,ly)+
    g('',q?point:palm,at(lx,ly,1.09,115+91*q))
}
function survey(j){
  const q=j/4
  return boots+torso+purse+g('',keeperFace(.68-.67*q,0,true),at(-18+32*q,-243,1,-22+52*q))+
    pocket+sleeve(54,-204,101,-152,71,-120)+fingers(71,-120,164)
}
function flags(j){
  const reach=Math.min(1,j/3),lift=Math.max(0,(j-3)/3)
  const x=-62-56*reach,y=-129+27*reach-135*lift
  const tilt=reach-lift
  const face=g('',keeperFace(.82,0,true),at(-8-25*tilt,-250+24*tilt,1,-26*tilt))
  return boots+g('',torso+purse,'rotate('+(-12*tilt)+' 0 -110)')+face+
   sleeve(55,-204,92,-153,43,-133)+fingers(43,-133,130)+
   sleeve(-47-17*tilt,-204+25*tilt,-93-20*reach,-157-22*lift,x,y)+fingers(x,y,33)
}
function nap(){
 const face=keeperFace(.12,0)+path('M-21 -6L0 -6L0 1L-21 2ZM13 -12L33 -15L33 -6L13 -5Z','#f59861')+
  line('M-20 -4Q-15 1 -2 -4M14 -10Q23 -5 31 -11','#602237',2.5,round)+oval(11,17,8,9,'#712935')
 const legs=path('M-66 -81H50L74 -53L143 -53L158 -21L43 -15L-53 -21Z','#49293a')+
  path('M-63 -84Q-28 -89 29 -72L48 -51L109 -33L112 -7H8Q-67 -2 -63 -84Z','#7b4a3a')+
  line('M-53 -72L25 -62L39 -44L89 -29','#cd8153',6)+
  [102,145].map((x,i)=>g('',path('M-5 -16H37Q49 -9 38 20L-6 21Z',ink)+
    path('M5 -12H29L6 6Z','#675a58')+line('M37 -11V19','#c08050',4),at(x,-26-i*17,1,-9))).join('')
 return legs+g('',torso+purse+sleeve(56,-190,85,-117,7,-154)+fingers(6,-150,80)+
  sleeve(-49,-201,-73,-143,37,-172)+fingers(39,-174,59)+
  g('',face,at(27,-232,1,33)),at(-7,71,1,-9))
}
function glove(x,y){
 return g('',path('M-6 -3L-3 -6L2 -6L6 -3L6 3L3 6L-6 5Z','#8d3b29')+
  path('M-5 3L-5 -3L-1 -5L5 -3L4 2L2 4Z','#f79b57')+
  line('M-4 1L-4 -3L1 -4L5 -2M-1 -1L4 0M-1 1L3 3','#ffe1a2',1.4,round),at(x,y))
}
function messenger(legs,j){
 const go=j<4,breath=j===5,rest=j===6
 const chin=head(3,'wool',2,go?-4:breath?17:-10,'glass')+oval(7,-60,breath?2.3:1.6,breath?2.6:1.4,'#66252a')
 const raise=rest?18:breath?7:0
 const jacket=path('M-17 -24Q-19 -44 -12 -57L7 -59Q16 -50 14 -38L17 -24Q2 -20 -17 -24Z','#90282b')+
  path('M-12 -29Q-15 -47 -5 -55L7 -55L14 -39L13 -28L3 -32Z','#d94722')+
  line('M8 -55L12 -28M-13 -28L8 -26','#ffab4d',1.6)+path('M-13 -57L8 -62L12 -56L-8 -52Z','#ffe28e')
 const arm=(near)=>{
  const d=near?'M-10 -49Q-15 -35 5 -32L28 '+(-43+raise):'M10 -52Q19 -43 28 '+(-62+raise)
  return line(d,'#7f2132',13,round)+g('',line(d,'#dd4926',9,round)+line(d,'#ff9653',2),at(0,-1))+
    line('M21 '+((near?-43:-62)+raise)+'l4 9','#ffe589',4)+glove(30,(near?-43:-62)+raise)
 }
 return legs+g('',arm(false)+jacket+chin+arm(true),at(go?7:0,breath?4:0,1,go?6:0))
}
function thief(legs,j,lift=0){
 const x=37-6*lift,y=-51-54*lift
 const d='M-5 -49Q-4 '+(-28-29*lift)+' 15 '+(-41-22*lift)+'L'+x+' '+y
 const arm=line(d,'#852529',16,round)+line(d,'#dd4829',12,round)+
  line('M'+(x-7)+' '+(y+3)+'l9 4','#ffd587',4)+glove(x,y)
 return legs+g('',path('M-17 -26Q-17 -52 4 -58Q16 -58 17 -23Z','#b33623')+
  line('M-12 -26L14 -25M-3 -55L11 -53','#ffbf63',4)+
  head(1,'cap',0,16-j*4,'beard')+arm,at(8,2,1,10))
}
function cheer(legs,j){
 const coat=j?'#273656':'#ffedbe'
 return legs+line('M-9 -50L-25 -71L-25 -82M10 -49L32 -65L37 -78',coat,10,round)+
  glove(-25,-85)+glove(37,-82)+path('M-15 -24L-12 -55L12 -56L16 -24Z',coat)+
  line('M-10 -53L9 -54M-12 -29H14','#e89230',4)+head(j?2:0,j?'bun':'sweep',j?0:1,-16,'')+
  line('M-9 -73L10 -76','#ffde90',4)
}
export function lateActing(add,limbs,bottle){
  const portrait=(key,body)=>add(key,body,1,-252,-389,510,415)
  for(let j=0;j<=13;j++)portrait('toast'+j,toast(bottle,j))
  for(let j=0;j<=6;j++){
    portrait('stop'+j,stop(j))
    portrait('inspect'+j,flags(j))
    const legs=limbs([1,2,3,4,0,0,0][j],'#27385b',cream)
    add('bring'+j,messenger(legs,j),2.8,-46,-106,110,121)
    if(j<5){
      add('sneak'+j,thief(legs,j),2.75,-45,-102,127,118)
      add('lift'+j,thief(legs,4,j/4),2.75,-45,-128,127,144)
      portrait('survey'+j,survey(j))
    }
    if(j<2)add('win'+j,cheer(legs,j),2.7,-42,-103,105,118)
  }
  portrait('doze',nap())
}
