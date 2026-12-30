import {brushes} from './yard.ts'
import {project as P,box} from './map.ts'
import {type Stop,through} from './stop.ts'
import {lateCall} from './stopView.ts'
import {hold} from './passage.ts'
import {ease,mix} from '../math.ts'
import {fieldwork,herd,wash,type Surface,type FarmArt} from './fieldwork.ts'
import type {View} from './view.ts'
import type {Point} from '../field.ts'

export function shower(c:Surface,art:FarmArt){
  const draw=fieldwork(c,art)
  const {line,glow,dot,poly}=brushes(c)
  return (state:Stop,v:View)=>{
    const {p,i,q,travel,rain,arm,farArm,signal,home,split}=state
    const sun=home?ease(.54,.825,p):0
    const time=(id:number)=>i===0&&id===59?travel**2.18:i===2?id<through?1:hold:split&&id>=through?Math.min(hold,travel):travel
    const shake=home?ease(.737,.84,p)*(1-ease(.94,1,p)):0
    const sheep=herd((home?art.back:art.out)[1],p,travel,time,i===3&&state.jammed?ease(.59,.8,q):0,shake)
    if(split)for(const a of sheep){
      // The path beside the box stays free for the farmer.
      if(a.id>=through)a.X+=.99*ease(-2.3,-5,a.X)*ease(-5,-3,a.Y)
    }
    const leader=sheep.find(a=>!a.id)!
    if(split&&time(0)>.42){
      leader.face*=1-ease(.42,.66,time(0))
      leader.headX=27*leader.fx+15*Math.sin(leader.face)
    }
    const culprit=sheep.find(a=>a.coat===3)!
    const chewing=i===3
    if(chewing){
      // Leave room for the return wire to sag between the gate and the barn.
      const [x,y]=P(-2.82,-4.66)
      for(const a of sheep){
        if(a===culprit)continue
        if(a.id===4||a.id===6||a.id===8){
          const [u,v]=a.id===4?P(3.32,-4.22):a.id===6?P(3.08,-3.12):P(2.31,-4.13)
          a.X=u;a.Y=v
        }
      }
      Object.assign(culprit,{X:x,Y:y,face:-1.43,theta:-1.52,fx:-1,fy:.05,
        headX:-42,headY:-33+2*Math.cos(54*q),down:.76,eat:0})
      sheep.sort((a,b)=>a.Y-b.Y)
    }
    function before(){
      // Cold wet asphalt, with reflected streaks of sky.
      for(let j=0;j<86;j++){
        const x=(j*8.137%27)-13,y=-14.35+(j*2.428%4.65)
        line(P(x,y),P(x+.13+.53*Math.sin(j*3),y),.032,'#c7faf556')
      }
      if(i<3&&p>.199||i===2){
        const x=6.47+11*(1-ease(.198,.476,i===2?1:p)),y=-11.89
        const [u,b]=P(x-1.94,y+.82,.81)
        c.save();c.translate(u,b);c.transform(1,-.117,0,1,0,0)
        dot([2.2,.42],2.46,'#0b183990',.54)
        c.drawImage(art.motorist,0,0,589,343,-.25,-2.016,4.91,2.858)
        glow([0,-.09],.42,'#fff694')
        c.restore()
      }
      if(chewing){
        const snap=ease(.27,.43,q)
        const joint:Point=[culprit.X-.61,culprit.Y-.136]
        const end:Point=[joint[0]-.31*snap,joint[1]+.49*snap]
        const slack:Point=[joint[0]-.48,joint[1]+.92]
        const wire=(a:Point,b:Point)=>{
          line(a,b,.071,'#191825')
          line([a[0],a[1]-.02],[b[0],b[1]-.02],.021,'#efcd84')
        }
        wire(P(-3.92,-9,.99),joint)
        wire(P(-5.5,-2.64,1.3),slack)
        wire(slack,end)
        if(snap){
          for(const d of [-1,1])line(end,[end[0]+d*.062,end[1]-.087],.023,'#ffaf53')
        }
        if(q>.265&&q<.48){
          glow(joint,.32,'#fff7a6')
          for(let j=0;j<5;j++)line(joint,[joint[0]+.25*Math.cos(j*4),joint[1]+.25*Math.sin(j*4)],.021,'#fff6ad')
        }
      }
    }
    function after(){
      if(i===1&&signal>0&&signal<1){
        const start=P(4.55,-7.93,1.44),a=P(4.51,-9,.67),b=P(-3.9,-9,.67)
        const tip:Point=[mix(a[0],b[0],signal),mix(a[1],b[1],signal)]
        line(start,a,.055,'#ffee9a');line(a,tip,.096,'#ffe989')
        glow(tip,.94,'#ffcd42');dot(tip,.127,'#fffceb')
      }
      if(i===2&&p<.556){
        const [a,b]=P(...box,1.31)
        const wire=lateCall(p),{tip}=wire
        for(const [from,to] of [[wire.a,wire.b],[wire.b,wire.end]]){
          line(from,to,.087,'#242437');line(from,to,.032,'#8a867b')
        }
        if(p<.475){
          if(p<=.32)line([wire.a[0],Math.max(wire.a[1],tip[1]-.41)],tip,.055,'#ffc341')
          glow(tip,.52,'#ffb643');dot(tip,.105,'#fff8be')
          if(p>.303&&p<.36)for(let j=0;j<7;j++)line([a+.41,b],[a+.65+.34*Math.cos(j),b+.59*Math.sin(j)],.025,'#fff6ac')
        }
        if(state.blocked){
          const x=a+.45
          poly([[x-.12,b-.12],[x+.12,b-.12],[x+.12,b+.12],[x-.12,b+.12]],'#233d43')
          for(const d of [-1,1])line([x-.07,b-.07*d],[x+.07,b+.07*d],.037,'#ffdda2')
        }
      }
    }
    draw(v,{sheep,before,after,gates:{arm,farArm,p,request:2,barnOpen:0,pulse:0,
      rights:['allowed',i===2?'off':'allowed','off','off']}})
    const {left,top,width,height}=v
    const edge=c.createLinearGradient(left,top,left+width*.21,top+height)
    edge.addColorStop(0,'#fff2bd33');edge.addColorStop(.39,'#2d527442');edge.addColorStop(1,'#11294870')
    c.save();c.globalAlpha=1-sun
    c.fillStyle=edge;c.fillRect(left,top,width,height)
    c.globalAlpha=.66*rain
    for(let j=0;j<228;j++){
      const x=left+width*((j*.7831+2-p*.84)%1)
      const y=top+height*((j*.4591+3*p)%1)
      line([x,y],[x-.104,y+.22+(j%5)*.037],.016,'#d8f6ff9a')
    }
    c.restore()
    if(sun){
      c.save();c.globalAlpha=sun
      const light=c.createLinearGradient(left,top,left+width,top+height)
      light.addColorStop(0,'#ffdb71aa');light.addColorStop(.55,'#fff3931d');light.addColorStop(1,'#80466b38')
      c.fillStyle=light;c.fillRect(left,top,width,height)
      c.globalAlpha=shake
      for(const a of sheep){
        if(a.id%3===1)continue
        for(let j=0;j<6;j++){
          const t=(p*17+a.id*.47+j*.37)%1
          const x=a.X+(j%2?-1:1)*(.21+.73*t),y=a.Y-.62-.79*Math.sin(2.72*t+j*.114)
          dot([x+.014,y+.038],.026,'#528eaa85')
          dot([x,y],.029,'#fffce7',.043)
          if(j===1)line([x-.059,y],[x+.059,y],.015,'#fff8cb')
        }
      }
      c.restore()
    }
    wash(c,v,state.flash)
  }
}
