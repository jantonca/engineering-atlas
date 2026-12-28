export type Stamp = (key:string, x:number, y:number, angle?:number, scale?:number,
  height?:number, shear?:number, opacity?:number) => void;
export const clamp = (t:number) => Math.max(0,Math.min(1,t));
export function ease(t:number){
  const p=clamp(t);
  return p*p*(3-2*p);
}
const {sin,cos,PI,hypot,atan2}=Math;

export const walkers = {
  child: {stride:79,rise:3,boot:.74,hem:78},
  peer: {stride:76,rise:4,boot:.76,hem:93},
  laugh: {stride:76,rise:4,boot:.78,hem:96},
  search: {stride:85,rise:4,boot:.87,hem:121},
  ice: {stride:95,rise:4,boot:.93,hem:107},
  white: {stride:104,rise:6,boot:1.1,hem:134},
  ring: {stride:98,rise:6,boot:1,hem:137},
};
export type Person=keyof typeof walkers;

// Each whole beat is a landing. Zero is the last step, with the far boot ahead.
export function print(id:Person,n:number){
  const {stride,rise,boot}=walkers[id];
  return {x:(n+.5)*stride,y:-rise*n+(n%2?9:-9)*boot};
}

export function step(id:Person,t:number){
  const {stride,rise,boot}=walkers[id];
  const n=Math.floor(t), p=t-n, load=n%2?-1:1;
  const x=stride*(t-.035*sin(2*PI*p));
  const lift=sin(PI*p);
  const run=id==='child'?1:0;
  // The child pushes off early, with a short flight before each landing.
  const spring=run&&n<-1?ease((p-.66)/.34)*sin(PI*.152):0;
  const y=-rise*t+boot*(5*sin(2*PI*p)-lift*(11+16*run));
  const sway=cos(PI*t);
  const drag=cos(PI*(t-.27));
  const still=1-ease(t+1);
  const foot=(near:boolean)=>{
    const planted=near===(load===-1);
    const from=print(id,planted?n:n-1);
    const to=print(id,planted?n:n+1);
    // Push out of the print, draw the heel up, lead with the knee, then sink.
    const swing=planted?0:ease((p-.06)/.9);
    const arc=planted?spring:
      run&&t<0?sin(PI*(.152+.848*p)):sin(PI*clamp((p-.055)/.945));
    return {
      x:from.x+(to.x-from.x)*swing,
      y:from.y+(to.y-from.y)*swing-boot*arc*(47+13*run+13*sin(2*p*PI)),
      angle:arc*(8+20*sin(2*p*PI)), bend:arc*boot*26, planted:arc===0,
    };
  };
  return {x,y,near:foot(true),far:foot(false),sway:sway*still,drag:drag*still};
}

type Pose=ReturnType<typeof step>;
export function leg(draw:Stamp,id:Person,pose:Pose,near:boolean){
  const {hem,boot}=walkers[id];
  const f=near?pose.near:pose.far;
  const cuff=(id==='ring'?77:48)*boot;
  const x=f.x+cuff*sin(f.angle*PI/180), y=f.y-cuff*cos(f.angle*PI/180);
  const knee=pose.x+(near?-1:1)*boot*15+(f.x-pose.x)*.38+f.bend;
  const dx=knee-x, dy=y-pose.y+hem;
  draw(id==='ice'||id==='search'?'tan':'leg',x,y,atan2(dx,dy)*180/PI,boot,hypot(dx,dy)/90);
  draw(id==='ring'?'slipper':'shoe',f.x,f.y,f.angle,boot);
  draw('sunken',f.x,f.y,0,boot,boot,0,f.planted?1:f.bend?1-ease(f.bend/5):0);
}
