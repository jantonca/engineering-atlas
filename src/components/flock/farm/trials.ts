import {fieldwork,herd,wash,type Surface,type FarmArt} from './fieldwork.ts'
import {farms,firstFarm,tilt,valley} from './valley.ts'
import {type Release} from './release.ts'
import {ease} from '../math.ts'
import {project as P} from './map.ts'
import {personFrame} from './camera.ts'
import {brushes} from './yard.ts'
import type {View} from './view.ts'

export function trials(c:Surface,art:FarmArt,land:CanvasImageSource,canvas=()=>document.createElement('canvas')){
  // Keep the foreground sharp while the lens rises. The edges of this
  // local drawing fade into the hills in the same projected coordinates.
  let foreground:HTMLCanvasElement|undefined
  function firstPlate(){
    const tile=canvas()
    tile.width=1848;tile.height=1232
    const ctx=tile.getContext('2d')!
    const draw=fieldwork(ctx,art)
    draw({left:-42,top:-28,width:84,height:56,person:[-11,-1.24],pose:personFrame.down,labels:[],small:false},
      {sheep:herd(art.out[0],1,1),gates:{request:1,arm:1,barnOpen:0,pulse:0,p:1,rights:['allowed','off','off','allowed']}})
    ctx.globalCompositeOperation='destination-in'
    ctx.translate(-6,2);ctx.scale(1.34,1)
    const mask=ctx.createRadialGradient(0,0,21,0,0,26)
    mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000')
    ctx.fillStyle=mask;ctx.fillRect(-40,-40,80,80)
    return tile
  }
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
    const [fx,fy]=farms[firstFarm]
    const rising=i===1&&width<(v.small?24:40)
    if(rising){
      draw({...v,left:left-fx,top:top-fy,pose:personFrame.down,person:[-11,-1.24]},{
        sheep:herd(art.out[0],1,1),gates:{request:1,arm:1,barnOpen:0,pulse:0,p:1,rights:['allowed','off','off','allowed']}})
      const z=c.canvas.width/width
      c.setTransform(z,0,0,z,-z*left,-z*top)
    }else if(i===0||i===2||real){
      const sheep=herd(art.out[0],p,m.trials[0].travel,undefined,i===2?ease(.256,.63,p):0)
      draw(v,{sheep,gates:{request:1,arm:i===0?ease(.029,.118,p):0,barnOpen:0,pulse:0,p,rights:['allowed','off','off',real?'off':'allowed']},light:real?1:0})
      if(i===2){
        const [x,y]=P(-13,4.6,1.16)
        const k=1+.16*ease(.23,.34,p)
        c.save();c.translate(x,y);c.scale(k/56,k/56)
        c.fillStyle='#142333';c.fillRect(-25,-25,50,50)
        c.textAlign='center';c.font='bold 42px Arial';c.fillStyle='#fff7cb';c.fillText('1',0,15)
        c.restore()
      }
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
        const {pitch,travel,shine}=m.trials[id]
        if(i===1&&id===firstFarm&&width<100)continue
        c.save();c.translate(x,y);c.rotate(tilt(id));c.scale(k,k)
        if(shine){
          c.save();c.globalAlpha=shine
          glow(pitch?P(0,15):P(-10-10*travel,2),17,'#fff763')
          if(!pitch){
            for(let j=0;j<36*travel;j++){
              const [u,v]=P(-6-j*.413,2+1.09*Math.sin(j*.23)+.71*Math.sin(j*43))
              dot([u,v],1.35,'#f6a721d4',.73);dot([u,v],.67,'#fff7bb',.37)
            }
          }
          c.restore()
        }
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
      if(i===1&&width<151){
        foreground??=firstPlate()
        c.save();c.globalAlpha=1-ease(100,151,width)
        c.drawImage(foreground,fx-42,fy-28,84,56)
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
