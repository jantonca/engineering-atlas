import {interval,mix,type Picture,type Point} from './view.ts';
import {road} from './road.ts';
import {input} from './budget.ts';

export const moving=['turn','truck','west','spray','west-spray','flurry','cast'];

// The shovel pivots in the lower mitten. Draw both elbows to meet the
// moving handle, with the upper hand free to wipe the brow on the last lift.
export function shovel(f:Picture,[x,y]:Point,t:number,wipe=0,west=false){
  const {image,line,small:s}=f,sx=s?7.8:15,sy=s?10.4:6.4;
  const dir=west?-1:1;
  const phase=t%1,lift=interval(phase,.16,.55)-interval(phase,.72,1);
  const pitch=mix(31,-34,lift)+wipe*24;
  const a=pitch*Math.PI/180,dx=dir*Math.cos(a),dy=Math.sin(a);
  const lean=12-22*lift-13*wipe,handX=x-dir*(43-lift*8),handY=y-40-lift*17;
  image(west?'worker-left':'worker',(x-dir*67)/sx,(y-51)/sy,83/sx,111/sy,lean*dir);
  const arm=(u:number,v:number,near:boolean)=>{
    const bx=x-dir*((near?75:49)-lean*.69),by=y-57;
    const joint=(bx+u)*.5-(near?dir*9:0),down=(by+v)*.5+15-wipe*12;
    const d='M'+bx+' '+by+'L'+joint+' '+down+' '+u+' '+v;
    line(d,near?'#363654':'#222942',20);
    line(d,near?'#5b6897':'#424675',14);
    line('M'+u+' '+v+'h2','#50313e',18);
  };
  arm(handX+17*dx,handY+17*dy,false);
  image(west?'shovel-left':'shovel',(handX+17*dx)/sx,(handY+17*dy)/sy,96/sx,24/sy,pitch*dir);
  arm(mix(handX-12*dx,x-dir*49,wipe),mix(handY-12*dy,y-83,wipe),true);
  if(phase>.39&&phase<.91&&!wipe){
    const flight=(phase-.39)/.52;
    image('flurry',(x+dir*(23+flight*58))/sx,(y-53-82*Math.sin(flight*Math.PI))/sy,88/sx,43/sy,-24+77*flight);
  }
}

export function plough(f:Picture,d:number,t:number,parking:number,working:boolean){
  const {image,line,small:s}=f,sx=s?7.8:15,sy=s?10.4:6.4;
  const {point}=road(s),[u,v]=point(d),[a,b]=point(d+6);
  const dir=a<u?-1:1;
  const w=s?223:301,h=w*.61;
  const angle=Math.atan2((b-v)*dir,Math.abs(a-u))*180/Math.PI;
  const turning=Math.abs(angle)>50;
  const axle=u-w*.24*(a-u)/Math.hypot(a-u,b-v);
  const x=mix(Math.max(w*.46,Math.min(sx*100-w*.46,axle)),s?643:904,parking);
  const y=mix(v-h*(turning&&s?.43:.24),s?922:244,parking);
  const pitch=(1-parking)*Math.max(-26,Math.min(26,angle));
  const rotation=turning?angle-Math.sign(angle)*90:pitch;
  if(turning)image('turn',x/sx,y/sy,w*.68/sx,w*.78/sy,rotation+(s?0:180));
  else image(dir<0?'west':'truck',x/sx,y/sy,w/sx,h/sy,pitch);
  const light=turning?x+(s?1:-1)*rotation:x-dir*w*.19+Math.sin(pitch*Math.PI/180)*h*.39;
  const top=turning?y+(s?-1:1)*w*.26:y-h*.47-dir*pitch*.62;
  image('lantern',light/sx,top/sy,31/sx,25/sy);
  const sweep=Math.sin(t*116);
  line('M'+light+' '+top+'l'+(sweep*39)+' -6','#ffb73164',14);
  line('M'+light+' '+top+'l'+(sweep*7)+' -2','#fff7b9',10);
  if(working&&d<input){
    const spray=1+.13*Math.sin(t*237);
    const throwTo=turning?x>sx*50?-1:1:dir;
    image(throwTo<0?'west-spray':'spray',(x+throwTo*w*(turning?.34:.63))/sx,
      (y+(turning&&s?76:-34))/sy,w*.71/sx,h*spray*1.1/sy,turning?throwTo*41:pitch*.5);
  }
  return [x,y] as Point;
}
