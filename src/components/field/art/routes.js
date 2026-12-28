// Run node src/components/field/art/routes.js, then art/stills.js.
import {writeFileSync} from 'node:fs'
import {envelope,patterns} from './silk.js'
import {pack} from './pack.js'
import {g,at,pt,rect,line,path,oval,grad,horizontal,lamp,many} from './brush.js'
import {crew,walkingLegs} from './people.js'
const plan={},tiles=[]
const tile=(key,body,x,y,w,h,k=2)=>tiles.push({key,body,x,y,w,h,k})
const ink='#201c30',cream='#fff0be',brass='#eea74d',teal='#176367'
const pine=grad('timber',[[0,'#ffc06a'],[.3,'#9d543b'],[1,'#482233']])
const green=grad('paint',[[0,'#95b995'],[.24,'#21727b'],[1,'#122f45']])
const paper=grad('stock',[[0,'#e2bd85'],[.35,'#fff7d8'],[.7,'#ffebbe'],[1,'#c48758']],horizontal)
const rail=(d,w)=>line(d,ink,w+2)+line(d,brass,w)
const book=path('M-96 -53H95L102 10H-106Z',ink)+
 many(2,j=>g('page'+j,path('M0 -60L-85 -65L-100 2L0 7Z',paper)+many(6,i=>line('M'+pt(-79-i*2,-56+i*9)+'l68 5','#824538',1.6,.54)),j?'scale(-1 1)':''))+
 line('M0 -60V7',pine,4)+path('M18 -15L29 -15L33 19L28 15L23 20Z',teal)
tile('register',book,-114,-74,230,100)
const person=walkingLegs(0)+crew(0)
const awning=many(10,i=>{
 const x=-116+23*i
 const shade=i%2?teal:cream
 return path('M'+pt(x,-200)+'h24l'+pt((i-4)*4,35)+'h-28Z',shade)+
   path('M'+pt(-136+i*27,-165)+'h28v9q-14 19 -28 0Z',shade)
})
const desk=rect(-108,-74,216,73,pine)+many(7,i=>rect(-105,-70+10*i,210,2,ink,.53))+
 rect(-124,-78,248,9,ink)+rect(-124,-79,248,3,brass)+rect(-116,-10,233,12,ink)+
 many(2,i=>rect(i?89:-98,-69,9,63,brass,.64))
tile('counter',rail('M-111 -3V-223H109V-3',6)+
 path('M-109 -207H108V-125L-109 -151Z',green)+
 g('cashier',person,at(56,-6,1.02))+desk+g('open',book,at(-44,-82,.56))+
 rect(78,-128,4,52,brass)+path('M60 -117L66 -138H93L101 -117Z',teal)+oval(79,-115,38,34,lamp)+
 g('awning',awning+line('M-136 -166H134M-115 -199H114',brass,3),at(0,-25)),-141,-231,284,237,3)
const slope=grad('knoll',[[0,'#ffe193'],[.32,'#a2ac6a'],[.71,'#7a9665',.45],[1,'#92945e',0]])
tile('hill',path('M-530 127Q-303 34 -169 2Q-19 -27 209 10Q403 40 504 129Z',slope)+
 many(61,i=>{
   const x=-275+i*9,y=19+13*Math.sin(i*7)+x*x*.00053
   return line('M'+pt(x,y)+'l-4 -6m4 5l2 -9','#826343',2,.53)
 })+many(6,i=>{const x=102+i*42,y=x*x*.00047
   return line('M'+pt(x,y)+'v-29m0 8l42 8m-42 3l42 8','#55433a',4)
 }),-540,-32,1080,171,1.5)
tile('mast',rail('M0 -224V-2',7)+line('M-86 0L0 -166L69 0',ink,2)+rect(-15,-18,30,20,ink)+
 oval(0,-222,8,8,brass)+line('M0 -214L25 -233V-183L0 -214',ink,2)+
 path('M22 -236Q58 -241 92 -223L158 -224V-201L86 -193L22 -182Z',cream)+
 path('M24 -236L47 -237L52 -187L24 -182ZM68 -233L92 -223L94 -194L71 -191ZM116 -223L140 -224V-199L117 -196Z',teal)+
 oval(24,-209,9,27,ink)+line('M24 -236Q55 -241 93 -224H157',cream,3),-95,-250,265,258)
