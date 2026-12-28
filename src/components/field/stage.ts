export type Stamp = (key:string,x:number,y:number,scale?:number,alpha?:number,sy?:number,angle?:number,shear?:number)=>void;
export type Stroke = (d:string,c:string,w:number,a?:number)=>void;
export type View = {w:number;h:number;small:boolean;bottom:number;copy:number};
const {min,max}=Math;
export const clamp=(n:number)=>max(0,min(1,n));
export function ease(n:number,a:number,b:number){
  const t=clamp((n-a)/(b-a));
  return t*t*(3-2*t);
}

