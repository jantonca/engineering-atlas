// The evening view from the terrace. Run node src/components/field/art/coast.js.
import {g,at,pt,rect,line,path,oval,grad,horizontal,wash,many,render,clip,reseed,pick,range,rand,blur} from './brush.js'
import {sky,hills,contour,fog,orchard,cottage,poplar,lightPool} from './valley.js'
import {leather,pole,brass} from './basket.js'
import {teal,traveller,companion} from './people.js'
const {abs,min}=Math
const place=(body,x,y,s=1)=>g('detail',body,at(x,y,s))
function sea(w,h,phone){
 reseed(4512)
 const z=phone?.85:.92, sunX=phone?.14*w:.232*w, seaY=phone?244:288
 let p=place(sky()+hills(),sunX-274*z,seaY-643*z,z)
 const blue=grad('tide',[[0,'#efd2bb'],[.055,'#bdbac2'],[.14,'#80a3b5'],[.33,'#51849b'],[.63,'#326783'],[1,'#193651']])
 const reflection=grad('path-of-light',[[0,'#ffd792',0],[.28,'#ffd592',.18],[.49,'#fff4af',.88],[.56,'#ffd490',.63],[.77,'#f8c89b',.15],[1,'#ffbf8a',0]],horizontal)
 const bottom=h-seaY
 p+=rect(-2,seaY,w+4,bottom+5,blue)+rect(sunX-.23*w,seaY,.46*w,bottom,reflection,.63)
 for(let i=0;i<49;i++){
  const x=range(-100,w),y=seaY+range(8,bottom*.9),l=range(.12*w,.52*w)
  p+=path('M'+pt(x,y)+'l'+pt(l,-range(1,8))+'l'+pt(-l*.7,range(5,14))+'Z',pick(['#23395b','#ffd4a2','#acdada','#bfdee1']),range(.05,.17))
 }
 p+=many(phone?730:1720,i=>{
  const r=rand(),x=i%3?range(0,w):sunX+(rand()+rand()-1)*w*.11
  const y=seaY+r*bottom, lit=abs(x-sunX)<(.05+r*.03)*w*rand()
  const len=range(2,(phone?27:75))*(.37+r)
  return path('M'+pt(x,y)+'l'+pt(len*.7,-range(.3,1.4))+'l'+pt(len*.3,.5)+'l'+pt(-len*.72,range(.2,2.4))+'Z',
    lit?pick(['#fff8d7','#fffecc','#ffe8ac']):pick(['#113a58','#abdbd4','#edb990','#f1fcff','#376183']),lit?range(.39,.96):range(.09,.39))
 })
 // Let the halo soften over both hills and water.
 const halo=wash('afterglow',[[0,'#fff9bd'],[.25,'#ffc365',.84],[.6,'#ff9240',.32],[1,'#ff8045',0]])
 p+=oval(sunX,seaY-96,174,163,halo)+oval(sunX,seaY-96,21,21,'#fffde0')
 // Streaks of low fog follow the waterline.
 p+=fog('breakers',w*.5,seaY,w*.68,8,74,'#fff0d6',.87)
 for(const [x,y,l] of [[.5,.17,.4],[.84,.3,.34],[.26,.42,.41],[.84,.61,.21],[.13,.65,.3]]){
  p+=fog('veil-'+y,w*x,seaY+bottom*y,w*l,phone?6:14,27,'#ffeac9',.44)
 }
 return p
}
function skiff(x,y,s){
 return place(path('M-49 2L50 -2L32 7L-78 6L12 3Z','#d4edf0',.39)+
 path('M-17 -6L21 -8L11 0L-13 -1Z','#1b293f')+
 line('M-17 -6L21 -8M0 -6L-2 -56','#ffa869',1.5)+
 path('M-15 -11L-3 -51L-2 -11Z','#ffdea2')+
 path('M1 -45L16 -13L2 -11Z','#fff8d4')+
 path('M-11 3L16 3L4 8L8 11L-5 17L-2 9Z','#badae2',.45),x,y,s)
}
function alp(){
 const shape=contour([[-534,1],[-478,-19],[-425,-37],[-302,-26],[-266,-34],[-232,-29],[-180,-47],[-106,-60],[-79,-56],[7,-83],[105,-91],[148,-120],[249,-98],[311,-131],[491,-137],[948,-190]],1.6)
 return path(shape+'V37H-292L-441 16L-534 4Z',grad('alp',[[0,'#2a455d'],[.66,'#67858a'],[1,'#dfbe85']]))+
 path('M-478 -19L-425 -37L-360 -30L-422 -31L-394 -25ZM-179 -45L-109 -61L-74 -54L-116 -54L-142 -43ZM75 -55L148 -120L216 -104L161 -108L143 -95L159 -103L111 -72L140 -77Z','#f3bb76',.76)
}
function shelf(name,depth){
 const cliffs=grad(name+'-cliff',[[0,'#967052'],[.38,'#5e4751'],[.82,'#2b3349'],[1,'#192e44']])
 const outline=[[-556,6],[-518,10],[-488,16],[-470,26],[-427,30],[-395,34],[-375,32],[-324,40],[-310,49],[-277,51],[-258,57],[-225,59],[-213,66],[-241,77],[-284,81],[-277,91],[-246,96],[-182,98],[-128,90],[-89,81],[-37,77],[22,80],[75,73],[134,76],[207,85],[251,76],[335,60],[560,107],[985,130]]
 const edge='M'+outline.map(([x,y])=>pt(x,y)).join('L')
 const bank=edge+'V-121H193L71 -69L-105 -39L-205 -26L-296 -18L-454 -10L-556 6Z'
 const foot=outline.map(([x,y],i)=>[x+range(-9,8),y+min(depth,(x+568)*.1)*range(.8,1.06)])
 const water='M'+foot.map(([x,y])=>pt(x,y)).join('L')
 let p=place(line(water,'#132a46',36,.33,blur(8))+line(water,'#8fccbe',12,.65),0,6)+line(water,'#fffae6',6,.94)
 for(let i=1;i<outline.length;i++){
  const a=outline[i-1],b=outline[i],c=foot[i],d=foot[i-1]
  const side='M'+[a,b,c,d].map(([x,y])=>pt(x,y)).join('L')+'Z'
  p+=path(side,cliffs)+path(side,a[1]<b[1]?'#d37944':'#191c36',range(.13,.46))
  p+=many(6,j=>{
   const t=j/6,x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1])
   const u=d[0]+t*(c[0]-d[0]),v=d[1]+t*(c[1]-d[1])
   return path('M'+pt(x,y)+'L'+pt(u-3,v)+'L'+pt(u+range(3,8),v-1)+'Z',pick(['#222a43','#2b1b32','#ffc275','#99543c']),range(.15,.68))+
    line('M'+pt(u-12,v+range(2,9))+'h'+range(2,22),'#fff3bd',1.3,range(.28,.86))
  })
 }
 const grass=grad(name+'-land',[[0,'#b7aa75'],[.31,'#ffe18d'],[.52,'#cba668'],[.75,'#889665'],[1,'#264857']])
 let top=rect(-560,-124,1770,305,grass)+oval(-125,3,455,104,lightPool,.87)+
 path('M-466 5L-111 -31L337 -75L-117 -19ZM-490 17L344 0L-434 31Z M326 22L80 48L-221 58L119 58L290 79Z','#274755',.37)+
 path('M-246 12L-84 -23L-139 -15L-60 -20L-217 15ZM-38 12L186 -39L-8 12L49 10L-62 32Z','#fff4b2',.67)+
 line('M-369 38Q-288 29 -230 36T-129 30T-28 7Q71 -13 291 -9','#e4b06d',9)+
 line('M-381 37Q-288 28 -230 35T-129 29T-28 6Q71 -14 291 -10','#ffedb4',3)
 top+=many(710,()=>{
  const x=range(-517,450),y=range(-49,108)
  return path('M'+pt(x,y)+'l'+pt(range(2,34),-range(.1,2))+'l-5 3Z',pick(['#ffdd86','#384857','#fff4c1','#ffffec','#56634b']),range(.09,.58))
 })
 return p+g(name+'-meadow',top,'',clip(name+'-top',bank))+line(edge,'#ffd478',1.9,.83)
}

