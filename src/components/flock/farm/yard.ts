import {tau,mix} from '../math.ts'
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
export function yard(c:Surface,m:Moment,scale:number,front=false){
  const {dot,line,glow,poly}=brushes(c)
  c.lineCap='round'
  const steel='#172534',white='#fff9d9'
  function door({x,y,gap,heading}:typeof far,id:Gate,back=false,second=false){
    const flip=second?-1:1,dx=Math.cos(heading)*flip,dy=-Math.sin(heading)*flip
    const a=id===m.request?m.arm*(id===2?Math.PI*.501:1.84):0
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
    if(lit||ask&&Math.sin(m.p*42)>0){
      glow(lamp,.66,'#ffae17');dot(lamp,.147,'#ff8600');dot(lamp,.086,'#fff785')
    }else dot(lamp,.105,'#656473')
    const [u,v]=rail(0,1.16)
    const r=Math.max(.235,8.1/scale)
    c.fillStyle=steel;c.fillRect(u-r,v-r,r*2,r*2)
    c.save();c.translate(u,v);c.scale(r/20,r/20)
    c.font='bold 34px sans-serif';c.textAlign='center';c.fillStyle=white
    c.fillText(String(id),0,12);c.restore()
    if(m.job==='help'&&!back){
      const [a,b]=P(x-dx*(gap+.18),y-dy*(gap+.18),1.08)
      const selected=m.found.includes(id)&&m.p>.35
      line([a,b+.8],[a,b-.49],.067,'#62452f')
      if(selected)glow([a,b],1.27,'#fff09d')
      c.fillStyle=selected?white:'#e2d3b2';c.fillRect(a-.27,b-.48,.54,.68)
      for(let j=0;j<4;j++)line([a-.18,b-.36+j*.13],[a+.11,b-.36+j*.13],.04,steel)
    }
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
  const stop=m.rights[m.request-1]!=='allowed'
  if(m.pulse>0&&(m.pulse<1||stop)){
    const pts=wires[m.request-1].map(([x,y],j)=>P(x,y,j===0?1:.67))
    if(stop){
      const [x,y]=pts[0]
      pts.splice(0,pts.length,[x+.41,y-1.35],[x+.41,y],[x,y])
    }
    const lengths=pts.slice(1).map(([x,y],i)=>Math.hypot(x-pts[i][0],y-pts[i][1]))
    let d=Math.max(0,(m.pulse-.17)/.83)*lengths.reduce((a,b)=>a+b,0)
    const color=stop&&m.rights[m.request-1]==='off'?'#ff4422':'#ffbd2d'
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
