// Run node src/components/field/art/desk.js to repaint the hut and its tools.
import {writeFileSync} from 'node:fs'
import {g,rect,line,path,oval,pt,many,grad,wash,horizontal,at,clip,range,pick,reseed,blur} from './brush.js'
import {hut} from './ground.js'
import {inside,hull} from './basket.js'
import {traveller,companion,passenger} from './people.js'
import {pack} from './pack.js'
const plan={},tiles=[]
function tile(key,body,x,y,w,h,k=1){tiles.push({key,body,x,y,w,h,k})}
const ink='#25182a', cream='#fff3c6'
const metal=grad('gold',[[0,'#6a3622'],[.19,'#ffd984'],[.42,'#fff9c0'],[.64,'#df8438'],[.85,'#703028'],[1,'#d99850']],horizontal)
const walnut=grad('walnut',[[0,'#452235'],[.06,'#804332'],[.48,'#442431'],[.79,'#693128'],[.94,'#31172a'],[1,'#180f21']])
const oak=grad('oak',[[0,'#421c22'],[.14,'#b05b32'],[.5,'#a24927'],[.93,'#5a2820'],[1,'#221221']])
const sun=grad('slant',[[0,'#27132b',.8],[.19,'#fda948',.18],[.42,'#ffd067',.48],[.71,'#fca14a',.18],[.99,'#32142b',.84]],horizontal)
function table(){
 reseed(435)
 let body=rect(0,0,1800,600,ink)
 for(let i=0;i<6;i++){
   const y=i*100
   body+=rect(0,y,1800,96,i%2?walnut:oak)+line('M0 '+y+'h1800','#ffb25a',3,.64)
   body+=many(106,j=>{
     const x=range(-500,1700),w=range(60,700)
     return line('M'+pt(x,y+range(2,94))+'q'+pt(.34*w,range(-12,5))+' '+pt(.5*w,range(-4,4))+'t'+pt(.5*w,range(-2,8)),j%2?ink:'#ffc376',range(.4,4),range(.08,.34))
   })
   body+=many(2,j=>oval(70+1640*j,y+42,6,5,ink)+oval(71+1640*j,y+41,4,3,'#bf6a41'))
 }
 return body+rect(0,0,1800,600,sun)+path('M0 0H210L600 600H0ZM1360 0H1800V600H1680Z',ink,.36)+
 rect(0,0,1800,24,walnut)+rect(0,2,1800,3,'#ffca75')+rect(0,24,1800,13,ink,.72)
}
tile('table',table(),0,0,1800,600,.86)
tile('post',rect(0,0,100,1000,walnut)+rect(0,0,100,1000,sun,.59)+rect(82,0,18,1000,ink,.72)+
 many(58,i=>line('M'+pt(range(3,86),range(-60,810))+'l3 279',i%2?ink:'#ffc585',range(.8,2.4),.18))+
 rect(96,0,4,1000,'#ffe4a6')+many(2,i=>rect(2,i*650+121,91,53,ink)+rect(2,i*650+122,91,3,'#c3753a')+oval(66,i*650+147,8,8,metal)),0,0,102,1000,.75)
