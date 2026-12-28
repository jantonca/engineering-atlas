import { g,path,line,oval,rect,at,grad,many,pt,horizontal } from './brush.js'
const {sin}=Math
const camel=grad('camel',[[0,'#ffde8b'],[.19,'#dc8642'],[.49,'#9d4e30'],[1,'#3a2530']],horizontal)
const teal=grad('teal',[[0,'#4f8b83'],[.22,'#2b6064'],[.7,'#133846'],[1,'#0b2032']],horizontal)
const moss=grad('moss',[[0,'#fff7a7'],[.19,'#d3c953'],[.59,'#779234'],[1,'#2e502d']],horizontal)
const skin=grad('skin',[[0,'#ffd084'],[.42,'#df834e'],[1,'#af5943']],horizontal)
const hair='#211a28'
const ink='#171629'
function traveller({jacketColor=camel,locks=hair,faceColor='#995038',light='#ca7548'}={}){
 const jacket=path('M-23 -46L-26 -85Q-28 -107 -15 -111L-9 -119L10 -120L22 -111Q27 -106 30 -90L42 -76L34 -65H18L19 -54Z',jacketColor)+
 path('M3 -116L17 -110L24 -97L30 -74L28 -54H13L14 -94Z','#1b2a34')+
 path('M-14 -115L-19 -123L-6 -127L13 -123L17 -113L8 -104L-14 -111Z','#ffd883')+
 path('M-17 -117L-21 -111L-5 -107L11 -95L1 -111Z','#55252a')+
 path('M0 -112L11 -105L17 -80L6 -95Z','#e5944c')+
 line('M12 -102L21 -69M7 -91L12 -76','#ffc878',1.4,.65)
 const face=path('M-10 -122L-9 -145L9 -148L16 -143L15 -135L19 -129L16 -128L16 -122L14 -118L5 -119L5 -113L-8 -119Z',faceColor)+
 path('M1 -142L10 -146L15 -142L14 -138L7 -137L9 -133L16 -134L19 -129L15 -130L9 -126L3 -128Z',light)+
 path('M-15 -130Q-19 -135 -16 -140Q-20 -149 -14 -151Q-12 -158 -7 -157Q-3 -161 1 -158Q6 -160 9 -157Q16 -157 16 -151Q20 -146 13 -144L8 -144L5 -141L5 -136L1 -131L0 -127L-4 -130L-8 -126L-13 -124Z',locks)+
 path('M-16 -135Q-20 -145 -15 -150Q-11 -159 -5 -157Q0 -163 9 -157Q5 -157 5 -154Q0 -155 -3 -152L-7 -153L-10 -149L-13 -149L-12 -145L-16 -142Z','#b3552e')+
 line('M-17 -146Q-16 -151 -13 -151Q-10 -158 -6 -156Q-1 -161 4 -158','#ffcf78',1.6)+
 oval(-1,-132,3.7,4.8,'#c16a3f')+path('M3 -131L9 -125L16 -126L17 -121Q16 -116 12 -116L5 -117L2 -122Z','#3b1c25')+
 line('M8 -137L15 -137M13 -123L17 -123',hair,1.45)+oval(13,-134.6,1.2,1.1,ink)+
 path('M-12 -122L-13 -130L-8 -132L-7 -124L2 -117Z','#da7c42')
 const arm=path('M-26 -93Q-26 -105 -19 -107Q-8 -111 -5 -96L-6 -85L3 -81L17 -81L18 -69Q-4 -64 -23 -70L-27 -74Z',jacketColor)+
 path('M-21 -103Q-7 -101 -9 -87L-16 -82L-8 -82L-2 -78L-14 -79L-22 -84L-16 -93Z','#d48841')+
 path('M-23 -75Q-9 -71 -1 -74L9 -73L16 -77L15 -68L-16 -67Z','#663232')+
 path('M-28 -81L-27 -101L-22 -108L-16 -108L-22 -100L-23 -91Z','#ffe8a0')+
 line('M-16 -70L4 -69M-5 -83L5 -81','#ffc873',1)
 return jacket+face+arm
}
function companion(look=0,{coatColor=teal,hat=moss,locks='#472233',faceColor=skin,light='#f3a664'}={}){
 const coat=path('M-23 -56L-22 -83Q-25 -104 -12 -110L11 -117Q23 -111 26 -99L28 -90L36 -85L40 -72L29 -61L22 -42Z',coatColor)+
 path('M13 -106L17 -87L23 -78L16 -79L13 -85L9 -78L5 -96Z','#0e1b2b')+
 path('M-10 -109L19 -109L24 -100L19 -92L25 -79L17 -78L7 -99Z','#a9592c')
 const head=path('M-10 -119L-6 -137L12 -136L19 -130L18 -124L22 -119L18 -118L19 -115L17 -111L10 -110L9 -105L0 -103Z',faceColor)+
 path('M12 -137L17 -128L16 -123L21 -119L16 -119L15 -117L10 -118L6 -126Z',light)+
 path('M-15 -123Q-15 -138 6 -137L14 -133L6 -124Q2 -114 9 -111Q-3 -113 -5 -110L-7 -114Q-21 -114 -23 -101Q-30 -92 -43 -97Q-32 -99 -32 -107Q-44 -103 -46 -111Q-38 -105 -29 -115Q-25 -122 -15 -120Z',locks)+
 path('M-15 -120L-10 -117Q-24 -120 -26 -108Q-22 -103 -25 -100Q-33 -92 -43 -97Q-34 -96 -31 -103Q-30 -120 -15 -120Z','#7b3230')+
 line('M-16 -123Q-28 -120 -30 -114Q-34 -107 -42 -109M-27 -108Q-28 -98 -36 -98','#f08d43',1.5)+
 path('M-14 -117Q-23 -128 -19 -137Q-21 -148 -11 -149Q3 -154 15 -142L19 -132Z',hat)+
 path('M-17 -118L-21 -127Q-3 -141 17 -138L20 -130Q6 -131 -13 -117Z',hat)+
 line('M-21 -128Q-8 -136 12 -139M-19 -135Q-17 -149 -7 -148','#fff6af',1.8)+
 many(9,i=>line('M'+pt(i*4.1-18,-127-10*sin(i*.19))+'l2 6','#ffea9c',.86,.45))+
 oval(4,-120,2.6,3.4,'#b85c43')+oval(4,-116,1.35,1.45,'#ffdf8a')+
 line('M12 -127L17 -127M16 -115L19 -115','#662536',1.1)+oval(16.2,-124.5,1.15,1,hair)
 const scarf=path('M-17 -116Q-9 -118 -3 -112Q7 -107 15 -111L19 -103L12 -96L-16 -102L-21 -109Z','#f6a835')+
 path('M-18 -110Q-9 -108 -4 -103Q8 -102 18 -106L10 -101L14 -96L-14 -100L-20 -105Z','#c35e27')+
 path('M-21 -110Q-19 -122 -7 -115Q5 -108 15 -111Q4 -106 -4 -110Q-12 -115 -21 -110Z','#ffe691')+
 path('M-13 -101Q-22 -88 -35 -91Q-43 -94 -49 -90L-48 -97Q-38 -102 -33 -100Q-21 -99 -16 -107Z','#fcb544')
 const phone=g('phone',rect(-6,-13,12,24,ink,1,2)+line('M-5 9V-12H5','#ffcf7d',1.1)+oval(2,-9,1.3,1.3,'#698797'),'translate(33 -91) rotate(16)')
 const hands=path('M14 -78L24 -87L26 -94L29 -93L29 -88L36 -93Q41 -93 39 -90L36 -84L27 -79L21 -73Z',faceColor)+
 path('M-21 -91C-20 -102 -11 -103 -7 -94L-4 -81L13 -85L20 -89L25 -77C16 -68 -8 -65 -17 -68L-22 -74Z',coatColor)+
 path('M-20 -79L-16 -88L-10 -82L-12 -79L-4 -81Q4 -79 14 -84L15 -81L-3 -76L-16 -75Z','#387177')+
 path('M-22 -75Q-26 -103 -14 -100Q-19 -96 -19 -83Z','#ffd57c')+
 line('M16 -85L21 -76M14 -83L18 -75','#15212e',1.5)
 return coat+g('look',head,'rotate('+(15-19*look)+' 1 -109)')+scarf+
   g('wrist',phone+hands,'rotate('+(13*look-8)+' -17 -90)')
}
function passenger(id,x,y){
 const coat='#202039'
 return g(id,path('M-20 -66L-21 -91L-13 -106L1 -110L16 -101L20 -69Z',coat)+
 path('M-8 -109L-13 -121L-6 -132L7 -133L12 -125L11 -119L15 -114L10 -114L7 -107Z','#4f2c35')+
 path('M-14 -117L-14 -130Q-12 -139 1 -138L11 -135L13 -128L-6 -126L-5 -117Z',ink)+
 path('M-18 -89L-22 -94L-13 -106L-9 -104Z','#eda753')+
 path('M-8 -98L13 -89L28 -92L25 -81L-9 -82Z',coat),at(x,y,1.11),'class="person"')
}
function crew(raise=1){
 const trousers=path('M-17 -82L15 -82L23 -42L30 -12L13 -9L4 -37L-1 -61L-9 -40L-16 -7L-33 -8L-24 -47L-24 -64Z','#182033')+
 path('M-20 -77L-3 -68L-13 -51L-21 -48L-15 -47L-22 -37L-29 -11L-34 -11L-25 -49Z','#354557')+
 path('M-21 -79L-23 -52L-30 -27L-26 -49L-25 -76M1 -57L17 -27L13 -27L16 -13L11 -12L4 -36Z','#b97348')+
 path('M10 -71L18 -61L17 -45L10 -44L6 -56M16 -39L23 -35L23 -26L20 -32L12 -29Z','#293448')+
 path('M-34 -16L-16 -13L-17 0L-41 0Q-52 -3 -38 -9ZM13 -14L30 -17L33 -3L30 0H7Q4 -5 13 -9Z','#241d2c')+
 line('M-43 -8L-36 -10L-33 -14M10 -7L14 -10L13 -13M-45 -2H-24M8 -2H24','#c17a46',1.55)
 const sleeve=path('M-2 -110L-16 -118L-36 -131L-22 -149L-29 -155L-50 -141Q-56 -134 -52 -126L-20 -100Z',camel)+
 path('M-50 -125L-35 -125L-38 -129L-29 -138L-22 -146L-26 -151L-49 -138Z','#d78a42')+
 line('M-52 -127Q-54 -134 -49 -140L-34 -150','#ffe39f',2.2)
 const cap=path('M-16 -113L-14 -120L-21 -123L-21 -128L-24 -130L-20 -135L-19 -144L3 -144L4 -118L7 -111Z',skin)+
 path('M-17 -143L-19 -138L-14 -135L-9 -136L-12 -129L-8 -131L-8 -123L-4 -119L2 -117L7 -127L7 -143Z','#643333')+
 path('M-18 -142L-11 -138L-9 -132L-6 -129L-1 -130L-6 -127L-5 -122L6 -119L8 -126L11 -126L7 -139Z',hair)+
 line('M-20 -136L-15 -136M-21 -126L-18 -126',hair,1.2)+oval(-18.7,-134,1.2,1,ink)+oval(-7,-133,2.5,3.5,'#b5684a')+
 path('M-22 -145Q-15 -158 -2 -154Q9 -152 9 -136L-18 -140L-34 -145Z','#183042')+
 path('M-18 -145L-12 -152L-3 -153L4 -150L-4 -150L-12 -143L-33 -145Z','#3a5d62')+
 path('M-34 -145L-24 -145L-16 -142L-29 -142Z','#251625')+
 line('M-24 -146L-19 -146Q-13 -157 -1 -154','#ffd67d',1.8)
 const glove=path('M-34 -151L-24 -153L-15 -149L-16 -146L-23 -148L-27 -144L-32 -144Z','#e39559')+
 path('M-38 -151L-31 -154L-24 -145L-32 -139Z','#292633')+
 line('M-30 -151L-24 -153L-15 -149','#fff0ad',1.8)
 const coat=path('M-15 -118Q-8 -123 0 -121L13 -125L11 -115L17 -111L20 -88L18 -81L22 -72L6 -69L-19 -74L-26 -72L-24 -88L-27 -100Z',camel)+
 path('M-16 -115L-20 -122L11 -126L18 -116L3 -109L-6 -104Z','#2e2631')+
 path('M-17 -116L-26 -105L-22 -93L-25 -76L-19 -74L-9 -105Z','#ffd472')+
 path('M0 -96L17 -97L19 -77L13 -81L8 -74L-8 -77Z','#704036')+
 path('M-9 -107L-6 -108L-6 -80L-11 -79Z',ink)+
 rect(-11,-84,27,6,ink)+rect(7,-88,12,16,'#242130',1,1)+rect(5,-86,13,6,'#3c3233')+
 path('M-10 -104Q-9 -116 1 -116Q9 -116 10 -104L8 -88L1 -82L-13 -83L-34 -89L-29 -100L-12 -99Z',camel)+
 path('M-10 -99L3 -97L-4 -93L5 -90L-15 -91L-24 -93L-22 -98Z','#dfa350')+
 path('M-14 -99L-10 -108L-8 -112L-1 -115L-7 -108L-8 -98L-29 -99Z','#ffe798')+
 path('M-34 -87L-30 -102L-24 -101L-27 -87Z','#152135')+
 path('M-33 -90L-42 -91L-45 -100L-42 -104L-39 -106L-35 -100L-30 -100Z','#713931')+
 path('M-44 -101L-42 -104L-38 -100L-34 -101L-31 -95L-42 -97Z','#f7a44c')
 const arm=sleeve+g('hand',glove,'rotate(-5 -15 -140)')
 return (raise===1?trousers:path('M-22 -79L16 -77L20 -55H-19Z','#1c2539'))+g('far-arm',arm,'rotate('+(-58*(1-raise))+' 0 -109)')+
   g('cap',cap,'rotate(-5 -15 -140)')+coat
}

