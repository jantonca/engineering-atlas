// Poses are drawn from the soles up. The raised hand, the chalk and the nail
// have fixed contact points. Nothing is stretched to reach a prop.
import {keeperFace,keeperBody} from './keeper.js'
import {seq,g,at,path,oval,line,box,ink,cream,round} from './brush.js'
import {checkout} from '../season.ts'

const wool='#dfaa77',rim='#ffe5ab',rust='#99553b',skin='#f49b54',peach='#ffd282'
const {boots,torso,purse}=keeperBody()
const bent=keeperBody(-.27).boots
const tilt=(art,x,y,r)=>g('',art,'rotate('+r+' '+x+' '+y+')')
export function cuff(x,y,r){
  return g('',path('M-19 -11Q0 -15 18 -10L16 10L-17 13Z',rust)+
    path('M-18 -10Q0 -13 17 -10L14 7L-17 10Z',wool)+
    path('M4 -10L17 -10L15 6L8 8Z',rim)+
    seq(6,i=>line('M'+(i*5-14)+' -9l1 17',rust,1.4))+
    line('M-18 3L15 1','#b33525',2.4),at(x,y,1,r))
}
export function fingers(x,y,r){
  return g('',box(-9,-2,18,18,skin)+path('M-13 7L-16 -5L-12 -17L-9 -19L3 -20Q11 -23 12 -11L16 -4L10 10Z','#a73e2a')+
    path('M-12 6L-14 -4L-8 -17Q6 -23 9 -16L11 -8L4 -5L10 6Z',skin)+
    line('M-8 -15Q3 -20 10 -16M-4 -10L9 -12M-3 -5L6 -6',peach,3,round)+
    path('M-3 6Q4 -14 15 -11L17 -7L10 -4L10 6Z','#ffb465'),at(x,y,1,r))
}
export const pocket=path('M-37 -214Q-59 -236 -74 -214L-101 -143L-86 -121L-37 -102L-26 -137L-57 -155L-37 -186Z',rust)+
  path('M-41 -215Q-60 -236 -73 -207L-88 -173L-83 -169L-94 -147L-82 -130L-44 -116L-33 -140L-68 -157L-47 -176Z',wool)+
  path('M-46 -212Q-68 -232 -75 -197L-64 -202L-68 -192Z',rim)+
  path('M-81 -167L-68 -162L-87 -154L-65 -132L-92 -148Z','#af6b4e')+
  fingers(-30,-120,132)+cuff(-45,-132,-62)
const back=path('M-60 -202Q-49 -239 14 -232L48 -224Q72 -201 52 -148L48 -102Q6 -79 -82 -96L-65 -153Z','#1d2034')+
  path('M-55 -206L-20 -229L27 -224L51 -205L36 -168L43 -110Q3 -88 -73 -103L-57 -162Z','#3d4968')+
  path('M-55 -194Q-35 -238 21 -217L43 -200L16 -152L-4 -174L-34 -152Z','#52627c')+
  line('M-54 -188L34 -115M-65 -155L-3 -103M-34 -211L35 -151M-66 -136L15 -207M-52 -112L39 -191M-19 -104L32 -148','#171d35',3)+
  line('M-54 -190L34 -117M-65 -157L-3 -105M-34 -213L35 -153M-66 -138L15 -209M-52 -114L39 -193M-19 -106L32 -150','#95a1aa',1.4,'stroke-dasharray="3 3"')+
  path('M-76 -122Q-15 -112 40 -137L46 -126Q-1 -101 -78 -111Z','#51262d')+
  path('M-45 -237L21 -249L47 -229Q24 -203 -51 -213Z','#b5382a')+
  line('M-40 -229Q1 -215 38 -231','#ff8238',7)
const profile=g('',keeperFace(1,0,true),'scale(-1 1)')+
  path('M-48 -7Q-29 10 24 -20L12 19L-5 39L-38 27Z','#685766')+
  path('M-39 3Q-12 11 14 -10Q13 12 -9 23L-5 15L-30 27Z','#ceb6a0')+
  path('M-33 10Q-16 13 4 5L-17 21L-14 15Z',cream)
const raised=path('M20 -197Q23 -232 51 -223L89 -193L104 -250L144 -242L141 -188L135 -158Q114 -130 84 -145L31 -169Z',rust)+
  path('M21 -201Q28 -231 51 -219L91 -179L106 -250L142 -242L128 -162Q114 -140 88 -153L39 -173Z',wool)+
  path('M26 -206Q31 -229 56 -214L88 -191L76 -181L60 -199L55 -195Z',rim)+
  path('M83 -184L100 -199L94 -173L116 -164L90 -165L100 -154L78 -165Z','#b0734c')+
  path('M109 -236L141 -234L126 -170L122 -187L108 -180L120 -219L109 -213Z',rim)+cuff(124,-243,11)
