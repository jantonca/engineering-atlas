export type Scene='predict'|'invent'|'ground'|'context'|'cost';
export const starts={
  predict:[0,.13,.49,.62,.86],
  invent:[0,.19,.39,.65,.82],
  cost:[0,.2,.4,.6,.8],
  context:[0,.19,.43,.64,.79],
  ground:[0,.18,.36,.64,.81],
};
const clamp=(p:number)=>Math.max(0,Math.min(1,p));
export function interval(p:number,start:number,end:number){
  const t=clamp((p-start)/(end-start));
  return t*t*(3-2*t);
}
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export type Point=[number,number];
export type Layer={aboveWater?:number,name:string,x:number,y:number,w:number,h:number,angle:number,alpha:number};
export type Label={text:string,x:number,y:number,size:number,kind:string,angle:number,alpha:number};
export type Path={d:string,fill:string,alpha:number,width:number};
type Puppet={x:number,y:number,k:number,alpha:number,parts:{
  key:string,x:number,y:number,angle:number,w:number,h:number,shear:number,alpha:number
}[]};

// Positions are percentages of the composed picture. Only the scenery can
// stretch to the viewport. Labels stay in HTML at their natural proportions.
export function frame(small:boolean){
  const art:(Layer|Path|Puppet)[]=[], labels:Label[]=[];

  function image(name:string,x=50,y=50,w=100,h=100,angle=0,alpha=1,aboveWater=1){
    if(alpha>.001)art.push({name:small&&name.startsWith('@')?'m-'+name.slice(1):name.replace('@',''),x,y,w,h,angle,alpha,aboveWater});
  }
  // Round strokes use design pixels so that paths have the same width
  // around a bend in the canvas and in the pre-rendered still.
  function line(d:string,fill:string,width:number){
    if(width>.05)art.push({d,fill,width,alpha:1});
  }
  function label(text:string,x:number,y:number,px:number,kind='',angle=0,alpha=1){
    if(alpha>.001)labels.push({text,x,y,size:px,kind,angle,alpha});
  }
  return {art,labels,image,line,label,small};
}
export type Picture=ReturnType<typeof frame>;
export function position({x,y,size,angle,alpha,kind}:Label){
  // Keep percent coordinates to a fraction of a screen pixel in the static HTML.
  let style=`left:${Math.round(x*100)/100}%;top:${Math.round(y*100)/100}%;--fs:${size}`;
  if(angle)style+=`;rotate:${Math.round(angle*100)/100}deg`;
  if(kind==='score'||alpha<1)style+=`;${kind==='score'?'--written':'opacity'}:${alpha}`;
  return style;
}