// Her weight is on the back foot. The running line passes through both gloves.
export function pilot(){
 const jacket=grad('pilot-coat',[[0,'#d99758'],[.13,'#406477'],[.55,'#203d52'],[1,'#151d34']],horizontal)
 const boots=path('M-22 -78L11 -74L20 -45L38 -15L19 -10L-3 -41L-9 -55L-12 -33L-18 -8L-36 -9L-30 -37Z','#172237')+
   path('M-22 -70L-10 -62L-21 -45L-17 -40L-27 -11L-34 -12L-27 -38ZM-2 -64L10 -61L17 -42L26 -33L15 -36Z','#37495a')+
   path('M-37 -15L-17 -14L-16 -8Q0 -5 -4 0H-39ZM17 -15L36 -20L39 -10Q53 -9 51 -3L24 -1Z',hair)+
   line('M-36 -16L-31 -38L-25 -64M-38 -2H-5M25 -3L48 -5M19 -15L33 -19','#feb967',1.8)
 const coat=path('M-22 -70L-28 -99Q-32 -112 -17 -120L1 -119Q10 -114 14 -94L12 -70L-12 -65Z',jacket)+
   path('M-24 -114L-29 -122L4 -121L12 -112L3 -106L-11 -106Z','#1a283c')+
   path('M-21 -73L11 -80L16 -73L-22 -66Z',hair)+rect(-23,-83,14,13,'#342338',1,2)+
   line('M-24 -112L-27 -95L-24 -82M-20 -116L-25 -121L-14 -122','#ffdc82',2)+
   line('M-20 -110L-10 -113M-20 -106L-9 -109','#ffba5a',2.3)
 const head=path('M-14 -116L-13 -132L-8 -145L10 -140L10 -132L14 -127L10 -126L8 -119L4 -117L0 -113Z',skin)+
   path('M-20 -122Q-25 -130 -21 -142L3 -143L4 -137L-3 -133L-4 -126L-9 -128L-9 -116Z',hair)+
   path('M-20 -134Q-40 -130 -35 -112L-41 -104Q-24 -106 -26 -122L-18 -128Z',hair)+
   oval(-22,-131,4,5,'#ad5a35')+oval(-5,-130,3,4,'#bf6240')+
   line('M4 -134L10 -132M6 -122L10 -122',hair,1.65)+oval(8,-130,1.3,1,ink)+
   path('M-24 -138Q-22 -159 -6 -154L7 -148L14 -136L26 -130L11 -131L-10 -139Z','#142239')+
   line('M-23 -142Q-17 -159 0 -151M-36 -117Q-36 -128 -23 -131','#ffd076',2)+
   line('M-12 -141L12 -135','#ffc154',3)
 const arms=path('M3 -111L18 -108L35 -116L39 -103L15 -92L5 -93Z',jacket)+
   path('M-15 -100Q-6 -109 1 -100L5 -91L22 -94L27 -82L-4 -77L-13 -84Z',jacket)+
   line('M-15 -98Q-9 -106 -3 -100L5 -91L26 -95M13 -108L31 -116','#ffda8c',1.8)+
   path('M22 -95L32 -100L37 -94L33 -83L23 -82ZM33 -115L42 -122L48 -115L45 -105L37 -103Z','#974432')+
   path('M22 -94L31 -101L36 -97L30 -93L26 -88ZM34 -115L42 -123L48 -120L42 -115L39 -110Z','#ffbf66')+
   line('M20 -95L24 -82M31 -116L35 -103','#10162a',4)
 return boots+coat+head+arms
}