function writing(j){
  const angle=[-25,0,29,58][j]
  const chalk=fingers(129,-262,14)+line('M132 -273L154 -282','#fffbdf',7,round)
  return bent+path('M-32 -220Q-89 -207 -94 -110L-62 -106L-40 -183Z',wool)+
    tilt(back,0,-108,6)+g('',profile,at(8,-258,1,-14+j*9))+
    tilt(raised+chalk,36,-206,angle)
}
function hanging(j){
  return keeperBody(.78).boots+tilt(torso+purse+pocket,0,-101,5)+
    g('',keeperFace(0,.4),at(20,-259,1,-9))+
    tilt(raised+fingers(129,-264,19),36,-206,13-35*j)
}
function reading(step=0){
  const arms=path('M-38 -221Q-80 -262 -107 -145L-86 -111L-39 -137L52 -144L79 -112L112 -146Q92 -241 52 -218Z',rust)+
    path('M-45 -221Q-76 -249 -101 -149L-89 -121L-54 -154L49 -151L78 -125L104 -147Q82 -232 56 -212Z',wool)+
    path('M-89 -185Q-64 -244 -46 -211L-79 -176L-80 -189M69 -212Q88 -220 97 -162L88 -173L84 -156Z',rim)
  const book=path('M-94 -182L-9 -167L93 -187L82 -79L0 -62L-87 -78Z','#582439')+
    path('M-90 -180L-1 -164L-3 -69L-83 -81Z','#b4462a')+
    path('M2 -165L91 -183L79 -81L4 -68Z','#883626')+
    line('M-89 -176Q-53 -188 -1 -166Q38 -192 90 -181',cream,6)+
    line('M-4 -159L-4 -71M3 -159L4 -71','#e48c43',2)+
    box(21,-146,39,27,'#ffd28c')+
    [checkout[0],checkout[4]].map((r,i)=>path(r.flag==='old'?'M0 0L12 4L0 8Z':'M0 0H12L8 4L12 8H0Z',r.flag==='old'?'#971542':'#096c67','transform="translate('+(27+14*i)+' -138)"')).join('')
  return keeperBody(step).boots+arms+torso+purse+g('',keeperFace(.13,0),at(-7,-233,1,17))+book+
    [-1,1].map(side=>g('',cuff(91,-120,22)+fingers(90,-141,-17),'scale('+side+' 1)')).join('')
}
const point=path('M-14 -4L5 -6L13 7L12 34Q8 42 5 35L3 15L-5 17L-15 11Z','#9b4133')+
  path('M-12 -4L6 -5L11 6L10 34L7 35L4 11L-6 16L-13 8Z',skin)+line('M8 5L9 30M-7 7L-5 14M-2 6L0 13',peach,2.7,round)
function bend(j){
  const bentArm=path('M-26 -225Q-62 -234 -67 -190L-59 -148L-67 -95L-22 -87L-13 -150L-10 -198Z',rust)+
    path('M-24 -223Q-57 -232 -61 -194L-50 -152L-56 -103L-28 -96L-18 -149L-24 -162L-16 -178Z',wool)+
    path('M-37 -219Q-10 -223 -19 -179L-33 -172L-30 -151L-50 -156L-37 -160L-50 -182Z',rim)+box(-55,-104,20,35,skin)+cuff(-46,-98,10)+fingers(-48,-76,190)
  const near=path('M67 -135Q97 -166 107 -138L136 -94L123 -24L85 -24L88 -80L64 -97Z',rust)+
    path('M73 -136Q92 -159 106 -131L129 -93L117 -25L89 -31L97 -86L70 -102Z',wool)+
    path('M87 -143Q109 -145 125 -91L113 -101L122 -85L98 -92L104 -104L100 -102Z',rim)+
    path('M104 -81L121 -78L111 -43L99 -36Z',rim)+box(96,-24,18,17,skin)+cuff(104,-27,7)+g('',point,at(105,-10))
  return bent+tilt(torso+purse,0,-99,27+18*j)+bentArm+
    g('',keeperFace(.15,0)+line('M-14 -12L0 -9M17 -11L30 -19','#702635',3,round)+oval(4,19,6,4,'#682332'),at(73+42*j,-219+38*j,1,31+13*j))+
    tilt(near,87,-130,-19*(1-j))
}
function watching(j){
  const arm=path('M31 -191Q22 -236 63 -229L107 -211L55 -245L77 -278L142 -232Q160 -218 145 -197L129 -178Q119 -169 103 -173L52 -189Z',rust)+
    path('M36 -201Q35 -238 66 -222L110 -198L62 -247L78 -272L142 -224Q153 -211 139 -194L124 -179L105 -179L57 -195Z',wool)+
    path('M53 -212L104 -191L97 -205L120 -193L111 -184L67 -193Z','#ac6a48')+
    path('M81 -269L141 -224L129 -224L109 -232L111 -226L64 -247Z',rim)+
    path('M80 -266L103 -241L95 -237L113 -218L76 -245Z','#e4b583')+
    path('M83 -257L66 -237L7 -271L10 -292L33 -286Z',rust)+
    path('M81 -258L68 -241L8 -274L11 -288L32 -282Z',skin)+
    path('M20 -287L30 -283L68 -264L59 -262Z',peach)+cuff(71,-257,-55)
  const hand=path('M29 -281L8 -270L-21 -284L-52 -287L-93 -298Q-101 -301 -97 -306L-89 -307Q-89 -314 -82 -313L-36 -306L-11 -306L10 -296Z','#953a2a')+
    path('M24 -282L10 -273L-17 -287L-49 -289L-94 -301L-93 -304L-76 -303L-85 -309L-79 -311L-40 -304L-10 -303Z',skin)+
    path('M-81 -310L-45 -303L-12 -303L18 -284L-12 -295L-47 -298Z',peach)+
    line('M-91 -303L-52 -296L-23 -295M-72 -308L-46 -301',peach,2,round)+
    path('M1 -282L-17 -284L-31 -281Q-39 -282 -32 -287L-13 -293L7 -291Z',skin)
  const face=g('',keeperFace(.64+.36*j,0,true),at(-14,-262,1,12+7*j))
  const shade=path('M-57 -291L-17 -284L-27 -272L-54 -278Z','#532238','opacity=".32"')
  return boots+tilt(torso+purse+pocket,0,-105,-6)+face+(j?shade:'')+
    tilt(arm+hand,54,-207,9*(1-j))
}
export const actions={
  write0:writing(0),write1:writing(1),write2:writing(2),written:writing(3),
  lift:hanging(0),hang:hanging(1),read:reading(),stride:reading(-.76),pace:reading(.76),lean:bend(0),point:bend(1),search:watching(0),shade:watching(1)
}

