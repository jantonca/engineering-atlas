import { g,path,line,oval,rect,at,grad,clip,many,pt,horizontal,ref,define } from './brush.js'
import {passenger} from './people.js'

// Padded rails, woven willow and a strip of hide around the base.
const leather=grad('leather',[[0,'#efa661'],[.06,'#815039'],[.18,'#583236'],[.4,'#35242d'],[.78,'#18192b'],[.94,'#392331'],[1,'#161323']])
const weave=grad('wicker',[[0,'#f9a842'],[.12,'#ffca71'],[.19,'#d48742'],[.42,'#a65835'],[.65,'#774036'],[.91,'#492836'],[1,'#2b2030']],horizontal)
const brass=grad('brass',[[0,'#9d4e27'],[.28,'#ffd796'],[.49,'#d7833e'],[.64,'#764036'],[.95,'#261e32']],horizontal)
const gateSun=grad('gate-sun',[[0,'#9d4627'],[.08,'#fbaf52'],[.18,'#ffcf7a'],[.85,'#c57941'],[1,'#612f29']],horizontal)
const inner=grad('inner',[[0,'#713738'],[.2,'#392232'],[.72,'#181426'],[.94,'#110e20']])
const steel=grad('metal',[[0,'#352435'],[.16,'#ffca81'],[.29,'#a95730'],[.45,'#493344'],[.83,'#271e2b'],[1,'#74828a']],horizontal)
const floor=grad('deck',[[0,'#241523'],[.6,'#ab5432'],[1,'#f3a859']])
const pole=grad('pole',[[0,'#eba761'],[.18,'#965137'],[.54,'#432334'],[.67,'#2a1a27'],[.88,'#211829'],[1,'#582937']],horizontal)
define('<pattern id="willow" patternUnits="userSpaceOnUse" width="8" height="5">'+
 path('M0 0H8V1H0ZM0 3H8V3.6H0ZM3 0H4V3H3ZM7 3H8V5H7Z','#270f26',.56)+
 path('M.3 1.2H3L3.4 2.2H0ZM4 3.5H7L7 4.2H4Z','#ffe593',.67)+'</pattern>')
