import { spans } from './counts.ts';
import { cabinet, gate, stock, testSlot, railScale } from './service.ts';
import { ease } from './motion.ts';

// The same commands paint the scroll frames and the script-free plates.
// The last two arguments rotate the hand and clip the replacement page.
export type Stamp = (key:string, x:number, y:number, scale?:number, alpha?:number,
  flip?:number, height?:number, degrees?:number, reveal?:number, shear?:number)=>void;
export const dimensions = (small:boolean) => small ? {w:390,h:844} : {w:1512,h:749};
// Extra drawing around the original composition lets the window widen or
// deepen without stretching people or devices.
export function margins(small:boolean){
  return small?{mx:250,my:96}:{mx:460,my:96};
}
export const traceStarts = [0,.36,.57,.77];
export const incidentStarts = [0,.12,.39,.50,.81];
export const mix = (a:number,b:number,t:number) => a+(b-a)*t;

export function street(small:boolean) {
  return small
    ? {sx:187,sy:86,k:.74,px:107,py:634,z:.595,rx:221,ry:509,rk:1.88,slot:41}
    : {sx:719,sy:82,k:1.07,px:264,py:452,z:1.04,rx:998,ry:572,rk:2.52,slot:68};
}

// Give the short spans enough room to read. The time on the stone is
// actual elapsed time, not scroll distance. The rack has the longest hold.
export const departures = [.15,.303,.565,.67];
const arrive = departures.map((end,i)=>end-.04-.035*spans[i].seconds);
export function signal(t:number,failed=false) {
  const left = spans.map((_,i)=>!failed && t>=departures[i]);
  const lit = arrive.map((at,i)=>(!failed || !i) && t>=at);
  return {lit,left};
}

export function rain(draw:Stamp,small:boolean,t:number,alpha=.8) {
  const {w,h}=dimensions(small);
  const k=small?.86:1.33, size=512*k;
  const {mx,my}=margins(small);
  for(let x=-t*.34%size-size;x<w+mx;x+=size)
    for(let y=t%size-2*size;y<h+my;y+=size) draw('rain',x,y,k,alpha*.72);
}

function trail(draw:Stamp,x:number,y:number,u:number,v:number,width:number,side:number,progress:number) {
  if (!progress) return;
  for(let i=0;i<=54*progress;i++){
    const p=i/54;
    const a=mix(x,u,p)+side*width*Math.sin(p*Math.PI)*.85;
    const b=mix(y,v,p);
    draw('glimmer',a+Math.sin(i*41)*width*.22,b,width/54*(1-.49*p),.72+.26*Math.cos(i*7));
  }
}

