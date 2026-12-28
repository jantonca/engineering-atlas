// The roll sits on its baseline. As it opens, the core travels left and
// gets smaller while the last turns of the cloth stay against the ground.
import {g,path,line,rect,oval,many,grad,pt} from './brush.js'

const pack=grad('pack',[[0,'#741330'],[.16,'#ed3845'],[.58,'#ad1134'],[.87,'#501634'],[1,'#27192a']])
export function roll(){
 const d='M18 738 Q40 732 55 736L87 732L143 736 Q183 731 190 769Q204 810 170 822L55 822L16 817Q-8 793 2 760Z'
 let body=path(d,pack)
 for(const x of [34,111]){
   body+=path('M'+pt(x,736)+'q-19 18 0 54l17 -14 22 17q-16 -38 1 -59l-22 16Z','#ffe2ac')+
   line('M'+pt(x,790)+'l17 -14 22 17','#ffc061',3)
 }
 body+=many(6,i=>line('M18 '+(744+i*13)+'q52 6 106 -1t39 2','#31122f',2,.34))
 body+=oval(170,779,28,43,'#5c1833')+many(5,i=>line('M'+pt(168,740+i*8)+'a'+pt(25-i*5,39-i*8)+' 0 1 1 -3 1',i%2?'#e34441':'#f29865',4,.73))
 return g('core',body,'translate(-98 -822)')
}

const orange=grad('lacquer',[[0,'#fff593'],[.12,'#ffc059'],[.32,'#d95c19'],[.66,'#933027'],[1,'#2a152a']])
export function stand(){
 return line('M-24 5L-41 45H38L24 2','#161c31',6)+
   rect(-47,42,15,9,'#18162a',1,4)+rect(31,41,15,10,'#18162a',1,4)
}

export function fan(phase){
 // Looking across the axis of the drum, with the outlet at the left.
 let blades=''
 for(let i=0;i<5;i++){
  blades+=path('M-5 0L-15 -30Q-2 -40 11 -29L5 -4Z','#ffa949',1,'transform="rotate('+(i*72+phase)+')"')
 }
 const rim='M-19 -39A20 39 0 1 0 -19 39A20 39 0 1 0 -19 -39'
 return g('drum',rect(14,-15,33,32,'#172037',1,6)+line('M38 -12V12M43 -10V10','#4e5059',2)+
   path('M-19 -39H21A20 39 0 0 1 21 39H-19Z',orange)+
   line('M15 -39A20 39 0 0 1 15 39','#261a31',6)+line('M15 -39A20 39 0 0 1 15 39','#ed9e48',1)+
   path(rim,'#111928')+line(rim,'#ffbb53',4)+line('M-38 -4A20 39 0 0 1 -17 -39','#fff5ae',3)+
   g('grille',blades+many(5,i=>'<circle r="'+(8+i*6)+'" fill="none" stroke="#20182e" stroke-width="2"/>')+
   line('M-34 0H34M0 -34V34M-23 23L23 -23M-23 -23L23 23','#26172b',2)+
   oval(0,0,9,9,'#e8a042')+oval(1,2,5,5,'#462336'),'translate(-19 0) scale(.5 1)'),'')+
   line('M-11 -41L-5 -50L16 -46L16 -39','#141e30',4)+line('M-10 -43L-6 -51L14 -47','#ffda92',1.2)
}

export function trolley(){
 return rect(-111,-8,239,13,'#231e2f',1,3)+rect(-111,-8,239,6,orange,1,2)+
   line('M-107 -8H124','#ffcd73',1.6)+many(8,i=>rect(-102+i*31,-5,6,6,'#181728',1,1))+
   rect(-115,-12,11,16,'#302133',1,3)+rect(122,-11,9,15,'#431e28',1,2)
}
export function wheel(){
 return oval(0,0,16,16,'#151529')+oval(0,0,11,11,'#b56c3a')+oval(0,0,9,9,'#362331')+
   line('M-9 0H9M0 -9V9','#d08a4c',2.5)+oval(0,0,4,4,'#ffd284')
}