function pad(d,w=11){
 return line(d,'#221b28',w+1,1,'stroke-linecap="round"')+
 line(d,'#683434',w*.59,1,'transform="translate(0 -2)" stroke-linecap="round"')+
 line(d,'#ffbc69',1.5,.8,'transform="translate(0 -5)"')
}
function strap(x,y,h){
 return rect(x-5,y,10,h,'#271926',1,1)+rect(x-4,y,1,h,'#c47c41',.72)+
 rect(x-5,y+10,10,8,'none',1,1).replace('fill="none"','fill="none" stroke="#e2a960" stroke-width="1.3"')+
 rect(x-1,y+7,2,9,brass)+oval(x,y+26,1.1,1.1,'#ecae63')
}
function hull(id,open,fixed=true){
 const rim='M-93 744Q-69 757 0 756Q73 757 93 744'
 const base='M-86 819Q-55 830 0 829Q66 830 87 819'
 const d=rim+'L87 819Q66 830 0 829Q-55 830 -86 819Z'
 const cut=open?clip(id+'-entry','M-110 720H-26V860H-110ZM46 720H120V860H46Z'):''
 const skin=path(d,weave)+path(d,ref('willow'),.8)+
 line('M-87 809Q-27 824 88 810','#e59a4f',2,.53)+
 pad(base,10)+pad(rim,13)+line('M-92 743Q-77 754 -32 755','#ffb860',3,.62)+
 strap(-67,746,80)+strap(66,747,80)+
 (open?'':strap(-26,751,81)+strap(35,751,80))+
 path('M-53 776q5 -4 15 -2v7q-8 4 -15 -1ZM49 775l10 -1v7l-10 1Z','#2c1623')+
 line('M-53 775l14 -1M48 775l11 -2','#fdb75f',1.3)
 let gate=''
 if(open&&fixed){
   const door='M-26 753L-82 778L-81 854L-26 830Z'
   gate=path('M-81 777L-90 774V851L-80 855Z','#612733')+
    path(door,gateSun)+path(door,ref('willow'),.86)+
    pad('M-26 756L-83 777',11)+pad('M-27 827L-81 853',9)+
    rect(-88,773,10,82,pole,1,3)+rect(-31,751,8,82,leather,1,3)+
    line('M-69 778L-68 848M-39 762L-38 834','#692f26',3)+
    rect(-92,790,12,14,brass,1,2)+rect(-95,794,7,6,'#321f24')+
    line('M-88 779L-88 846M-77 770L-28 748','#ffe49c',2)+
    many(2,j=>rect(-35,765+j*46,12,6,brass,1,1)+rect(-33,763+j*46,4,10,'#331e2a'))
 }
 return g(id+'-front',skin,'',cut)+(open?rect(43,751,7,78,pole,1,2)+rect(42,779,9,9,brass)+g(id+'-gate',gate):'')
}
function inside(open){
 const shell='M-94 742C-90 717 88 717 94 742L86 819Q0 840 -86 819Z'
 const yoke='M-94 741C-90 715 88 715 94 741'
 return path(shell,inner)+path(shell,ref('willow'),.21)+
 path('M-62 755Q-36 745 29 742L23 762L42 760L38 778L20 783L4 795Z','#d9803a',.19)+
 (open?path('M-42 746L48 735L30 782L53 804H-37Z',grad('window-light',[[0,'#ffc46b',.05],[.62,'#ff9e38',.6],[1,'#ffe598']])):'')+
 oval(1,809,83,18,floor)+path('M-27 786L40 778L49 812L23 826H-23Z','#ffc464',open?.88:.2)+
 path('M6 819L45 795V820L25 828H-19Z','#ffc471',.66)+
 line('M-15 827L-3 793M8 826L14 793M31 827L30 794','#2a1623',1.2,.7)+
 pad(yoke,12)+pad('M-85 819Q0 842 85 819',10)
}
function burner(){
 let p=''
 for(const x of [-1,1]){

  p+=line('M'+pt(54*x,638)+'L'+pt(74*x,741),'#251628',5)+
    line('M'+pt(54*x-2,638)+'L'+pt(74*x-2,741),'#ffac61',1.15)+
    g('support-'+x,rect(-6,0,12,85,pole,1,3)+rect(-6,6,12,3,'#21172b')+
    rect(-6,76,12,5,brass),'translate('+pt(59*x,665)+') rotate('+(-11*x)+')')
 }
 p+=line('M68 740Q41 700 50 667Q56 647 27 634M-67 725Q-46 700 -53 667Q-57 639 -17 644','#291827',3)+
 rect(-62,637,124,6,'#26182a',1,2)+rect(-62,637,124,1.5,'#eb9951')+
 rect(-34,641,68,4,'#342032')
 for(const x of [-15,15]){
  p+=rect(x-12,623,24,20,steel,1,2)+rect(x-11,643,22,6,'#241927',1,2)+
  many(4,j=>rect(x-12,623+j*3.6,24,1.5,'#291625'))+
  rect(x-11,623,23,1.4,'#ffc96e')+rect(x-5,649,8,4,brass)
 }
 return p
}
function airborne(id){
 return g(id+'-left-wire',line('M-46 601L-77 747','#352635',6))+
    g(id+'-right-wire',line('M46 601L77 747','#352635',6))+line('M-54 651H54','#352635',6)+rect(-25,632,50,23,'#422532')+
    passenger(id+'-pilot',0,797)+passenger(id+'-a',-49,817)+passenger(id+'-b',48,825)+
    path('M-85 742H85L73 827H-73Z','#47303b')+rect(-86,742,172,13,'#2d2032')+
    path('M-85 755H-52L-49 820H-73Z','#d59252')+line('M-44 755V824M41 755V824','#241831',7)+line('M-80 785H79','#efa458',4,.7)

}
export {inside,hull,burner,airborne,brass,steel,pole,leather}

export function gate(progress){
 // A swinging gate foreshortens to an edge before it closes across the opening.
 const w=72*progress, d=24*Math.sqrt(1-progress*progress)
 const face='M0 0L'+pt(w,d)+'v76L0 76Z'
 return g('hinge',path(face,gateSun)+path(face,ref('willow'),.72)+pad('M0 0L'+pt(w,d),11)+
   pad('M0 75L'+pt(w,75+d),10)+rect(w-4,d-5,9,84,pole,1,3)+
   strap(w*.64,d*.64,77)+rect(-4,-5,8,85,pole,1,1),at(-26,755))
}
