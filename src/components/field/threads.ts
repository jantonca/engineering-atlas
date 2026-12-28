import type {Shot} from './views.ts';
import {clamp} from './stage.ts';

export type Point=[number,number];
// The trace stays on the landscape after the light reaches its target.
export function thread(s:Shot,from:Point,to:Point,bend:number,p:number,dim=false,side=0){
  if(p<=0)return from;
  const [x,y]=from,[u,v]=to,t=clamp(p);
  const X=x+(u-x)*t+4*side*t*(1-t),Y=y+(v-y)*t-4*bend*t*(1-t);
  const d=`M${x} ${y}Q${x+((u-x)/2+2*side)*t} ${y+((v-y)/2-2*bend)*t} ${X} ${Y}`;
  s.line(d,'#783520',6,dim?.2:.46);
  s.line(d,'#ffae44',4,dim?.38:.96);
  s.line(d,'#ffffda',2,dim?.44:1);
  s.draw('glow',X,Y,t<1?1.16:.63,dim?.42:1);
  return [X,Y] as Point;
}
