import {project} from './map.ts'
import {brushes} from './yard.ts'
import {ease} from '../math.ts'
import type {Moment} from './rules.ts'
import type {Point} from '../field.ts'

export function delivery(c:CanvasRenderingContext2D,m:Pick<Moment,'travel'|'lorryX'|'lorryY'>,shadow=false){
  const {line,dot,poly}=brushes(c)
  const a=-Math.PI*.5*(1-ease(.01,.32,m.travel))
  const s=Math.sin(a),t=Math.cos(a)
  function p(x:number,y:number,h=0){return project(m.lorryX+t*x+s*y,m.lorryY+t*y-s*x,h)}
  function panel(x:number,y:number,w:number,d:number,z:number,h:number,side:string,face:string,top:string){
    const X=x+w,Y=y+d
    poly([p(x,Y,z),p(X,Y,z),p(X,Y,h),p(x,Y,h)],face)
    const v=a<-.19?X:x
    poly([p(v,y,z),p(v,Y,z),p(v,Y,h),p(v,y,h)],side)
    poly([p(x,y,h),p(X,y,h),p(X,Y,h),p(x,Y,h)],top)
  }
  const teal='#168585',dark='#132537',light='#b9f3d6',ivory='#fff5d4'
  const shade=([u,v]:Point):Point=>[u+1.9,v+.54]
  if(shadow)return poly([p(-1.12,2.4),p(-1.12,-2.72),shade(p(1,-2.72)),shade(p(1,2.4)),p(1,2.4)],'#12263c7e')
  panel(-1,-2.63,2,5.04,.26,.73,dark,dark,'#445662')
  for(const x of [-1,1])for(const y of [-1.72,1.79]){
    const pos=p(x,y,.37)
    dot(pos,.29+.1*Math.abs(s),dark,.393)
    dot(pos,.164,'#7c8d90',.24)
    dot(pos,.102,ivory,.162);dot(pos,.066,'#344457')
  }
  panel(-1.13,-2.72,2.26,3.11,.69,1.42,'#986336','#714c33','#835941')
  for(const x of [-1.14,1.14]){
    for(let j=0;j<3;j++)line(p(x,-2.7,.84+j*.223),p(x,.36,.84+j*.223),.17,'#d8ae6f')
    for(let j=0;j<4;j++)line(p(x,-2.71+j,.63),p(x,-2.71+j,1.48),.092,dark)
  }
  // Five rows of sacks tied across the load.
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    const x=-.78+i*.52,y=-2.38+j*.556,h=1.46+.14*Math.sin(i*2.4+j*.36)
    dot(p(x,y,h),.31,'#99603c',.249)
    dot(p(x,y,h+.076),.29,'#edcc88',.217)
    dot(p(x-.032,y,h+.14),.241,'#fff1b8',.141)
    line(p(x,y-.19,h+.22),p(x,y+.19,h+.22),.05,'#99604a')
  }
  for(const y of [-2.04,-.52])line(p(-1.17,y,1.85),p(1.17,y,1.85),.066,'#3c3a37')
  panel(-1.12,.42,2.24,2.05,.68,1.48,'#145960',teal,'#39c6af')
  panel(-1.05,.52,2.1,1.65,1.48,2.57,'#253845',dark,'#306361')
  for(const x of [-1.08,1.08]){
    line(p(x,.59,1.36),p(x,.59,2.6),.122,light)
    line(p(x,2.17,1.36),p(x,2.17,2.6),.092,'#82c8b9')
    line(p(x,.55,1.46),p(x,2.2,1.46),.084,light)
    line(p(x,2,1.95),p(x*1.27,2.2,2.12),.054,dark)
    line(p(x*1.27,2.2,2.12),p(x*1.27,2.2,1.82),.156,'#23454e')
    line(p(x,1,.83),p(x,1,1.3),.046,teal)
  }
  panel(-1.16,.38,2.32,1.95,2.52,2.68,'#eacb92',light,ivory)
  const [X,Y]=p(1.08-.61*ease(.02,.33,m.travel),1.55+.61*ease(.02,.33,m.travel),1.93)
  const turn=m.travel>.38?-1:1
  c.save();c.translate(X,Y);c.scale(.01*turn,.01)
  function ink(d:string,col:string){c.fillStyle=col;c.fill(new Path2D(d))}
  ink('M-36 44Q-35 18 -11 16L15 14Q39 20 41 45Z','#e29c24')
  ink('M-20 13L-6 29L19 15L12 50L-4 49Z','#593135')
  ink('M-22 -4Q-4 -36 19 -13L24 8L27 12L17 15L13 23L-9 21L-14 10Z','#dd8046')
  ink('M-8 -17L18 -10L21 5L27 12L17 12L15 19L4 15L-4 3Z','#ffca83')
  dot([-12,5],6,'#f3a165')
  ink('M-20 -2Q-20 -30 1 -28Q20 -29 23 -12L35 -6L25 -3L-12 -6L-14 4Z','#b32e3f')
  ink('M-17 -14Q-3 -36 13 -22L4 -15Z','#fb6755')
  for(const x of [5,16]){
    dot([x,1],4.55,'#fff8cb',5);dot([x+2,1],2.24,dark,3.32)
    line([x-4,-5],[x+2,-7],2.7,dark)
  }
  dot([10,14],3.8,'#472730',4.45)
  line([-16,34],[18,31],6,dark)
  const panic=ease(.57,.86,m.travel)
  for(const hand of [-1,1]){
    const elbow:Point=[hand*(24+22*panic),36-panic*16]
    const palm:Point=[hand*(14+31*panic),32-61*panic]
    line([hand*21,27],elbow,15,'#d58124')
    line(elbow,palm,10,'#b05b41')
    line(elbow,palm,7,'#ffa960')
    dot(palm,7.3,'#ffce8a',8.6)
    for(let f=-2;f<3;f++)line([palm[0]+f*2,palm[1]],[palm[0]+f*5*panic,palm[1]-(15-2*Math.abs(f))*panic],3.7,'#ffcf8c')
  }
  c.restore()
  if(m.travel<.17){
    line(p(1.12,1.15,1.67),p(1.41,1.32,1.38),.18,'#eab34d')
    line(p(1.41,1.32,1.38),p(1.2,1.81,1.55),.122,'#f5a562')
  }
  line(p(-1,2.22,1.5),p(1,2.22,1.5),.078,light)
  line(p(-.92,2.23,1.59),p(-.28,2.23,2.46),.135,'#a8e2ea69')
  panel(-1.16,2.43,2.32,.16,.47,.78,'#1b3540','#384657','#cae3d8')
  for(const x of [-.82,.82]){
    dot(p(x,2.48,1.06),.192,dark,.155);dot(p(x,2.49,1.06),.14,'#fff8ac',.113)
  }
  for(const h of [.91,1.04,1.17])line(p(-.46,2.5,h),p(.46,2.5,h),.075,dark)
  line(p(-.23,2.62,.624),p(.23,2.62,.624),.135,'#ffdf70')
}
