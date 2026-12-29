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
  // Flattened earth and paired hoof marks continue beyond both torn ends.
  for(let j=0;j<68;j++){
    const y=8.09+j*.065,x=6.56+.21*Math.sin(y*2)+.18*Math.sin(j*15)
    dot(P(x,y),.35+.14*Math.sin(j*7),'#95603b46',.13)
    for(let k=1;k<6;k++)dot(P(x+.39*Math.sin(k*17+j*49),y+.19*Math.sin(k*2.3)),.046,'#7243316e',.029)
    if(j%4===0){
      for(const d of [-1,1])dot(P(x+d*.046,y),.034,'#372928',.063)
    }
  }
  // The torn ends and a tuft caught on the splinter.
  const [bx,by]=breach
  line(P(bx-.7,by,.71),P(bx+.18,by+.36),.12,'#563229')
  line(P(bx-.7,by,.78),P(bx+.18,by+.36,.06),.057,'#edca8d')
  line(P(bx+.7,by,.84),P(bx+.31,by+.19,.64),.075,'#633725')
  for(let j=0;j<16;j++){
    const a=P(bx+.41+.18*Math.sin(j*4),by+.17,.72+.17*Math.cos(j*2))
    for(const tuft of [a,P(bx-.67+.16*Math.cos(j*2),by+.06,.65+.14*Math.sin(j*4))]){
      dot(tuft,.112,j%2?'#d5b385':'#fffcda')
      dot([tuft[0]-.01,tuft[1]-.027],.077,'#fffade')
    }
  }
}
export function dusk(c:Surface,m:Moment,v:View){
  const {left,top,width,height}=v
  const g=c.createLinearGradient(left,top,left+width,top+height)
  g.addColorStop(0,'#ff8b2447');g.addColorStop(.51,'#9f435f26');g.addColorStop(1,'#19155296')
  c.fillStyle=g;c.fillRect(left,top,width,height)
  const dark=m.i===0?.16*m.p:m.i===1?.48*m.p:.18
  c.fillStyle='rgba(27,26,74,'+dark+')';c.fillRect(left,top,width,height)
  const {glow,poly,dot}=brushes(c)
  if(m.barnOpen>0){
    c.save();c.globalAlpha=.28*m.barnOpen
    glow(P(...barn,1.6),2.4,'#ffb934');c.restore()
  }
  if(m.i===1&&m.p>.3){
    const wet=ease(.3,.76,m.p)
    const {line}=brushes(c)
    c.save();c.globalAlpha=wet
    for(let j=0;j<294;j++){
      const x=left+width*((j*.8031+3-.78*m.p)%1)
      const y=top+height*((j*.5723+2.67*m.p)%1)
      line([x,y],[x-.065,y+.161+(j%6)*.026],.015,'#e4f7ff86')
      if(j%7===0)dot([x,y],.068,'#edfaff61',.019)
    }
    c.restore()
  }
  if(m.i!==4)return
  const search=m.p<.796
  if(search&&m.steps<8){
    // In poor light the pale caps and two dark knots suggest a fleece and face.
    const {line}=brushes(c)
    const perches:Point[]=[[5.62,-15],[-6.12,-15.37],[-11.31,-1.89],[5.34,6.12],[-13.42,3.24],[-13.35,7.44],[5.85,10]]
    const [x,y]=P(...perches[m.steps-1])
    dot([x+.4,y],.82,'#16293784',.24)
    if(m.steps%2){
      const across=m.steps!==5
      const link=(t:number,h:number)=>P(perches[m.steps-1][0]+(across?t:0),perches[m.steps-1][1]+(across?0:t),h)
      const span=m.steps===3?1.44:1.72
      for(const a of [0,-span]){
        line(link(a,0),link(a,1.13),.155,'#392e32')
        line(link(a,0),link(a,1.13),.08,'#b48e69')
      }
      for(const h of [.49,.96]){
        line(link(-span,h),link(0,h),.118,'#654536')
        line(link(-span,h+.05),link(0,h+.05),.03,'#ba996c')
      }
      // A pale rain cover catches the light on a dark post.
      line([x,y],[x,y-.98],.24,'#513e39')
      line([x-.075,y],[x-.075,y-.96],.052,'#b29976')
      poly([[x-.43,y-.63],[x-.32,y-1.06],[x+.28,y-1.13],[x+.43,y-.71],[x+.15,y-.56]],'#c4bfa8')
      for(let j=0;j<6;j++)dot([x+.24*Math.cos(j*1.37),y-.899+.088*Math.sin(j*2)],.163,j%2?'#d1ceb8':'#f1e9cf')
      dot([x-.21,y-.69],.132,'#463c39',.179)
      line([x-.21,y-.79],[x-.44,y-.82],.056,'#524541')
    }else{
      for(let j=0;j<18;j++){
        const a=x+.42*Math.cos(j*2.4),b=y-.37+.24*Math.sin(j*2.4)
        dot([a,b],.284,b<y-.36?'#a1a36c':'#434d3f',.246)
        dot([a,b-.056],.185,b<y-.4?'#e1dfbd':'#717b4b',.152)
      }
      dot([x-.6,y-.5],.177,'#3a4039',.213)
      for(let j=0;j<20;j++)line([x-.59+.063*j,y],[x-.77+.076*j,y-.16-.06*Math.cos(j*23)],.024,'#697242')
    }
  }
  c.fillStyle=search?'#bac8d641':'#b9cad52f';c.fillRect(left,top,width,height)
  const haze=(m.p%.104)/.104
  for(let i=0;i<9;i++){
    const a=left+width*(i/9+.25*Math.sin(m.p*31+i))
    const b=top+height*(i%3+.7)/3
    const mist=c.createRadialGradient(a,b,0,a,b,width*.32)
    mist.addColorStop(0,search?'#edf2ef61':'#edf2ef40');mist.addColorStop(1,'#d7ddd100')
    c.save()
    if(search)c.globalAlpha=.32+.68*Math.cos(haze*Math.PI)**2
    dot([a,b],width*.32,mist)
    c.restore()
  }
  if(search){
    const w=m.steps===8?.81:.02+.49*Math.cos(haze*Math.PI)**2
    c.fillStyle='rgba(216,225,228,'+w+')';c.fillRect(left,top,width,height)
  }else{
    const [a,b]=P(...v.person)
    const torch:Point=[a+.857,b-1.047]
    const end:Point=[a+2.21+.23*Math.sin(m.p*46),b+1.27]
    const beam=c.createLinearGradient(...torch,...end)
    beam.addColorStop(0,'#fffada');beam.addColorStop(1,'#fff7a557')
    poly([torch,[end[0]-.69,end[1]+.11],[end[0]+.66,end[1]-.13]],beam)
    dot(end,.7,'#fffaa378',.24);glow(end,.74,'#fff7ac')
    glow(torch,.29,'#fffb9c')
  }
}