// Separate shoes let a passenger transfer weight over the sill.
function leg(side,step){
 const swing=side*Math.cos(step), knee=side*Math.sin(step)
 const hip=side*10, x=hip+10*swing, y=-Math.max(0,knee)*12
 const mid=hip+6*swing+Math.max(0,knee)*6
 return path('M'+pt(hip-11,-65)+'l22 -3L'+pt(mid+9,-39)+'L'+pt(x+9,y-8)+'l-15 2L'+pt(mid-10,-34)+'Z',side<0?'#172339':'#293a4d')+
 path('M'+pt(hip-10,-64)+'l6 4L'+pt(mid-5,-36)+'l6 -1L'+pt(x-6,y-7)+'L'+pt(mid-10,-34)+'Z',side<0?'#695148':'#556060')+
 line('M'+pt(hip-10,-61)+'L'+pt(mid-9,-35),'#fec062',1.3,.74)+
 path('M'+pt(x-7,y-11)+'l16 -4 5 8q12 1 10 7h-31Z','#201a2a')+
 line('M'+pt(x-7,y-1)+'h29','#efa959',1.6)
}

export {traveller,companion,passenger,crew,skin,ink,teal,camel}

export function walkingLegs(step){
 return leg(-1,step)+leg(1,step)
}

// Both sizes use the same portraits. The green hat stays with the chevrons.
const outfits=[
 ['#28577a','#d5823e','#fff0cb','#714022','#bd7235','#632f25','#ab5737'],
 ['#375544','#554477','#e69344','#282233','#e0c59b','#be7443','#ffd39c'],
 ['#694474','#35506e','#86d3e1','#bdb7a9','#231825','#542a24','#935239'],
 ['#aa6733','#337373','#b489d0','#201932','#cf8a37','#c97d53','#ffc481'],
 ['#35637f','#816338','#ffbf40','#e7d6ac','#66351e','#7a3c2a','#cb7640'],
]
export const portraits=outfits.map(([jacketColor,coatColor,hat,hairA,hairB,faceColor,light])=>({
 man:traveller({jacketColor,locks:hairA,faceColor,light}),
 woman:companion(.7,{coatColor,hat,locks:hairB,faceColor,light})
}))
