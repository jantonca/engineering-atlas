import type {Picture,Point} from './view.ts';

export type Trail={from:Point,to:Point,bend:number,width:number,taper?:number,prints?:number,drift?:number};

// Round strokes overlap before the next stratum is laid. This gives a
// junction a continuous floor even when one bank has nearly snowed in.
export function terrain(f:Picture,trails:Trail[],distance=0){
  const sx=f.small?7.8:15,sy=f.small?10.4:6.4;
  const tracks=trails.filter(v=>v.width>1).map(({from,to,bend,width,taper=0,prints=0,drift=0})=>{
    const x=from[0]*sx,y=from[1]*sy,u=to[0]*sx-x,v=to[1]*sy-y;
    const len=Math.hypot(u,v)||1,dx=v/len,dy=-u/len;
    const angle=Math.atan2(v,u)*180/Math.PI;
    function point(t:number,offset=0):Point{
      const r=4*t*(1-t)*bend+offset;
      return [x+u*t+dx*r,y+v*t+dy*r];
    }
    // On the high pass the banks converge at the skyline. Trace both
    // banks as one surface so the far edge has no circular stroke cap.
    const scale=(t:number)=>1-.91*taper*t**1.65;
    function bank(lift:number,size:number){
      const n=Math.max(2,Math.ceil(len/22));
      const edge=(i:number,side:number)=>{
        const t=i/n;
        const ripple=Math.sin(t*len*.067)*Math.sin(t*Math.PI)*.037;
        return point(t,width*scale(t)*(lift+side*(size/2+ripple))).map(Math.round);
      };
      let d='M'+edge(0,1);
      for(let i=1;i<=n;i++)d+='L'+edge(i,1);
      for(let i=n;i>=0;i--)d+='L'+edge(i,-1);
      return d+'Z';
    }
    function shape(off:number){
      const n=Math.max(1,Math.ceil(len/25));
      let d='M'+point(0,off);
      for(let i=1;i<=n;i++){
        const ripple=Math.min(6,width*.061)*Math.sin(i/n*len*.074+dx*16)*Math.sin(i*Math.PI/n);
        d+='L'+point(i/n,off+ripple);
      }
      return d;
    }
    return {point,shape,bank,taper,scale,width,prints,drift,angle,len};
  });
  for(const [lift,color,size] of [[0,'#f6f4ed',1.12],[.02,'#dce1f0',1.06],[.025,'#95a4c5',1],
    [.004,'#a4b4d5',.96],[-.015,'#afbfdf',.88],[-.052,'#b9c8e3',.77],[-.084,'#becce5',.64]] as const){
    for(const {shape,width,bank,taper} of tracks){
      if(taper)f.art.push({d:bank(lift,size),width:0,fill:color,alpha:1});
      else f.line(shape(width*lift),color,width*size);
    }
  }
  for(const {point,width,scale,prints,drift,angle,len} of tracks){
    for(let j=0;j<len/92;j++){
      const t=(j+.5)/(len/92),side=j%2?1:-1;
      const k=scale(Math.min(1,t));
      const [x,y]=point(Math.min(.97,t),side*width*.45*k);
      f.image('dust',x/sx,y/sy,115*k/sx,Math.min(46,width*.57)*k/sy,angle);
    }
    // Phase each lane independently. As the camera walks forward the
    // prints travel back, keeping the same foot and orientation.
    if(prints>=0)for(let lane=0;lane<(prints?3:1);lane++){
      const step=(f.small?43:51)+4*lane;
      const offset=distance+lane*29;
      for(let j=Math.ceil(offset/step);j*step-offset<len;j++){
        const d=j*step-offset;
        const across=(j%2?.065:-.065)+(prints?(lane-1)*.23:.13)+Math.sin(j+lane)*.031;
        const [x,y]=point(d/len,width*across*scale(d/len));
        const k=Math.min(width*.26,prints?34:21)*scale(d/len);
        f.image('boot',x/sx,y/sy,k/sx,k*.53/sy,angle+12*Math.sin(j+lane));
      }
    }
    if(drift>0&&drift<1){
      const [px,py]=point(.6,width*drift);
      f.image('flurry',px/sx,py/sy,len*.93/sx,86/sy,angle);
    }
  }
}
