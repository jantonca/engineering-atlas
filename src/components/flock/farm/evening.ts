import {project as P,breach,barn} from './map.ts'
import {brushes} from './yard.ts'
import {ease} from '../math.ts'
import type {Point} from '../field.ts'
import type {Moment} from './rules.ts'
import type {View} from './view.ts'

type Surface=CanvasRenderingContext2D
export function cameras(c:Surface,m:Moment){
  const {line,dot,glow,poly}=brushes(c)
  const masts:Point[]=[[4.9,-17],[-4.46,1.96],[-17.9,-1.1],[4.2,9],[7.35,18.9]]
  const targets:Point[]=[[0,-17],barn,[-14,2],breach,[10,18.6]]
  for(const [i,[x,y]] of masts.entries()){
    const base=P(x,y),head=P(x,y,2.95)
    const [u,v]=head
    line(base,[base[0]+3,base[1]+.94],.075,'#0b203171')
    line(base,head,.1,'#282638')
    line([u-.03,base[1]],[u-.03,v],.03,'#9b998e')
    const sign=i===0||i===1?-1:1
    line(head,[u+sign*.3,v],.125,'#182531')
    line([u-.12,v-.08],[u+.24,v-.08],.24,'#ece1af')
    const lens:Point=[u+sign*.31,v]
    dot(lens,.145,'#182431')
    if(i===m.lens){
      const [a,b]=P(...targets[i])
      const sweep=Math.sin(m.p*12)*.55
      const light=c.createRadialGradient(a,b,0,a,b,3.6)
      light.addColorStop(0,'#fff289d6');light.addColorStop(1,'#ffdd7800')
      dot([a+sweep,b],3.6,light)
      poly([lens,[a+sweep-1,b+1.6],[a+sweep+1,b-1.6]],'#fff5b627')
      dot(lens,.087,'#e0fffc');glow(lens,.45,'#ffffc3')
    }
  }
  // The torn ends and a tuft caught on the splinter.
  const [bx,by]=breach
  line(P(bx-.7,by,.71),P(bx+.18,by+.36),.12,'#563229')
  line(P(bx-.7,by,.78),P(bx+.18,by+.36,.06),.057,'#edca8d')
  line(P(bx+.7,by,.84),P(bx+.31,by+.19,.64),.075,'#633725')
  for(let j=0;j<16;j++){
    const a=P(bx+.41+.18*Math.sin(j*4),by+.17,.72+.17*Math.cos(j*2))
    dot(a,.106,j%2?'#f6d69e':'#fff9dd')
  }
}
export function dusk(c:Surface,m:Moment,v:View){
  const {left,top,width,height}=v
  const g=c.createLinearGradient(left,top,left+width,top+height)
  g.addColorStop(0,'#ff8b2447');g.addColorStop(.51,'#9f435f26');g.addColorStop(1,'#19155296')
  c.fillStyle=g;c.fillRect(left,top,width,height)
  const dark=m.i===0?.16*m.p:m.i===1?.42*m.p:.18
  c.fillStyle='rgba(27,26,74,'+dark+')';c.fillRect(left,top,width,height)
  const {glow,poly,dot}=brushes(c)
  if(m.barnOpen>0){
    c.save();c.globalAlpha=.28*m.barnOpen
    glow(P(...barn,1.6),2.4,'#ffb934');c.restore()
  }
  if(m.i===4){
    const f=1-.68*ease(.77,.83,m.p)
    c.fillStyle='rgba(192,196,210,'+.35*f+')';c.fillRect(left,top,width,height)
    for(let i=0;i<6;i++){
      const a=left+width*(i/6+.13*Math.sin(m.p*6+i))
      const b=top+height*(i%3+.7)/3
      const mist=c.createRadialGradient(a,b,0,a,b,width*.36)
      mist.addColorStop(0,m.p<.79?'#edf2efbf':'#edf2ef45');mist.addColorStop(1,'#d7ddd100')
      dot([a,b],width*.36,mist)
    }
    if(m.p>.78){
      const [a,b]=P(...v.person,1.43)
      const torch:Point=[a-.56,b]
      brushes(c).line([a-.38,b+.03],torch,.15,'#142430')
      const beam=c.createLinearGradient(a,b,a-5,b)
      beam.addColorStop(0,'#fff9b3');beam.addColorStop(1,'#fffbd500')
      const h=ease(.78,.86,m.p)
      poly([torch,[a-5*h-.56,b+1.95*h],[a-5*h-.56,b-.54*h]],beam)
      glow(torch,.38,'#fff7a6')
    }
  }
}