export function tap(draw:Stamp,small:boolean,t:number,failed:boolean,chat:boolean,
  close=0,report=0,repaired=false,lower=0) {
  const {w,h}=dimensions(small);
  const scene=street(small);
  const {px,py,z,sx,sy,k}=scene;
  const {rx,ry,rk,slot}=repaired
    ? {rx:small?163:902,ry:small?480:573,rk:(small?.53:1.22)*railScale,slot:14+27*testSlot}
    : scene;
  const {lit}=signal(t,failed);
  const wall=sy+120*k;
  const x=mix(px,w*.5,close), y=mix(py,h*.5,close)+lower*h;
  const s=mix(z,small?1.38+.19*report:1.49,close),angle=-9*(1-close);
  const dark=failed?.43:.24*(1-ease(t,.12,.45));
  const a=failed?0:ease(t,departures[0],arrive[1]);
  const b=failed?0:ease(t,departures[1],arrive[2]);
  const c=failed?0:ease(t,departures[2],arrive[3]);
  const lift=failed?0:ease(t,arrive[3],departures[3]);
  const startX=small?94:446,startY=small?514:531;
  const endX=rx+slot*rk,endY=ry-(slot*.28+62)*rk;
  draw('street',0,0);
  if(lit[1])draw('litWindow',sx,sy,k);
  trail(draw,startX,startY,sx,wall,small?34:72,-1,a);
  trail(draw,sx,wall,rx+12,ry-69*rk,small?27:54,1,b);
  if(repaired){
    const scale=rk/railScale;
    cabinet(draw,rx,ry,scale);
    stock(draw,rx,ry,scale,1,true);
    gate(draw,rx,ry,scale,0);
  }else{
    const n=small?4:8;
    // Reflections stay behind the rack. Reuse the same lock and folded
    // umbrella at each place instead of packing the whole rack twice.
    for(let i=0;i<n;i++){
      const u=(14+27*i)*rk;
      draw('glint',rx+u,ry-.28*u,rk,.58);
    }
    draw('traceRack'+n,rx,ry,rk);
    for(let i=0;i<n;i++){
      const position=14+27*i;
      if(position===slot)continue;
      const u=position*rk;
      draw('borrow',rx+u,ry-.28*u,rk);
      draw('fastened',rx+u,ry-.28*u,rk);
    }
  }
  draw('borrow',endX+lift*7*rk,ry-slot*.28*rk-lift*72*rk,rk,1,1,1,lift*12);
  draw(lit[3]?'unlocked':'fastened',endX,ry-slot*.28*rk,rk);
  draw('night',0,0,1,dark);
  if(lit[2])draw('beam',rx,ry-62*rk,rk,.8);
  if(lit[3])draw('beam',endX,endY,rk,.74);
  if (lit[0]&&!failed) {
    const edge=ry-62*rk;
    const along=ease(t,departures[0],.178);
    let u=mix(px-33*z,startX,along),v=mix(py+113*z,startY,along);
    if(t>=.178){
      const f=ease(t,.178,arrive[1]);
      u=mix(startX,sx,f)-Math.sin(Math.PI*f)*(small?29:61);
      v=mix(startY,sy,f);
    }
    if(t>=departures[1]){
      u=mix(sx,rx,b)+Math.sin(Math.PI*b)*(small?20:51);
      v=mix(sy,edge,b);
    }
    if(lit[2]){u=mix(rx,endX,c);v=mix(edge,endY,c)}
    if(c)for(let i=0;i<13*c;i++)draw('beam',mix(rx,endX,i/13),mix(edge,endY,i/13),rk*.22,.85);
    draw('spark',u,v,small?.68:1.19,1-.58*lift);
  }
  draw('night',0,0,1,close*.51*(report?1-ease(lower,.2,1):1));
  const press=ease(t,.04,arrive[0]);
  handset(draw,x,y,s,angle,chat,press,report,repaired?1:-1);
  // The glint crosses the bezel before reaching the stone.
  if(!failed && t>departures[0] && t<.19){
    const f=ease(t,departures[0],.178);
    draw('spark',mix(px-33*z,startX,f),mix(py+113*z,startY,f),z*.8,1-ease(t,.172,.19));
  }
  if (lit[0] && report<1) draw(failed?'stopped':'touch',x,y,s,1-report,1,1,angle);
}

export function restore(draw:Stamp,small:boolean,rollback:number,lower:number){
  const {w,h}=dimensions(small);
  draw('night',0,0,1,.7*(1-lower));
  handset(draw,w*.5,h*(.5+lower),small?1.38:1.49,0,true,0,0,rollback);
}

function handset(draw:Stamp,x:number,y:number,s:number,angle:number,chat:boolean,
  press:number,report:number,rollback:number){
  draw(report?'uniform':'sleeve',x,y,s,1,1,1,angle);
  draw('hand',x,y,s,1,1,1,angle);
  draw(report?'onCall':chat?'chat':'plain',x,y,s,1,1,1,angle);
  if(report)draw('report',x,y,s,1,1,1,angle);
  else if(rollback<0) draw('page',x,y,s,1,1,1,angle);
  else {
    // Wipe only the document. The surrounding chat stays in place.
    const part=(name:string,dx:number,slice:number)=>{
      if(slice<=0)return;
      const r=angle*Math.PI/180;
      const u=x+s*dx*Math.cos(r),v=y+s*dx*Math.sin(r);
      draw('page',u,v,s,1,1,1,angle,dx<0?-slice:slice);
      draw(name,u,v,s,1,1,1,angle,dx<0?-slice:slice);
    };
    part('morning',-210*rollback,1-rollback);
    part('yesterday',210*(1-rollback),rollback);
  }
  draw(report?'bareThumb':'thumb',x-(1-press)*21*s,y+(1-press)*23*s+report*62*s,s,1,1,1,angle);
  if(report)draw('cuff',x+10*s,y-31*s,s);
}
