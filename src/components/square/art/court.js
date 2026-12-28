import { group, line, path, oval, rng, splash, move } from './brush.js'
import { frame, paving } from '../paving.ts'
import { rack, folded } from './square.js'

export function court(phone){
  const {w,h}=frame(phone)
  const {cols,rows,point}=paving(phone)
  const r=rng(5794)
  const p=(i,j)=>{const {x,y}=point(i,j);return [x,y]}
  const quad=(i,j,a,b)=>'M'+[p(i,j),p(i+a,j),p(i+a,j+b),p(i,j+b)].join('L')+'Z'
  const field=(color,alpha=1)=>path(`M0 0H${w}V${h}H0Z`,color,alpha)
  let d=`<defs>
   <radialGradient id="openSky" cx=".48" cy=".48" r=".58">
    <stop stop-color="#edfbfb"/><stop offset=".55" stop-color="#b5c8d1"/><stop offset="1" stop-color="#557386"/>
   </radialGradient>
   <linearGradient id="windowLight" x1="0" y1="0" x2=".35" y2="1">
    <stop stop-color="#182e48" stop-opacity=".75"/><stop offset=".34" stop-color="#244562" stop-opacity=".14"/>
    <stop offset=".6" stop-color="#c8e5ee" stop-opacity=".28"/><stop offset="1" stop-color="#142f4c" stop-opacity=".53"/>
   </linearGradient>
   </defs>`+field('#405870')
  // Larger edging slabs, two channel drains and a shallow flight of steps.
  for(let j=-15;j<rows+9;j+=2)for(let i=-15;i<cols+27;i+=4)
    d+=path(quad(i,j,4,2),r()>.3?'#d5edf7':'#122d46',r(.06,.19))+line(quad(i,j,4,2),'#082636',1.6,.5)
  for(const i of [-1.1,cols+.26]){
    d+=path(quad(i,-8,.7,rows+11),'#1a3248')
    for(let j=-9;j<rows+4;j+=.26)d+=path(quad(i+.09,j,.52,.105),'#7894a8')
  }
  for(let j=-7;j<-.6;j+=.65)
    d+=path(quad(-1,j,cols*.54,.6),'#768b96')+path(quad(-1,j+.46,cols*.54,.19),'#183043')+
      line('M'+p(-1,j+.46)+'L'+p(cols*.54-1,j+.46),'#c5dae1',1.6)
  const block=quad(0,0,cols,rows)
  d+=path(block,'url(#openSky)')
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const q=quad(i,j,1,1)
    d+=path(q,r()>.45?'#fafcf6':'#223b4b',r(.03,.19))+
      line(q,'#1e374b',phone?2:1.7,.68)+
      line('M'+p(i+.035,j+.055)+'L'+p(i+.971,j+.055),'#fff',1.35,r(.35,.88))
    if(r()>.69)d+=line('M'+p(i+.11,j+.94)+'L'+p(i+r(.23,.86),j+.94),'#294558',2,.4)
  }
  // Water cuts across the joints.
  let broken=''
  for(let i=0;i<700;i++){
    const x=r(0,w),y=r(0,h)
    broken+=group(path('M-45 0L-24 -3L0 -1L9 -3L50 0L23 2L-25 2Z',r()>.3?'#efffff':'#17374a',r(.08,.32)),move(x,y,r(.16,1.4),r(-9,-2)))
  }
  d+=group(broken,'','filter="url(#shiver)"')+field('url(#windowLight)')
  for(let i=0;i<180;i++){
    const x=r(0,w),y=r(0,h)
    d+=oval(x,y,7,2,'#fff',.25)+oval(x,y,6,1.6,'#41637b',.45)+splash(x,y,.56,r)
  }
  const rail=(x,y,k,n)=>group(rack(n)+Array.from({length:n},(_,j)=>group(folded(),move(j*27+14,-.28*(j*27+14)))).join(''),move(x,y,k))
  return d+(phone ? rail(564,210,.47,11)+rail(55,1313,.42,9) : rail(996,97,.38,11)+rail(1230,569,.66,9))
}
