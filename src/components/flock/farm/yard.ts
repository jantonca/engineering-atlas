import {tau,mix,ease,clamp} from '../math.ts'
import {project as P,crossings,wires,far,barn} from './map.ts'
import {ids,type Gate,type Moment} from './rules.ts'
import type {Point} from '../field.ts'

type Surface=CanvasRenderingContext2D
export function brushes(c:Surface){
  function line(a:Point,b:Point,w:number,color:string){
    c.beginPath();c.moveTo(...a);c.lineTo(...b)
    c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  function poly(points:Point[],color:string|CanvasGradient){
    c.beginPath()
    for(const p of points)c.lineTo(...p)
    c.fillStyle=color;c.fill()
  }
  function dot([x,y]:Point,r:number,color:string|CanvasGradient,h=r){
    c.beginPath();c.ellipse(x,y,r,h,0,0,tau)
    c.fillStyle=color;c.fill()
  }
  function glow(p:Point,r:number,color:string){
    const g=c.createRadialGradient(...p,0,...p,r)
    g.addColorStop(0,color);g.addColorStop(1,color+'00');dot(p,r,g)
  }
  return {dot,line,poly,glow}
}
export type Yard=Pick<Moment,'p'|'arm'|'rights'|'barnOpen'|'pulse'> & {request:Gate,farArm?:number,lampOn?:boolean}
export function yard(c:Surface,m:Moment|Yard,scale:number,front=false){
  const {dot,line,glow,poly}=brushes(c)
  c.lineCap='round'
  const steel='#172534',white='#fff9d9'
  function door({x,y,gap,heading}:typeof far,id:Gate,back=false,second=false){
    const flip=second?-1:1,dx=Math.cos(heading)*flip,dy=-Math.sin(heading)*flip
    const a=id===m.request?(back&&'farArm' in m?m.farArm??m.arm:m.arm)*(id===2?Math.PI*.501:1.84):0
    const t=back?1:-1
    const leaf=id===2?1:2
    const rail=(l:number,z:number)=>P(x+dx*gap*(1-l*leaf*Math.cos(a))+Math.sin(heading)*gap*l*leaf*Math.sin(a)*(id===2?t:1),
      y+dy*gap*(1-l*leaf*Math.cos(a))+Math.cos(heading)*gap*l*leaf*Math.sin(a)*(id===2?t:1),z)
    const right=m.rights[id-1],lit=right==='allowed',ask=right==='ask'&&m.request===id
    const orange=lit||ask?'#ff530c':'#756860'
    function bar(A:Point,B:Point,w:number){
      line(A,B,w+.055,'#5d3227')
      line(A,B,w,orange)
      line([A[0],A[1]-w*.36],[B[0],B[1]-w*.36],.026,lit?'#ffde77':'#d4c9a8')
    }
    for(const s of [0,.5,1])bar(rail(s,.11),rail(s,1.36),.094)
    bar(rail(0,.13),rail(1,1.32),.067)
    for(const z of [.13,.56,.91,1.34])bar(rail(0,z),rail(1,z),.086)
    if(second)return
    if(id===2)door({x,y,gap,heading},id,back,true)
    const base=rail(0,1.64),tip=rail(.48,1.49)
    const joint:Point=[base[0]-.24,base[1]+.28]
    line(rail(0,0),base,.216,steel);line(rail(.48,1.25),tip,.095,steel)
    line(joint,tip,.132,steel);line(joint,tip,.065,white)
    const piston:Point=[mix(joint[0],tip[0],.5),mix(joint[1],tip[1],.5)]
    line(joint,piston,.211,steel);line(joint,piston,.114,'#82949f')
    for(const p of [joint,tip]){dot(p,.1,steel);dot(p,.056,white)}
    const lamp=rail(0,2.05)
    line(base,lamp,.244,steel)
    dot(lamp,.18,steel)
    const blink='lampOn' in m?m.lampOn:Math.sin(m.p*42)>0
    if(lit||ask&&blink){
      glow(lamp,.66,'#ffae17');dot(lamp,.147,'#ff8600');dot(lamp,.086,'#fff785')
    }else dot(lamp,.105,'#656473')
    const [u,v]=rail(0,1.16)
    const r=Math.max(.235,8.1/scale)
    c.fillStyle=steel;c.fillRect(u-r,v-r,r*2,r*2)
    c.save();c.translate(u,v);c.scale(r/20,r/20)
    c.font='bold 34px sans-serif';c.textAlign='center';c.fillStyle=white
    c.fillText(String(id),0,12);c.restore()
  }
  if(front){door(crossings[3],4);return}
  for(const id of ids)if(id!==4||m.arm>0&&m.request===4)door(crossings[id-1],id)
  door(far,2,true)
  if(m.barnOpen<1)for(const sign of [-1,1]){
    const [x,y]=barn
    const a=x+sign*(.035+1.89*m.barnOpen),b=a+(1-m.barnOpen)*1.88*sign
    const points=[P(a,y,.03),P(a,y,2.52),P(b,y,2.52),P(b,y,.03)]
    poly(points,'#8b362b')
    for(let i=0;i<4;i++)line(points[i],points[(i+1)%4],.09,'#ffde9a')
    line(points[1],points[3],.09,'#f9bf86')
  }
  if(!('job' in m))return
  if(m.job==='help'){fieldNotes(c,m,scale);return}
  if(m.scene==='limits'&&m.i===2&&m.request===4||m.scene==='note'&&m.i===4&&m.p>=.2&&m.p<.554){
    cabinet(c,m)
    return
  }
  const stop=m.rights[m.request-1]!=='allowed'
  if(m.pulse>0&&m.pulse<1&&!stop){
    const pts=wires[m.request-1].map(([x,y],j)=>P(x,y,j===0?1:.67))
    const lengths=pts.slice(1).map(([x,y],i)=>Math.hypot(x-pts[i][0],y-pts[i][1]))
    let d=Math.max(0,(m.pulse-.17)/.83)*lengths.reduce((a,b)=>a+b,0)
    const color='#ffbd2d'
    for(let i=0;i<lengths.length;i++){
      const a=pts[i],b=pts[i+1],w=Math.min(1,d/lengths[i])
      const target:Point=[mix(a[0],b[0],w),mix(a[1],b[1],w)]
      line(a,target,.116,color)
      if(w<1||i===lengths.length-1){
        glow(target,.99,color);dot(target,.136,white)
        break
      }
      d-=lengths[i]
    }
  }
}
// The left-hand lid carries the farmer’s record. The four mechanical
// toggles remain readable when the lamp is out.
function cabinet(c:Surface,m:Moment){
  const {line,poly,dot,glow}=brushes(c)
  const origin=P(-6.1,-2.61,1.7)
  c.save();c.translate(...origin);c.transform(1,-.119,0,1,0,0)
  function rect(x:number,y:number,w:number,h:number,col:string){
    c.fillStyle=col;c.fillRect(x,y,w,h)
  }
  const steel='#243441',cream='#ffefc5'
  const open=m.scene==='note'?ease(.196,.272,m.p):1
  rect(-.13,-.22,1.47,1.52,'#39293877')
  rect(-.16,-.28,1.41,1.51,steel)
  rect(-.14,-.25,1.36,1.44,'#b8c3b8')
  rect(-.07,-.19,1.21,1.28,'#48596a')
  rect(-.04,-.12,1.15,1.18,'#2b3d49')
  for(const id of ids){
    const x=(id-1)*.276+.119,on=m.rights[id-1]==='allowed'
    rect(x-.116,.063,.235,.699,'#111f2c')
    rect(x-.108,.07,.214,.64,'#677080')
    rect(x-.106,.07,.212,.224,cream)
    c.save();c.translate(x,.248);c.scale(.006,.006)
    c.fillStyle=steel;c.font='bold 30px sans-serif';c.textAlign='center';c.fillText(String(id),0,0);c.restore()
    rect(x-.082,.321,.164,.35,'#1b2334')
    const end=on?.34:.661
    line([x,.497],[x-.02,end],.087,cream)
    line([x-.09,end],[x+.063,end],.097,on?'#f8b843':'#bbcbd2')
    line([x-.09,end-.03],[x+.063,end-.03],.017,'#ffffec')
    dot([x,.889],.068,steel);dot([x,.882],.044,on?'#ffcb48':'#a4aaa4')
  }
  for(const x of [-.1,1.176])for(const y of [-.21,1.14])dot([x,y],.022,steel)
  const w=1.37*Math.cos(Math.PI*open)
  poly([[-.15,-.26],[-.15+w,-.24],[-.15+w,1.27],[-.15,1.2]],steel)
  rect(-.15,-.22,w*.973,1.39,'#8c9da6')
  rect(-.15+w*.048,-.164,w*.871,1.282,'#bcc6bf')
  for(const y of [.04,.86])rect(-.19,y,.073,.146,cream)
  if(m.scene==='limits'){
    const wire:Point[]=[[2.92,-.87],[1.69,-.87],[1.69,.87],[1.26,.87],[.947,.87]]
    const pulse=m.pulse*4
    for(let j=0;j<4;j++){
      const a=wire[j],b=wire[j+1]
      line(a,b,.082,steel)
      line(a,b,.039,'#748693')
      const t=clamp(pulse-j)
      if(!t)continue
      const tip:Point=[mix(a[0],b[0],t),mix(a[1],b[1],t)]
      line(a,tip,.041,'#ffe59b')
      if(t<1||j===3){
        glow(tip,.2,'#ff8b22')
        dot(tip,.055,'#ffdd62')
        dot(tip,.028,'#ffffde')
      }
    }
  }
  c.restore()
}
function fieldNotes(c:Surface,m:Moment,scale:number){
  const {line,dot,glow}=brushes(c)
  const locations:Point[]=[[-13.15,-1.05],[7.22,-8.68],[11.6,5.33],[-5.64,10.07]]
  const size=Math.max(1,34/scale)
  const phone=P(-10.6,1.82,1.48),destination=P(...locations[0],1.1)
  const q=ease(.065,.41,m.p)
  if(q){
    const pulse:Point=[mix(phone[0],destination[0],q),mix(phone[1],destination[1],q)]
    glow(phone,.58,'#fff8b9');line(phone,pulse,.21,'#ffea739e');line(phone,pulse,.074,'#fffc9c')
    glow(pulse,1.34,'#fff587');dot(pulse,.125,'#fff8ca')
  }
  for(const [i,location] of locations.entries()){
    const pos=P(...location,1.1)
    const turn=i?ease(.1+.03*i,.24+.03*i,m.p):0
    const selected=!i&&m.p>.32
    line(P(...location),pos,.1,'#603923')
    if(selected)glow(pos,2.31*size,'#fff084')
    c.save();c.translate(...pos);c.rotate(-.11)
    c.scale(size*Math.cos(Math.PI*turn),size)
    c.fillStyle='#2e1c2a77';c.fillRect(-.84,-.53,1.82,1.28)
    c.fillStyle=turn>.5?'#d7ba90':'#fff9d8';c.fillRect(-.92,-.63,1.84,1.26)
    if(turn<.5){
      for(let j=0;j<4;j++)line([-.68,-.31+j*.2],[j===3?.15:.57,-.31+j*.2],.062,j?'#977657':'#5c3629')
    }else if(i!==2){
      line([-.68,-.34],[.68,.34],.058,'#ac845f')
      line([.68,-.34],[-.68,.34],.058,'#ac845f')
    }
    dot([0,-.55],.068,'#7c332a')
    c.restore()
  }
}