export const sitting=path('M-21 -6Q-46 -3 -52 -17L-50 -19Q-35 -10 -24 -16Z','#ac3d23')+
  path('M-46 -10L-55 -17L-50 -20L-40 -14Z',cream)+
  path('M-26 -4Q-38 -24 -16 -42L-7 -55L13 -51L22 -21L15 -3Z','#ae421c')+
  oval(-14,-14,15,12,'#db601e')+oval(-8,-5,15,4,'#93391a')+
  path('M-2 -42L21 -43L15 -20L23 -3L12 0L7 -18L4 -1L-5 -1Z',cream)+
  line('M-11 -44L18 -39','#c92226',6)+oval(12,-39,3,3,'#ffb23f')+
  g('',path('M-16 -5Q2 -23 16 -10L32 -1Q32 12 15 11L-6 8Z','#d8561e')+
    path('M8 -11L15 -9L19 -3L35 -2L32 8L12 10Z',cream)+oval(32,-2,6,5,ink)+
    oval(9,-4,3.6,4,ink)+oval(10,-5,1.2,1.2,cream)+
    path('M-5 -12Q-24 -14 -28 7Q-31 28 -15 20L0 2Z','#612536')+
    path('M-26 4Q-23 -9 -8 -11L-21 0Z','#9d3b24'),at(6,-54,1,-35))

export const nap=oval(0,-6,42,7,'#241637')+
  path('M-42 -4L-45 -48Q-44 -62 -20 -61L-1 -59L9 -5Z','#753733')+
  path('M-37 -7Q-52 -74 2 -54L0 -8Z','#b85b2c')+
  line('M-36 -52Q-55 -25 -35 -20M-41 -35L-10 -38','#f7a844',3)+
  path('M-4 -43Q13 -44 18 -28L32 -17L21 -2L-17 -3Q-30 -14 -4 -43Z','#293656')+
  g('',oval(0,0,16,16,'#732d2e')+oval(3,0,14,15,'#ffc486')+
    seq(6,i=>oval(-11+i*4,-9-5*Math.sin(i*.6),6,5.8,'#422337'))+
    line('M-6 0Q-3 3 0 0M8 -1Q12 2 14 -2','#552536',1.9,round)+
    oval(6,8,4,4.2,'#64202d')+oval(5,10,2.3,1,'#ff8d68')+
    path('M-17 -8Q-13 -27 8 -22L14 -14Z','#9d3130')+line('M-17 -8L14 -14','#ffc564',4),at(-16,-46,1,-27))+
  path('M-34 -31Q-21 -41 -5 -30Q26 -40 35 -11L41 -4L19 -4L-23 -6L-36 -3Z','#832e24')+
  path('M-35 -30Q-25 -38 -8 -28Q19 -40 33 -12L11 -17L21 -8L-24 -10L-37 -6Z','#d74422')+
  path('M-25 -32L-9 -29L16 -33L0 -23L-13 -22Z','#ffba68')+
  line('M-28 -28Q-21 -8 10 -18L17 -23','#ff8953',7,round)+
  oval(18,-23,5,4,'#ffc186')+oval(36,-4,9,5,ink)+line('M30 -2H43',cream,2)
