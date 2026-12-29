import {fieldwork,herd,wash,type Surface,type FarmArt} from './fieldwork.ts'
import {farms,local,tilt,valley} from './valley.ts'
import {mistake,type Release} from './release.ts'
import {ease} from '../math.ts'
import {project as P} from './map.ts'
import {brushes} from './yard.ts'
import type {View} from './view.ts'

export function trials(c:Surface,art:FarmArt,land:CanvasImageSource){
  const draw=fieldwork(c,art)
  const {line,glow,dot}=brushes(c)
  // The high camera sees the same tracks. Stamp the lit backs and their
  // long shadows together to keep 1,200 animals affordable.
  const tile=new OffscreenCanvas(50,26),pen=tile.getContext('2d')!
  for(const [x,y,w,h,col] of [[26,16,15,6,'#12263b6c'],[13,13,11,9,'#d7cdb1'],[11,10,10,8,'#fff9db'],[5,15,3,3,'#433336']] as const){
    pen.fillStyle=col;pen.beginPath();pen.ellipse(x,y,w,h,.21,0,Math.PI*2);pen.fill()
  }
  const stamp=tile.transferToImageBitmap()
  return (m:Release,v:View)=>{
    const {i,p,real}=m,{left,top,width,height}=v
    if(i===0||i===2||real){
      const sheep=herd(art.out[0],p,m.trials[0].travel,undefined,i===2?ease(.256,.63,p):0)
      draw(v,{sheep,gates:{request:1,arm:i===0?ease(.029,.118,p):0,barnOpen:0,pulse:0,p,rights:['allowed','off','off',real?'off':'allowed']},light:real?1:0})
      if(real){
        const [a,b]=P(-5.49,-2.6,1.23)
        line([a-.24,b+.09],[a+.18,b+.036],.21,'#112633')
        dot([a-.22,b+.08],.053,'#a5b4a7')
        dot([a+.13,b+.045],.065,'#ffd16a')
        const swing=ease(.798,.887,p)
        const tip:[number,number]=[a-.24+.37*swing,b-.16-.041*swing]
        line([a-.04,b+.072],tip,.099,'#322923')
        line([a-.04,b+.072],tip,.052,'#d3cfba')
        dot(tip,.092,'#a94820');dot([tip[0],tip[1]-.03],.077,'#ffba38')
        glow(tip,.31,'#ffbd4e')
      }
    }else{
      const z=c.canvas.width/width
      c.setTransform(z,0,0,z,-z*left,-z*top)
      c.drawImage(land,-valley.w/2,-valley.h/2,valley.w,valley.h)
      for(const [id,[x,y,k]] of farms.entries()){
        if(x<left-20||x>left+width+32||y<top-18||y>top+height+13)continue
        const {pitch,travel}=m.trials[id]
        if(id===mistake&&m.focus){
          const [a,b]=local(id,0,15)
          c.save();c.globalAlpha=m.focus
          glow([a,b],17,'#fff763');c.restore()
        }
        c.save();c.translate(x,y);c.rotate(tilt(id));c.scale(k,k)
        const t=ease(0,.06,travel)
        for(const low of [true,false]){
          const open=low!==pitch?t:0
          const a=low?P(-13,4.6,.86):P(2.6,10,.86)
          const b=low?P(-13-5*open,-.6+5*open,.86):P(-2.6+5*open,10+4*open,.86)
          const rail=Math.min(1,width/139)
          line(a,b,.31+.72*rail,'#3c271f');line(a,b,.16+.51*rail,'#ff762b')
          if(rail<.8){
            line([a[0],a[1]-.51],[b[0],b[1]-.51],.15,'#fb813b')
            for(const [x,y] of [a,b])line([x,y+.15],[x,y-.71],.16,'#45282b')
          }
          dot(a,.19+rail*.26,'#ffec90')
        }
        for(const a of art.out[pitch?3:0]){
          const j=Math.round(travel*(a.x.length-1))
          const [u,v]=P(a.x[j],a.y[j])
          const offset=.58*Math.sin(a.id*5+id*7)
          c.drawImage(stamp,u-.55+offset,v-.64+offset*.49,2.09,1.07)
        }
        c.restore()
      }
    }
    const g=c.createLinearGradient(left,top,left+width*.38,top+height)
    g.addColorStop(0,real?'#fb775128':'#ffd27255')
    g.addColorStop(.56,'#ffae4319');g.addColorStop(1,real?'#18174282':'#45254738')
    c.fillStyle=g;c.fillRect(left,top,width,height)
    wash(c,v,m.flash)
  }
}