function launchField(){
 let p=alp()+shelf('airfield',34)+orchard(-105,-33,176,9,'#535c53',65)
 p+=orchard(-444,-6,140,8,'#3e5559',49)+orchard(-150,-22,163,10,'#354951',63)+
 orchard(71,-37,306,15,'#233d50',59)+poplar(-376,-7,.54,-1)+poplar(-391,-7,.42,-1)+
 cottage(-369,-6,.52)+cottage(-346,-9,.36)+cottage(-313,-3,.27)+
 cottage(137,-13,.8)+cottage(195,-17,.55)+poplar(126,-16,.6,-1)+poplar(210,-10,1.22,-1)+poplar(223,-6,.81,-1)
 p+=fog('distant-cape',-488,4,112,13,24,'#ffe8bd',.5)+fog('launch-mist',-270,-27,255,9,43,'#ffefd7',.52)
 const f='M-202 65L48 36L242 39'
 p+=line(f,'#4d3531',2)+line(f,'#4d3531',1.5,1,'transform="translate(0 -6)"')
 for(let i=0;i<18;i++){
  const x=i*26-201,y=x<48?70-(x+201)*.116:41+(x-48)*.015
  p+=path('M'+pt(x,y)+'l56 6l-49 -6Z','#132b42',.59)+rect(x,y-16,4,17,pole)
 }
 return p
}
function home(){
 // The porch belongs to the couple's house. The rest of the town falls away behind it.
 const plaster=grad('stucco',[[0,'#f39353'],[.3,'#ffe096'],[.74,'#fbaf6b'],[1,'#a04737']],horizontal)
 const terracotta=grad('tiles',[[0,'#f9994d'],[.43,'#b74230'],[1,'#471f31']])
 let p=path('M-211 0V-267L43 -360L190 -253V0Z','#613441')+
 path('M-94 13V-243L48 -375L174 -254V12Z',plaster)+
 rect(-60,-384,33,108,'#d07742')+rect(-60,-384,17,97,'#74383a')+
 rect(-66,-392,45,13,'#542836')+rect(-66,-393,45,4,'#ffc56e')+
 path('M-282 -247L-147 -375L50 -385L204 -241L170 -238L46 -347L-82 -231Z',terracotta)+
 many(12,i=>line('M'+pt(43-i*16,-377)+'l-141 131','#592836',5,.47))+
 path('M-108 -243L48 -385L202 -244L190 -235L46 -362L-88 -229Z','#402133')+
 line('M-278 -249L-149 -377L48 -388L205 -243M-108 -244L47 -384','#ffce83',5)+
 path('M-105 -220L49 -354L174 -244V-223L52 -319L-76 -192Z','#7f3532',.57)+
 rect(14,-275,59,65,'#793637')+rect(19,-270,49,54,'#f59745')+rect(20,-268,45,50,'#ffda83')+
 line('M43 -268V-216M19 -245H67','#662738',4)+rect(8,-214,72,9,leather)+
 rect(-14,-270,24,58,teal)+rect(77,-270,24,58,teal)+
 rect(-20,-187,114,197,leather)+rect(-11,-179,96,186,'#231a2b')+rect(-98,-203,237,13,pole)+
 many(3,i=>rect(-90+i*91,-175,7,149,'#ffb667',.46))
 p+=line('M-42 -251L-14 -252M-40 -238L-16 -239M78 -253L100 -254M78 -241L100 -242','#152038',3)+
 many(7,i=>line('M-12 '+(-268+i*8)+'h19M79 '+(-268+i*8)+'h20','#8eb08f',1,.66))+
 line('M12 -275H72L72 -215M77 -269L103 -270M-16 -269H8','#ffde8c',2.7)+
 path('M5 -179H31V2H5ZM49 -179H70V2H49Z','#703331')+rect(8,-177,17,107,'#efa053',.6)
 p+=place(traveller(),122,35,1.69)+place(companion(.5),197,33,1.69)
 p+=rect(-123,-64,393,84,'#271f2e')+many(13,i=>rect(-35+i*25,-78,19,87,pole))+
 rect(-70,-87,361,12,leather)+rect(-70,-87,361,3,'#ffce79')+
 rect(260,-95,20,100,pole)+rect(255,-98,30,8,brass)
 return p
}
function town(){
 const grass=grad('headland',[[0,'#ffc582'],[.36,'#b0a16d'],[.7,'#42676a'],[1,'#13283d']])
 const coast='M-500 -322L-10 -301Q160 -310 273 -244Q325 -199 385 -191Q509 -188 510 -155Q520 -134 506 -120Q620 -75 589 -53Q573 -41 513 -38Q429 -15 468 51L491 167H-550Z'
 let p=place(line(coast,'#70b2b8',12,.7)+line(coast,'#ffefa9',3,.84)+path(coast,'#192537'),12,54)
 for(let i=0;i<54;i+=3)p+=place(path(coast,'#512f39'),0,54-i)
 p+=many(29,i=>{
  const x=478+4*i,y=-30-((x-530)/85)**2*35
  return path('M'+pt(x,y-9)+'l-3 26l6 10l4 -14l-3 -17Z',pick(['#ae6344','#3d2435','#222038','#251c30']),.71)
 })
 p+=path(coast,grass)+line(coast,'#f9d781',2)
 p+=path('M75 -206Q359 -137 402 -151T494 -130Q517 -92 324 -87T268 -8L206 -12Q185 -94 343 -95T484 -130Q467 -146 421 -145T75 -206Z','#ffbd79',.9)+
 path('M258 -205L448 -174L385 -171L501 -158L293 -173ZM311 -81L497 -67L367 -64L463 -42L117 -53Z','#193a50',.58)
 p+=many(418,i=>{
  const x=range(12,505),y=range(-144,-20)
  return path('M'+pt(x,y)+'l'+pt(range(3,24),-range(1,5))+'l-5 4Z',pick(['#fffbab','#e5b166','#1b3743','#6b7d5e']),range(.25,.76))
 })
 for(const [x,y,s] of [[6,-282,1.19],[96,-270,.83],[194,-233,.74],[256,-215,.58],[138,-217,.7],[270,-198,.7],[340,-182,.5],[381,-174,.35],[259,-145,.93],[214,-156,.61]]){
  p+=cottage(x,y,s)
 }
 p+=orchard(45,-142,272,23,'#2a4250',74)+poplar(208,-165,1.61,-1)+poplar(236,-157,1.14,-1)+
 poplar(320,-175,.56,-1)+poplar(345,-172,.44,-1)+orchard(301,-170,63,9,'#243552',32)+
 orchard(289,-74,65,11,'#263746',42)+orchard(320,-18,97,11,'#354852',51)

 p+=poplar(340,11,.77,-1)+poplar(362,7,.99,-1)+orchard(299,4,104,22,'#203b47',53)
 p+=home()+orchard(-68,32,558,43,'#182537',116)+orchard(-140,24,438,23,'#101b2c',56)
 return p
}

for(const small of [false,true]){
 const w=small?780:1800,h=small?1240:860
 const dusk=grad('dusk',[[0,'#331547',.76],[.23,'#ed7651',.34],[.45,'#ffc870',.04],[1,'#271842',.44]])
 const water=sea(w,h,small)
 const coast=place(launchField(),small?567:1516,small?287:357,small?.93:1.23)
 const boats=small?skiff(676,744,1.25)+skiff(723,690,.66):skiff(896,622,1.37)+skiff(986,621,.58)+skiff(1389,729,1)
 const shore=place(town(),small?-39:0,h,small?1.1:1.28)
 const body=water+coast+boats+shore+rect(0,0,w,h,dusk)
 await render(body,0,0,w,h,small?1.65:1.28).webp({quality:91}).toFile(new URL('../plates/'+(small?'cove':'sea')+'.webp',import.meta.url).pathname)
}
