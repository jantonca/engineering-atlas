import { path, line, oval, group, move, rng } from './brush.js'

const coats=['#253956','#364f60','#708582','#213240','#6a495a','#455968','#304354','#485544','#495164','#928676','#45627c','#152c41']
const hair=['#1e1f24','#393138','#1b151d','#162435','#bbc3c8','#282733']
const skin=['#b38477','#764d42','#d7a796','#9e7260']
const boot='#0a1a2a'

export function walker(i,pose='cross'){
  const r=rng(789+i*299)
  const fabric=coats[i], face=skin[i%4], locks=hair[i%6]
  const hem=r(-31,-13)
  const running=i===11
  const phone=pose==='tap', back=pose==='turn'
  const sleeve=d=>line(d,boot,9)+line(d,fabric,7.9)+group(line(d,'#cee6ed',2,.32),'translate(-1 -2)')
  let body=path(`M-12 -43Q-10 -53 -1 -54Q14 -52 12 -36L15 ${hem-3}Q4 ${hem+2} -16 ${hem}L-11 -34Z`,fabric)+
    path(`M-11 -41L2 -46L-2 -34L5 ${hem}L-16 ${hem}Z`,boot,.45)+
    line('M-12 -38Q-12 -53 0 -52','#c1d8d9',1.4,.75)
  let head=path('M-5 -50L2 -44L4 -48L10 -48L10 -52L12 -53L10 -55L9 -62L-5 -62Z',face)+
    path('M-8 -49Q-16 -63 -3 -67Q9 -69 11 -58L5 -59L4 -54L0 -54L-2 -48Z',locks)
  if(i%3===1)head+=path('M-10 -59Q-12 -43 -15 -41L-8 -42L-6 -38L3 -47L4 -59Z',locks)
  if(i===5||i===8)head+=oval(-6,-64,5,5,locks)+path('M-8 -66Q-13 -61 -17 -56L-9 -57Z',locks)
  if(back)head+=oval(1,-57,10,10,locks)
  head+=line('M-9 -58Q-7 -68 4 -66','#dce9e7',1.5,.6)+path('M-8 -58Q-7 -67 4 -66L7 -63L-2 -63Z','#a1bbc9',.41)
  if(i%4===0 || i===5)body+=path('M-14 -44L-3 -43L-4 -24L-17 -25Z','#122034')+line('M-15 -42L-4 -43M-14 -35L-6 -36','#7896a2',1.4)
  if(i%4===3 && !running)body+=line('M-13 -19Q-16 -53 -8 -46Q0 -37 -6 -22',boot,2)+path('M-18 -27L-4 -24L-6 -12L-19 -13Z','#61778a')
  const arms = phone?sleeve('M-4 -42Q-1 -25 10 -33L19 -41')+oval(20,-43,3,3,face)+
    group(path('M-4 -6H4V6H-4Z',boot)+path('M-3 -5H3V4H-3Z','#e6ffff'),move(22,-47,1,22)):
    running?sleeve('M-7 -43L-17 -37L-13 -27M9 -41L15 -33L22 -42'):
    back?sleeve('M-9 -44L-15 -27M9 -43L13 -26'):
    sleeve(i%2?'M-6 -42L-9 -30L0 -22M8 -42L15 -29L18 -34':'M-5 -43L-4 -31L6 -28M8 -43L13 -29L15 -25')
  return group(body+group(head,`rotate(${phone?20:i%4*5-7} 0 -53)`)+arms,`rotate(${running?17:r(-4,6)} 0 -27)`)
}

// One complete gait cycle. The planted foot moves back at the walker's ground speed.
export function legs(phase,grade,angle=0){
  let d=''
  for(const side of [0,1]){
    const p=(phase+side*.5)%1
    const lift=p<.5?0:Math.sin((p-.5)*2*Math.PI)
    const x=p<.5?12-48*p:-12*Math.cos((p-.5)*2*Math.PI)
    const rad=angle*Math.PI/180
    const ankle=x*Math.cos(rad)+(side?3:-3), y=x*(grade+Math.sin(rad))-lift*7+(side?1:-1)
    const knee=ankle*.46+lift*8+2
    d+=group(path('M-4 -4L3 -3Q12 -1 9 2L-4 2Z',boot)+line('M-4 2H8','#8ca7b5',1,.62),move(ankle,y,1,lift*34))+
      path(`M-6 -29L${knee-4.2} -15L${ankle-3.8} ${y}l7 1L${knee+4} -14L6 -27Z`,side?'#233648':'#102031')+
      line(`M${ankle-2} ${y-2}L${knee-2} -15`,'#8395aa',1.6,.54)
  }
  return d
}
