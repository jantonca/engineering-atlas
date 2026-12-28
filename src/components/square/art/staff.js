import {rng,path,line,oval,splash} from './brush.js'
import {ink,frost,rect,shift,linear,shade} from './daylight.js'
import {rack} from './square.js'
import {handset} from './sill.js'
const teal='#286575',sea='#609ea3',metal='#9bbac5'
export function crew(phone,walking=false){
 let d=(walking?'':line('M-9 -27L-18 0M8 -32L16 -1',ink,12)+line('M-19 0h10M15 -1h12','#06162a',7))+path('M-17 -63Q-4 -77 14 -65L18 -24L-23 -25Z',teal)+line('M-17 -61Q-14 -71 -1 -70',sea,4)+line('M-20 -35L15 -36','#cbe5d5',4)
 d+=oval(2,-78,12,13,'#c19585')+path('M-10 -70Q-19 -94 7 -93Q18 -90 16 -80L4 -81L2 -74L-2 -76L-3 -70Z',phone?'#20262f':'#334555')
 if(phone){
   d+=oval(-8,-90,6,6,ink)+line('M-11 -60L1 -41L23 -58',sea,10)+oval(23,-59,5,6,'#d69e8c')+shift(handset(true),26,-64,.106,-63)
 }else{
   d+=line('M-11 -62L4 -46L37 -43',sea,10)+oval(35,-44,6,5,'#c79a8d')+
    line('M14 -43H52L67 -72H32Z',ink,3)+path('M14 -44H52L66 -72H29Z','#97b0c1')+line('M17 -43h38',ink,4)+oval(40,-57,3,3,frost)
 }
 return d
}
function agent(walking=false){
 const skin='#ba8b7c',hair='#171d29'
 let d='<defs>'+linear('jacket',[['#7db4b5',0],['#2a6e7a',.35],['#14415a',.85],['#0f2b40',1]],.85,.6)+linear('arm',[['#86bbbd',0],['#2c7481',.28],['#1a495b',1]],.22,1)+'</defs>'
 d+=shade(0,0,178,39,.97)
 if(!walking)for(let i=0;i<2;i++){
   let leg=path('M-31 -146L33 -127L14 -12L-21 -4Z',i?'#1c3347':'#102338')+
      line('M-23 -121L-17 -70L-12 -56L-17 -12','#50677a',4)+
      path('M-21 -18L20 -24L30 -15Q65 -15 55 3Q19 7 -22 1Z','#0b1b2b')+line('M-19 0Q11 5 52 2','#93b5bc',3)
   d+=shift(leg,i?31:-55,i?-16:0,1,i?-6:10)
 }
 d+=path('M7 -311L74 -303L65 -278L72 -261L86 -241L77 -236L77 -218Q70 -210 45 -217L34 -189L-20 -234Z',skin)+
    path('M20 -278L56 -250L61 -220L43 -216L37 -201L11 -200Z','#885e5d')+
    line('M58 -257Q62 -260 69 -258M68 -229Q71 -227 76 -230','#573535',3)+oval(66,-250,2.7,3,hair)+line('M70 -245L82 -240','#e5b9a3',2)
 d+=path('M-32 -252Q-53 -313 8 -326Q72 -339 80 -281Q64 -289 48 -276L34 -249L22 -255L16 -231L-24 -230Z',hair)+
  oval(-37,-303,27,26,hair)+oval(-42,-311,19,11,'#394657')+line('M-62 -301Q-58 -329 -35 -327M-31 -299Q-6 -339 39 -321','#9eb5c0',4)+
  path('M-22 -288Q-4 -320 20 -314L42 -304L17 -307L23 -301L9 -303L-26 -269Z','#374455')+oval(23,-248,8,10,skin)+oval(24,-242,3,3,frost)
 d+=path('M-68 -221Q-36 -269 24 -222L56 -206L49 -154L71 -95Q6 -71 -92 -92L-65 -161Z','url(#jacket)')+
  path('M-63 -186Q-54 -215 -6 -215L21 -177L-4 -110L-42 -100Z',ink,.39)+
  path('M-88 -112Q-9 -99 66 -118L69 -108Q24 -92 -89 -102Z','#cce4d7')+
  path('M-69 -227Q-60 -262 -23 -250L39 -228Q-18 -188 -76 -194Z','#123647')+
  path('M-75 -222Q-58 -264 -14 -243L24 -225L-36 -219L-54 -205Z',sea)+line('M-74 -220Q-60 -261 -1 -238',frost,3,.8)+
  line('M38 -210L64 -145L72 -146L60 -176','#accccf',3)+shift(rect(-12,-16,24,34,'#dde5db',1,2)+rect(-9,-13,18,9,ink)+line('M-7 1h13M-7 7h8',teal,2),67,-144,1,-13)
 // Her far hand supports the latch while the other carries the key.
 d+=path('M12 -212Q39 -233 61 -192L101 -179L138 -207L156 -184L113 -132L34 -153Z','#164459')+
    path('M-30 -196Q-12 -235 21 -211L74 -172L162 -208L177 -170L83 -121Q50 -109 -4 -153Q-27 -171 -30 -196Z','url(#arm)')+
    line('M-18 -206Q-3 -224 17 -210L74 -172L159 -207','#c2dcdd',4)+
    path('M125 -194L136 -198L156 -160L144 -154Z','#cfe6d8')+
    line('M31 -177L43 -160L36 -169M80 -167L73 -150L81 -159M144 -200L163 -165','#0b2636',3,.68)+
    path('M153 -207L169 -213L187 -176L171 -168Z',ink)
 d+=path('M168 -205L180 -212Q212 -228 217 -208L222 -190L202 -174L183 -179Z',skin)
 const r=rng(552)
 for(let i=0;i<18;i++)d+=splash(r(-56,-16),r(-245,-235),r(.4,1.8),r)
 return d
}
function key(){
 let d=''
 for(const [c,w] of [['#091b2d',15],['#acc7d0',11],[frost,6]]){
   d+=line('M24 0H85V18H74V0M54 0v12',c,w)+line('M25 0A25 25 0 1 0 -25 0A25 25 0 0 0 25 0',c,w)
 }
 d+=line('M-30 0Q-24 35 -4 29',ink,2,.7)+line('M3 21Q-14 32 1 43Q16 48 12 29',metal,4)
 d+=shift(path('M-7 -7H7L11 10L4 16L4 31L12 32V39H4V48H-4V15L-10 10Z','#182f3e')+line('M-6 2L-4 11L0 15V43M4 33h7',metal,3),3,50,.95,18)
 return d
}