const paper=grad('vellum',[[0,'#a46334'],[.008,'#fed78c'],[.067,'#fff0bb'],[.47,'#fff8d9'],[.83,'#ffedb8'],[.939,'#eab371'],[1,'#743c27']],horizontal)
const fold=grad('spine',[[0,'#291320'],[.23,'#ac6241'],[.32,'#75412f'],[.57,'#4f2531'],[.98,'#261b2b']],horizontal)
const page='M0 33Q-84 -8 -246 9L-487 23L-541 409Q-50 384 0 432Z'
function leaf(){
 let pages=''
 for(let j=7;j>0;j--){
   pages+=path(page,j%2?'#c1864d':'#ffe09b',1,'transform="translate('+(-j*1.15)+' '+(j*3.6)+')"')
 }
 const marks=many(760,i=>oval(range(-539,0),range(11,422),range(.35,3),range(.18,1.2),i%3?'#77432c':cream,range(.04,.22)))+
   many(10,i=>line('M'+pt(-540,48+i*39)+'q395 -24 540 7','#ac794d',1,.28))+
   line('M-450 21L-494 411','#ad6339',1.8,.52)+line('M-445 21L-489 411','#ad6339',.9,.58)+
   line('M-499 98Q-185 76 -14 102M-526 369Q-150 348 -9 379','#70402e',3,.74)+
   line('M-499 105Q-185 83 -14 109','#70402e',1,.7)+
   path('M-424 0L-130 0L-288 415L-610 418Z','#fff7ce',.22)
 return pages+path(page,paper)+g('fibres',marks,'',clip('leaf',page))+
 line('M-540 408L-487 23L-216 7Q-86 1 -8 30','#fffbe4',3,.95)
}
function book(){
 const cover='M-507 31L507 31L575 461Q573 473 557 473L42 469Q0 492 -42 469L-557 473Q-575 470 -575 458Z'
 const pages=leaf()
 return g('shadow',path(cover,ink,.79),'translate(20 14)',blur(8))+
 path(cover,walnut)+line(cover,'#1c1221',8)+line(cover,'#ce8448',2)+rect(-42,105,84,368,fold,1,12)+
 path('M-134 374L-113 381L-132 500L-147 482L-168 495Z','#20565a')+line('M-130 388L-160 485','#e4a356',2)+
 g('verso',pages)+g('recto',pages,'scale(-1 1)')+
 many(13,i=>oval(0,58+i*29,5,3,'#27172b')+line('M-2 '+(58+i*29)+'l5 19',cream,2,.7))+
 many(2,i=>g('corner'+i,path('M-562 390L-529 388L-535 444L-479 441L-480 469L-572 469Z',metal)+oval(-549,458,5,5,ink),i?'scale(-1 1)':''))
}
tile('book',book(),-620,-18,1240,552,1.22)
// One leaf spans the spread. There is no second page to save separately.
const leafEdge='M-461 25Q-303 12 8 21L463 14L495 375Q259 387 -501 379Z'
const fibre=grad('fibre',[[0,'#fce6ae'],[.38,'#fff9d9'],[.77,'#ffefbd'],[1,'#f3ce8c']],horizontal)
tile('form',g('liftForm',path(leafEdge,ink,.54),'translate(5 9)',blur(3))+
 path(leafEdge,fibre)+line(leafEdge,'#fffbe6',2)+
 many(6,i=>line('M-464 '+(139+39*i)+'l923 -5','#9e6b44',1.4,.35))+
 line('M-444 97L447 91M-445 104L448 98M-472 355L465 349','#80422d',2,.8)+
 many(15,i=>oval(-423+i*60,39,4,4,'#cd955b',.48))+
 path('M451 378L495 335L495 375Z','#d9a455')+path('M451 378L449 336L495 335Z','#fffef3'),
 -523,0,1040,418,1.06)
function pin(){
 return g('castPin',oval(18,13,15,6,ink,.65),'rotate(26)',blur(3))+
 line('M-10 19L0 0',ink,4)+line('M-11 19L-1 0','#fff8c4',1.6)+
 oval(0,0,13,13,ink)+oval(0,-2,12,12,wash('brassPin',[[0,'#fffdb0'],[.51,'#ffc439'],[1,'#a6421c']]))+oval(-4,-6,5,4,'#fffadd')
}
const pinked='M-86 -60'+many(17,()=> 'l5 5 5 -5')+'l3 120'+many(17,()=>'l-5 -5 -5 5')+'Z'
const taffeta=grad('taffeta',[[0,'#5c0b36'],[.19,'#ea2545'],[.59,'#ce1330'],[1,'#4e1535']],horizontal)
const silk=path(pinked,taffeta)+path('M-84 -40L0 5L85 -45V-11L0 37L-83 -8Z','#fff0c9')+
 line('M-85 -47L0 -2L84 -52M-84 -1L0 45L86 -3','#ffca62',4)+
 many(8,i=>line('M'+pt(-73+20*i,-55)+'q-6 43 2 112',ink,1.5,.36))+
 many(84,i=>line('M'+pt(-79+i*1.92,-54)+'l2 109',cream,.8,.28))+
 many(36,i=>line('M'+pt(-79,-52+i*3)+'h162','#48102d',1,.21))+
 line('M-79 -47V49H80V-48Z',cream,1,.86,'stroke-dasharray="4 4"')+
 line('M78 42q25 37 15 50q-13 18 15 4t13 14','#912441',2)
