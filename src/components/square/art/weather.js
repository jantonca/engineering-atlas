import { path, line, group, move, oval, rng, splash } from './brush.js'

export function rainfall(){
  const r=rng(3235)
  let rain=''
  for(let i=0;i<270;i++){
    const x=r(0,512), y=r(0,512), big=i<24
    const h=big?r(57,130):r(11,51)
    const w=big?r(1,1.7):r(.7,1.5)
    for(let u of [x,x+512])for(let v of [y,y-512]){
      if(u-.34*h>512||v+h<0)continue
      rain+=path(`M${u} ${v}l${-.34*h} ${h}l${w+.34*h*.19} ${-.19*h}Z`,'#f5ffff',r(.18,.72))
    }
  }
  return rain
}

export function rings(){
  const r=rng(9921)
  let d=''
  for(let i=0;i<105;i++){
    const x=r(15,497),y=r(8,245),s=r(.26,1.16)
    let ring=line('M-10 0a10 4.5 0 1 0 3 -3.2','#fbfffc',1.1,.83)+
      line('M-9 -1Q-6 -5 6 -3M-5 3Q3 5 7 2','#354f5d',.8,.44)
    if(i%5===0)ring+=line('M-13 3A15 7 0 1 0 -14 -2M-7 0A7 3 0 0 0 6 1','#f8ffff',1,.74)
    if(i%4===0)ring+=splash(0,0,1.4,r)
    d+=group(ring,move(x,y,s),'opacity="'+r(.25,.7)+'"')
  }
  return d
}

export function echo(i){
  const r=rng(12523*i+37)
  let d=oval(0,0,32,14,'#0c253c',.33)+oval(0,40,29,35,'#ff5615',.31)
  d=group(d,'','filter="url(#soft)"')
  const legs=line('M-10 0L-3 27M12 0L2 35','#132b3f',7,.6)+oval(0,24,14,15,'#132a43',.6)
  d+=group(legs+oval(0,43,30,39,'url(#echo)',.78),'','filter="url(#ripples)"')
  d+=group(oval(0,40,26,38,'url(#echo)',.7),'','filter="url(#wrinkle)"')
  for(let j=0;j<36;j++){
    d+=oval(r(-29,29),r(10,65),r(2,17),r(.25,1.1),r()<.48?'#ffe8c9':'#e24406',r(.07,.39))
  }
  return d
}