export function staff(add){
 add('walkingLead',crew(true,true),-36,-105,100,117,2)
 add('walkingRepair',crew(false,true),-36,-105,113,117,2)
 add('walkingInform',agent(true),-182,-341,410,386,1)
 add('lead',crew(true),-36,-105,100,117,2)
 add('repairer',crew(false),-36,-105,113,117,2)
 add('inform',agent(),-182,-341,410,386,1.5)
 const grip=path('M173 -209Q178 -219 186 -215L198 -204Q201 -198 194 -194L183 -188L169 -190Z','#d9a595')+
   line('M180 -200L187 -210','#efd0b9',4)+line('M176 -193l13 3M179 -185l12 4','#ac7e71',7)
 add('gesture',line('M198 -196l28 -6 12 -9M192 -205l12 -15','#d7a795',13)+line('M84 -233l-10 0','#5d3943',3),65,-245,190,70,2)
 add('key',shift(key(),195,-197,.93,-2)+grip,146,-236,157,152,2)
 const frame=rack(9)
 add('cabinet',shade(172,13,292,41,.95)+shift(frame,0,0,1.68)+rect(-27,-127,45,68,'#152639',1,7)+
  rect(-23,-122,40,57,'#4d6f80',1,4)+oval(-5,-98,17,17,ink)+oval(-5,-98,8,8,'#051125'),-60,-280,510,335,1)
 const edge='M0 0L-406 113V10L0 -103Z'
 let gate=path(edge,'#183446',.16)+line(edge,ink,17)+line(edge,'#678693',9)+line('M0 -108L-408 5',frost,3)
 for(let x=-56;x>-405;x-=57)gate+=line('M'+x+' '+(-103-x*.28)+'v104',ink,7)+line('M'+(x-2)+' '+(-103-x*.28)+'v104','#92afbc',2)
 gate+=line('M-406 8v110',ink,17)+line('M-411 7v110','#94aebc',5)+rect(-420,44,30,41,ink)+line('M-414 54h16M-414 66h16',metal,3)
 add('gatePost',line('M0 -106V6',ink,19)+line('M-4 -106V6','#95afbe',8)+rect(-15,-72,30,41,ink)+line('M-8 -60H8M-8 -49H8',metal,3),-18,-121,36,142,2)
 add('gate',gate,-431,-120,447,251,1)
 // A shallow trolley carries one row of nine folded umbrellas.
 let trolley=shade(186,27,252,23,.93)
 for(const x of [20,372]){
   trolley+=line('M'+x+' -3v17',ink,9)+oval(x,18,11,11,ink)+oval(x,18,5,5,metal)
 }
 trolley+=line('M5 0L-23 -114H-53',ink,12)+line('M8 0L-20 -115H-52',metal,4)+
   rect(-6,-20,413,27,ink,1,5)+rect(-5,-17,411,13,teal)+line('M-5 -17H405',sea,4)
 for(let j=0;j<9;j++)trolley+=oval(23+45*j,-12,13,5,ink)
 add('trolley',trolley,-70,-127,522,180,1.5)
 // Anchor the key at the lock cylinder as it turns.
 add('turnKey',shift(key(),-85,0),-117,-33,132,68,2)
}