tile('sample',g('lift',path(pinked,ink,.56),'translate(12 13)',blur(3))+silk,-95,-76,222,198,1.35)
tile('pin',pin(),-22,-20,72,63,1.55)
const chit='M-208 -92H208V-17Q183 0 208 17V92H-208V17Q-183 0 -208 -17Z'
tile('chit',path(chit,ink,.35,'transform="translate(8 11)"')+path(chit,'#fffcda')+line(chit,'#b86a3a',2)+
 rect(-186,-74,372,148,'none').replace('fill="none"','stroke="#1a736e" stroke-width="3" fill="none"')+
 line('M-45 -75V73','#235755',2,.78,'stroke-dasharray="5 5"'),-220,-112,450,228,1.12)
const thread=grad('thread',[[0,'#122231'],[.36,'#3d928b'],[.66,'#164552'],[1,'#0e1b29']],horizontal)
tile('spool',oval(37,13,87,24,ink,.53)+oval(0,-9,54,19,walnut)+rect(-46,-107,92,95,thread)+
 many(38,i=>line('M-46 '+(-105+i*2.4)+'q42 14 92 -3','#75b3a0',1.2,.42))+
 oval(0,-111,53,18,metal)+oval(-1,-114,50,14,'#c48b4b')+oval(0,-113,15,6,ink)+
 line('M-35 -10C-120 56 -143 17 -118 9S-27 62 -216 45','#1a4b4a',3),-220,-150,360,215)
const blade=path('M0 0L236 -10Q231 9 11 17L-79 16L-80 -10Z',metal)+
 line('M18 13L231 -8','#fffbdc',2)+oval(-103,1,47,31,'none').replace('fill="none"','fill="none" stroke="'+metal+'" stroke-width="14"')
tile('scissors',g('a',blade,'rotate(15)')+g('b',blade,'rotate(-15)')+oval(0,0,14,14,ink)+oval(-2,-2,11,11,metal),-163,-91,404,192,1.18)
const pen=rect(-146,-14,275,27,thread,1,13)+rect(-116,-14,6,27,metal)+rect(84,-14,12,27,metal)+
 path('M126 -12L170 0L126 12Z',metal)+line('M143 0H171',ink,2)+rect(-132,-6,112,5,metal,1,2)
tile('pen',g('penShadow',rect(-135,-11,310,24,ink,.62,11),'translate(10 13)',blur(3))+pen,-151,-20,345,56)
const nib='#3b3440'
tile('inkBalloon',line('M-13 31Q-46 6 -51 -20C-58 -95 54 -92 51 -20Q50 4 13 31L12 38H-13Z',nib,4)+
 many(5,i=>line('M0 -72Q'+(i-2)*39+' -48 '+(i-2)*7+' 31',nib,1.8))+
 line('M-49 -37L1 -11L48 -39M-48 -23L1 5L48 -21',nib,5)+
 line('M-13 37L-17 53M12 37L16 53M-21 53H21L16 71H-16Z',nib,4)+
 many(4,i=>line('M'+(-14+i*9)+' 55l-1 16',nib,2)),-62,-83,124,165,3)
tile('lodge',hut(),-90,-120,290,154,5)
tile('aboard',inside(false)+passenger('pilot',0,805)+
 g('pairA',traveller(),'translate(-46 816)')+g('pairB',companion(.63),'translate(43 817)')+hull('closed',false),-108,638,216,205,2)
await pack(tiles,plan,'desk',89)
writeFileSync(new URL('../plates/desk.json',import.meta.url),JSON.stringify(plan)+'\n')
