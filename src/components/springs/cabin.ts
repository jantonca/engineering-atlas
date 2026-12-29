import {limit,type Parcel} from './budget.ts';
import {interval,mix,type Picture} from './view.ts';

const cargo={rules:'box',notices:'bundle',question:'slip',roll:'roll',summary:'slip',seat:'seat',rule:'slip'};
export const equipment=['car','clamp','door','mail',...new Set(Object.values(cargo))];

export type Grip={x:number,y:number,span:number,tilt:number,hold:number};
// The open sill is exactly one window wide. Leave the seat on the right
// even if the parcel next to it would push it through the door.
export function cabin(f:Picture,x:number,y:number,w:number,h:number,load:Parcel[],closed:number,
  placed=load.length,returning=false,angle=0,gap=0,loading=false){
  const {image,small:s}=f;
  const unit=w*.875/limit;
  const left=x-w*.44, floor=y+h*.224;
  const slope=Math.tan(angle*Math.PI/180)*(s?.75:1500/640);
  image('clamp',x,y-h*.513,w*.32,h*.38,s?-15:-6);
  image('car',x,y,w,h,angle);
  let grip:Grip|undefined;
  let position=0;
  for(const [index,item] of load.entries()){
    const part=Math.max(0,Math.min(1,placed-index));
    if(item.kind==='seat')position=Math.max(limit-item.size,position);
    if(index===1)position+=gap;
    const u=left+(position+item.size/2)*unit;
    const v=floor+(u-x)*slope;
    const height=h*(item.kind==='question'?.27:item.kind==='seat'?.31:item.kind==='roll'?.42:.39);
    if(part>0||item.kind==='seat'||(loading&&placed===index)){
      const lift=item.kind==='seat'?1:interval(part,.1,.71);
      const settle=interval(part,.68,.81);
      const px=u+w*(s?(index===0?.102:.025):-.018)*(1-lift);
      const base=v+h*((s?.585:.43)*(1-lift)-.045*(lift-settle));
      const tilt=angle-6*(1-lift),width=item.size*unit;
      image(cargo[item.kind],px,base-height/2,width,height,tilt);
      if(part<1&&item.kind!=='seat'){
        const hold=(index===0?1:interval(part,0,.1))*(1-interval(part,.81,1));
        grip={x:px,y:base-height*.065,span:Math.max(width*.31,s?1.95:1.16),tilt,hold};
      }
    }
    position+=item.size;
  }
  if(returning)image('mail',x,y+h*.05,w*.24,h*.36,angle);
  if(closed>0)for(const side of [-1,1]){
    const off=side*w*.223*(2-closed);
    image('door',x+off,y-h*.04+off*slope,w*.446*closed,h*.53,angle);
  }
  return {left,unit,floor,grip};
}

export function cable(f:Picture,x:number,y:number,slope:number){
  const sx=f.small?7.8:15,sy=f.small?10.4:6.4;
  for(const [offset,width,color] of [[-9,3,'#534461'],[0,7,'#292840'],[-2,2,'#f3c999']] as const){
    const top=(y+x*slope)*sy+offset;
    f.line('M0 '+top+'L'+100*sx+' '+(top-sy*100*slope),color,width);
  }
}

export function ride(f:Picture,travel:number,weight:number){
  const s=f.small;
  const w=(s?95:68)*(1-.55*travel),h=(s?32:56)*(1-.55*travel);
  const x=mix(s?50:47,s?74:86,travel),slope=s?.14:.16;
  const wire=(s?16:9)+(s?50-x:47-x)*slope;
  const y=wire+h*.635+weight*1.6;
  cable(f,x,wire+weight*1.6,slope);
  return {x,y,w,h};
}
