import { g,path,line,oval,rect,grad,many,pt,at,wash,lamp,blur } from './brush.js'

export function hut(){
 const pine=grad('pine',[[0,'#472d34'],[.3,'#9a5230'],[1,'#4a2b36']])
 const panes=many(4,i=>rect(2+i*12,-56,10,23,i===1?'#fffaad':'#ffb64b')+rect(2+i*12,-50,10,1.6,'#69332a'))
 return path('M-77 -5L66 -7L191 22L113 18L132 26Z','#203049',.44)+
  rect(-72,-70,142,70,pine)+path('M-72 0V-70L-41 -99L-12 -68V0Z','#e5a357')+
  many(10,i=>line('M-71 '+(-i*6.5-3)+'h141','#512c29',1.6,.68))+
  rect(-60,-56,34,56,'#392234')+rect(-56,-52,27,51,'#72412c')+
  rect(-51,-49,18,22,'#ffc970')+line('M-42 -49v22M-52 -39h18','#482733',2)+
  oval(-34,-20,2,2,'#ffdd79')+rect(-3,-60,55,31,'#3c2331')+panes+
  rect(-6,-32,62,4,'#eea861')+path('M-82 -63L-40 -106H35L82 -65H-11L-40 -95Z','#292338')+
  path('M-42 -106H41L82 -68H-9Z','#425063')+
  many(8,i=>line('M'+pt(-38+i*10,-105)+'l34 36','#262334',2))+
  line('M-81 -64L-42 -106H42M-73 -66V-2','#ffe296',3)+
  rect(34,-111,14,23,'#3c2332')+rect(34,-111,4,19,'#e6944a')+
  rect(32,-114,19,5,'#312434')+rect(-78,-4,153,5,'#302237')+
  rect(-67,-1,47,7,'#573231')+rect(-71,5,56,5,'#3a2833')+
  line('M-71 4H-21M-66 0H-23','#ffbd62',1.8)+oval(21,-44,49,36,lamp,.42)
}

export function marks(){
 const trail=many(9,i=>{
   const x=7+i*22,y=-56+6*i+Math.cos(i*Math.PI)*4
   return g('boot'+i,path('M-12 -2L-7 -3V3H-12ZM-4 -3Q16 -4 11 1L-4 3Z','#24354a',.74)+
    line('M-4 3L9 1M-12 3H-9','#ffde93',1.1,.67),at(x,y)+' rotate(14)')
 })
 const scuff='M-12 -76q140 61 224 11t-14 -5q-52 8 -10 26'
 return trail+line(scuff,'#1f3043',3,.62)+line(scuff,'#edbf75',1,.81,'transform="translate(0 2)"')
}

export function shadow(){
 return g('cast',oval(2,-1,116,13,'#11182d',.87)+oval(5,1,96,8,'#101324')+
  path('M-93 -3L89 -7L450 168H207Z',grad('long',[[0,'#142036',.92],[1,'#122138',0]])),'',blur(3))
}

export function fire(){
 return oval(-3,-27,105,90,lamp,.97)+
 path('M-21 6 Q-8 -17 -22 -56Q6 -29 12 -59Q21 -49 15 -31L22 -45L17 -2Z',grad('heat',[[0,'#ff842d',0],[.69,'#ff9626'],[.96,'#ffffcb']]))+
 path('M-20 0Q-23 -6 -20 -17Q-16 -11 -16 -21Q-9 -9 -9 0M9 0Q8 -8 13 -15Q15 -8 16 -18Q24 -9 20 0','#fffcd0')
}

export function mist(){
 const fog=wash('mist',[[0,'#ffefda',.56],[1,'#fff6e3',0]])
 return many(8,i=>oval((i-4)*52,Math.sin(2*i)*11,174,21+i,fog,.6))
}

export function sunrise(){
 return oval(0,0,297,222,wash('halo',[[0,'#fffde5'],[.14,'#fff8ba',.77],[.59,'#ffbc69',.23],[1,'#ff865c',0]]))+
 oval(0,0,25,25,'#fffeed')
}
