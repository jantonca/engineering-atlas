import {figure} from './people.ts';
import {step,walkers,type Person} from './walk.ts';
import type {Picture} from './view.ts';

export const cast=['search','laugh','peer','ice','ring','child','white'] as const;
export function walk(f:Picture,id:Person,x:number,y:number,k:number,travel:number,turn=0,gesture=0){
  const phase=travel/walkers[id].stride;
  // Negative phases use the walking arm swing. At a whole stride the
  // planted boot stays at the same point when the cycle wraps.
  const t=phase%2-4;
  const pose=step(id,t);
  const parts:{key:string,x:number,y:number,angle:number,w:number,h:number,shear:number,alpha:number}[]=[];
  figure((key,u,v,angle=0,w=1,h=w,shear=0,alpha=1)=>{
    parts.push({key,x:u-pose.x,y:v+t*walkers[id].rise,angle,w,h,shear,alpha});
  },id,pose,turn,0,gesture,0,.32);
  f.art.push({parts,x,y,k,alpha:1});
}

export function water(f:Picture,x:number,y:number,w:number,h:number,t:number){
  f.image('spa',x,y,w,h);
  f.image('mist',x+w*(.14+.09*t),y-h*.13,w*.33,h*.48,0,.48);
}

// Coordinates are measured from the centre of the water plate, not its rim.
export function swimmer(f:Picture,j:number,x:number,y:number,width:number,t:number,splash=0,rise=1){
  const h=width*(f.small?.75:1500/640);
  const bob=Math.sin(t*16+j*7);
  f.image('swim-'+cast[j],x,y-h*(.32+.02*bob),width,h*.81,bob*2,1,rise);
  f.image('ripples',x,y,width*(1.1+.12*bob),h*.19);
  if(splash>0)f.image('splash',x,y+h*.03,width*(1.45-splash*.15),h*.44*splash);
}
