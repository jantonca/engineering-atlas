export type Scene='predict'|'invent'|'ground';
export const starts={
  predict:[0,.13,.49,.62,.86],
  invent:[0,.19,.39,.65,.82],
  ground:[0,.18,.36,.64,.81],
};
const clamp=(p:number)=>Math.max(0,Math.min(1,p));
export function interval(p:number,start:number,end:number){
  const t=clamp((p-start)/(end-start));
  return t*t*(3-2*t);
}
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export type Point=[number,number];
export type Layer={name:string,x:number,y:number,w:number,h:number,angle:number,alpha:number};
export type Label={text:string,x:number,y:number,size:number,kind:string,angle:number,alpha:number};
export type Path={d:string,fill:string,alpha:number};

// Positions are percentages of the composed picture. Only the scenery can
// stretch to the viewport. Labels stay in HTML at their natural proportions.
export function frame(small:boolean){
  const art:(Layer|Path)[]=[], labels:Label[]=[];
  const unit=small?390:1500;
  function image(name:string,x=50,y=50,w=100,h=100,angle=0,alpha=1){
    if(alpha>.001)art.push({name:small&&name.startsWith('@')?'m-'+name.slice(1):name.replace('@',''),x,y,w,h,angle,alpha});
  }
  function path(d:string,fill:string,alpha=1){
    if(alpha>.001)art.push({d,fill,alpha});
  }
  function label(text:string,x:number,y:number,px:number,kind='',angle=0,alpha=1){
    if(alpha>.001)labels.push({text,x,y,size:px*100/unit,kind,angle,alpha});
  }
  return {art,labels,image,path,label,small};
}
export type Picture=ReturnType<typeof frame>;
export function position({x,y,size,angle,alpha}:Label){
  return `left:${x}%;top:${y}%;--fs:${size}cqw;rotate:${angle}deg;opacity:${alpha}`;
}
