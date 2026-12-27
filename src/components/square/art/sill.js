import { path, line, group, oval, move, rng } from './brush.js'

const dark='#081626', rim='#adc7d6'
const rect=(x,y,w,h,c,a)=>path(`M${x} ${y}h${w}v${h}h-${w}Z`,c,a)
const shade=d=>group(d,'','filter="url(#soft)"')

export function ledge(w,h){
  const r=rng(17)
  let d=`<defs><linearGradient id="slate" x1=".24" y1="0" x2=".37" y2="1">
    <stop stop-color="#193349"/><stop offset=".1" stop-color="#91adbb"/>
    <stop offset=".23" stop-color="#617e91"/><stop offset=".79" stop-color="#365369"/>
    <stop offset="1" stop-color="#1a3249"/></linearGradient></defs>`
  d+=rect(0,0,w,h,dark)+rect(0,24,w,h-24,'url(#slate)')+rect(0,2,w,4,'#a9bfcb')+
    rect(0,12,w,9,'#4a6475')+rect(0,12,w,2,rim)+rect(0,24,w,5,'#0e1f31')+
    rect(0,h-24,w,23,'#142939')+rect(0,h-24,w,2,rim,.7)
  for(let i=0;i<460;i++)d+=rect(r(-200,w),r(30,h-24),r(1,250),r(.45,2),r()>.36?'#dae9ee':dark,r(.02,.105))
  for(const x of [w*.075,w*.85])d+=path(`M${x} 29l-145 ${h}-85 0l150 -${h}`,dark,.21)
  for(let i=0;i<80;i++){
    const x=r(0,w),y=r(30,h*.46),k=r(.3,1.5)
    d+=group(oval(2,2,5,2,dark,.48)+oval(0,0,5,2,'#b5d5e2',.63)+oval(-1,-1,2,1,'white',.78),move(x,y,k))
  }
  return d
}

// Painted separately so the receiver can move against its own shadow.
export function handset(lit){
  const shell='M-141 -57Q-139 -69 -116 -69H115Q139 -69 142 -54L163 46Q166 65 142 66H-144Q-169 65 -163 45Z'
  const screen='M-132 -54Q-129 -63 -115 -63H112Q130 -63 132 -51L152 44Q155 58 138 58H-138Q-157 58 -153 44Z'
  let d=shade(group(path(shell,'#020e18',.95),move(-9,18)))+
    group(path(shell,dark),move(0,13))+group(path(shell,'#658397'),move(0,10))+
    rect(-105,67,53,6,dark)+rect(48,67,27,6,dark)+path(shell,'#0a1827')+line(shell,rim,2.4)+
    path(screen,lit?'#a7fbf5':'#102335')+line(screen,'#06111f',2)
  d+=path('M-129 -55Q-127 -62 -108 -62H62L-73 57H-137Q-154 58 -151 44Z','#f6ffff',lit?.22:.085)+
    path('M-31 57L95 -62H113L-14 57Z','white',.055)+
    line('M-125 -17l-4 34','#030913',6)+oval(-123,-31,4,4,dark)+oval(-124,-32,1.6,1.6,'#688b9d')
  if(lit){
    const icon=path('M-16 -23L-6 -14Q-3 -11 -10 -4Q-6 6 4 10Q12 2 15 6L24 16Q21 24 11 24Q-19 16 -24 -11Q-24 -19 -16 -23Z','#0d3b4d')+
      line('M0 -14Q12 -14 13 -1M1 -24Q23 -23 23 -2','#0d3b4d',4)
    d+=group(icon,move(-83,-2,1.06))+line('M-178 -32Q-201 -5 -184 24M-193 -42Q-224 -9 -199 36M174 -29Q197 -8 184 20M191 -39Q222 -7 201 33','#e7ffff',5)
  }
  return group(d,'rotate(-6)')
}

export function tray(){
  let d=shade(path('M-191 -33L159 -64L211 65L-160 92Z',dark,.89))+
    path('M-188 -74H157L195 43L-164 59Z','#243e54')+
    path('M-188 -74H157V-40H-183Z','#112538')+line('M-188 -74H157L195 43',rim,3)
  for(let y=-36;y<52;y+=6)d+=line(`M-166 ${y}H177`,'#688499',1,.46)
  for(let i=0;i<3;i++)d+=group(path('M-141 -31H134L153 48H-126Z','#91aebb')+line('M-125 47H154',dark,1.6),move(i*4-6,-i*3,1,i*2-1))
  return group(d,'rotate(4)')
}
export function lip(){
  return group(path('M-188 -74L-167 24H-68L-42 40H70L94 24H188L157 -74L197 26V64L-167 66Z','#102439')+
    line('M-188 -74L-167 24H-68L-42 40H70L94 24H188L157 -74','#91adbe',3)+
    line('M-164 62H194','#446177',4)+rect(-146,35,54,6,'#668494')+rect(-146,45,33,4,'#45627b'),'rotate(4)')
}
export function ticket(){
  let d=shade(path('M-142 -52L126 -45L165 54L-120 57Z',dark,.87))+
    path('M-146 -73L114 -66L136 -49L163 42L-119 43Z','#e7f1ef')+
    path('M114 -66L136 -49L116 -46Z','#9fbabe')+
    line('M-112 -49H-25','#23485d',9)+line('M-110 -28H35M-108 -15H18M-104 3H64','#728a96',4)
  d+=group(oval(0,0,22,19,'#255567')+line('M-12 0l9 8L12 -9','#eefcff',5),move(93,-14))
  return group(d,'rotate(2)')
}

export function glass(w,h){
  const r=rng(55)
  let d=''
  for(const x of [0,w-13])d+=rect(x,0,13,h,'#101e2f')+rect(x+5,0,4,h,'#627f91')
  for(let i=0;i<84;i++){
    const x=r()>.5?r(14,35):w-r(14,35),y=r(0,h)
    const k=r(.3,1.4)
    d+=group(oval(0,2,4,7,dark,.4)+oval(0,0,4,6,'#c4e0e6',.53)+oval(-1,-2,1.6,2,'white',.85),move(x,y,k))
  }
  return d
}