tile('trailer',rail('M-135 -23H178L172 -4',7)+rect(-133,-141,264,116,ink,1,19)+
 rect(-129,-138,254,108,green,1,18)+rect(-130,-84,258,41,brass)+
 rect(-107,-121,143,80,ink,1,5)+rect(-101,-116,131,69,cream)+
 line('M-95 -60Q-79 -96 -57 -85T-12 -101L17 -73',teal,5)+
 many(3,i=>oval(-93+i*51,-60-21*(i%2),6,6,'#a05128'))+
 rect(54,-126,57,105,ink,1,4)+rect(59,-115,19,88,pine)+
 path('M109 -125L152 -110V-6L109 -22Z',green)+path('M115 -115L146 -104V-65L115 -75Z',paper)+
 line('M110 -124L151 -110V-8M113 -49l10 4',cream,3)+rect(49,-19,63,6,brass)+rect(39,-9,67,6,brass)+
 many(2,i=>oval(i?31:-68,-23,26,26,ink)+oval(i?31:-68,-23,14,14,brass)+oval(i?31:-68,-23,6,6,ink))+
 line('M-131 -101Q-140 -142 -109 -142H113',cream,3)+g('planner',person,at(-14,12,.884))+
 line('M-52 -74L-76 -94',ink,2),-142,-153,328,173,3)
tile('shutters',rect(-3,-60,55,30,ink)+rect(0,-59,49,22,pine)+rect(-18,-62,15,34,green)+rect(52,-62,14,34,green)+
 many(5,i=>line('M-17 '+(-58+i*6)+'h13m56 0h13',brass,.8))+
 oval(26,-46,6,7,ink)+path('M17 -33Q24 -51 34 -33Z',brass)+rect(-6,-34,64,4,brass)+oval(9,-42,18,19,lamp),-21,-67,92,47,5)
const sheet=rect(-74,-46,148,99,ink,.38,5)+rect(-75,-50,150,98,paper,1,5)+
 many(6,i=>line('M-57 '+(-33+12*i)+'h'+(i%2?82:109),'#936a4e',3))
tile('parcel',many(5,i=>g('page',sheet,'translate('+(-13+6*i)+' '+(-10+5*i)+') rotate('+(-14+i*6)+')'))+
 line('M-91 -4L88 10M-9 -63L7 64',teal,8)+oval(0,4,10,10,brass),-107,-84,217,181)
tile('memo',sheet,-78,-55,161,114)
// Ladder behind the worker. The rungs meet the boots and the roof edge.
tile('roofer',g('ladder',rail('M-24 0V-204M24 0V-204',5)+
 many(10,i=>rail('M-24 '+(-194+i*21)+'h48',3)),'rotate(-17)')+
 g('climber',walkingLegs(.86)+crew(.69),at(-28,-100,.88)),-105,-249,145,263,3)
tile('lighter',person+rail('M-42 -93L-53 -73H-33Z',3)+rect(-57,-74,26,33,ink)+rect(-53,-70,18,24,cream)+oval(-45,-58,97,97,lamp),-148,-163,209,207,3)
for(let i=0;i<8;i++){
 const step=i*Math.PI/4
 const bag=rect(5,-82,52,43,ink,1,6)+rect(6,-82,47,28,pine,1,5)+
  line('M-12 -116L23 -76M29 -59v13',brass,5)
 tile('runner'+i,walkingLegs(step)+g('runner',crew(0)+bag,'rotate(-16 0 -61)'),-93,-173,165,180)
}
tile('barge',path('M-147 -42L-91 -30L107 -32L154 -51L126 -4Q76 9 -108 -1Z',pine)+
 path('M-142 -33L-107 -18L126 -21L152 -48L126 -5H-110Z',green)+
 line('M-147 -42L-91 -30L107 -32L154 -51',cream,5)+many(4,i=>oval(i*55-86,-21,11,11,ink)+oval(i*55-86,-21,5,5,brass))+
 line('M-176 4Q-90 -5 -42 3T130 -2L178 -5M-229 11L-70 12L-21 15',cream,3,.8),-231,-59,416,86)
patterns.forEach((id,i)=>tile('print'+i,envelope(id),-258,-7,516,620,.23))
await pack(tiles,plan,'routes',90)
writeFileSync(new URL('../plates/routes.json',import.meta.url),JSON.stringify(plan)+'\n')
