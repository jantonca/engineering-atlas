import {marks,honest,question} from './story.ts';
import {frame,interval,mix,type Picture} from './view.ts';

function rack(f:Picture,t:number,lift:number){
  const {small:s,image,label}=f;
  const towns=['Fellau','Lunsee','Talpin','Nival','Rosalp','Vesca','Avel'];
  const rows=s?5:3,cols=s?4:7,width=s?22.8:13.1,height=s?13:21;
  const stack=interval(lift,.42,.62);
  for(let row=0;row<rows;row++){
    const y=(row+.5)*100/rows;
    image('wire',50,y-height*.51,100,2);
    for(let col=0;col<cols;col++){
      const index=row*cols+col,x=5+(col+.5)*90/cols;
      const empty=index===10;
      const p=interval(lift,index*.009,.16+index*.009);
      const turn=Math.sin(index*23)*5+12*Math.exp(-(((t*12-col-row*.48-1)/1.6)**2));
      if(!empty&&!p){
        if(index%3===1)label(towns[Math.floor(index/3)],x,y+height*.29,s?14:25,'postmark',turn);
        image('card'+(index>10?index-1:index),x,y,width,height,turn);
      }
      image('clip',x,y-height*.42,(s?4.7:2.2)*(empty?1.7:1),(s?5.5:8)*(empty?1.6:1),empty?12:-4+8*p);
    }
  }
  if(lift===0)return;
  // Detached cards pass in front of the wires. Ten staggered corners
  // remain visible until the entire stack comes into register.
  for(let j=0;j<rows*cols;j++){
    if(j===10)continue;
    const p=interval(lift,j*.009,.16+j*.009);
    if(!p)continue;
    const x=5+(j%cols+.5)*90/cols,y=(Math.floor(j/cols)+.5)*100/rows;
    const fan=(j%10-4.5)*(1-stack);
    image('card'+(j>10?j-1:j),mix(x,51+fan*(s?4.5:4),p),
      mix(y,50+Math.abs(fan)*3-11*Math.sin(Math.PI*p),p),
      mix(width,s?40:23,p),mix(height,s?22:35,p),mix(Math.sin(j*23)*5,fan*6,p));
  }
  if(stack>0){
    image(lift<.6?'blur':'pattern',51,50,mix(s?40:23,s?97:55,stack),
      mix(s?22:35,s?53:83,stack),-3*stack);
  }
}
function imaginary(f:Picture,t:number){
  const {small:s,image,label}=f;
  const paint=interval(t,.02,.24),peel=interval(t,.33,.64);
  const w=s?95:54,h=s?49:81;
  image('wire',50,s?30:15,100,2);
  image('bare',52,56,w,h,-2);
  const rise=peel*h*.32;
  // The tracing is clear beyond the paint. Its lifted lower edge
  // curls towards the clip, leaving the original hollow exposed.
  if(paint)image('dream',52,56-rise+(1-paint)*h*.16+peel*h*.045,w,h*paint*(1-peel*.26),-2);
  if(peel>0)image('curl',51,56+h*.25-rise,w*.887,h*.26*peel,-2);
  image('clip',50,s?33:20,s?8:4,s?12:18);
  label(question,50,s?12:8,s?22:32,'question');
}

function grade(f:Picture,x:number,y:number,value:number,time:number,change:number){
  const {small:s,line,label}=f;
  const sx=s?7.8:15,sy=s?10.4:6.4,r=s?59:78;
  const angle=interval(time,0,.59);
  const ink='#394677';
  if(angle>0){
    let d='';
    for(let i=0;i<=32;i++){
      const a=-1.36+angle*i*.204;
      d+=(i?'L':'M')+(x*sx+r*Math.cos(a))+' '+(y*sy+r*1.07*Math.sin(a));
    }
    line(d,ink,s?4:5);
  }
  const amount=interval(time,.42,1);
  const move=interval(change,0,.4);
  const old=x-(s?3.8:2.1)*move;
  if(amount>0)label(String(value),old,y,s?29-9*move:76-25*move,'score',0,amount);
  if(change>0){
    const cross=interval(change,.19,.59);
    const r=s?16:21;
    if(cross)line(`M${old*sx-r} ${y*sy+r}l${2*r*cross} ${-2*r*cross}`,ink,5);
    label(String(marks[1].points[1]).replace('-','−'),x+(s?2.7:1.3),y,s?21:55,'score',0,interval(change,.54,1));
  }
}
function exams(f:Picture,i:number,t:number){
  const {small:s,image,label}=f;
  const change=i===4?interval(t,.02,.41):0;
  const y=(s?49:52)-change*(s?12:9),h=s?32:61,w=s?31:23;
  image('wire',50,y-h*.49,100,2);
  for(const [j,item] of marks.entries()){
    const x=50+(j-1)*(s?31:28),a=[-4,1,4][j];
    image('exam',x,y,w,h,a);
    image('clip',x,y-h*.43,s?5:2,s?7:11,a);
    const word=change>.5&&j===2?'Right':item.answer;
    label(s?word.replace(' ','\n'):word,x,y-h*.24,s?16:36,'',a);
    grade(f,x-.65,y+h*.09,item.points[0],i===4?1:(t-j*.21)/.22,j===1?change:0);
  }
  if(i===4){
    const p=interval(t,.28,.62),dy=48*(1-p);
    image('wire',50,(s?60:76)+dy,100,2);
    image('plain',51,(s?75:88)+dy,s?85:51,s?30:22,-2);
    image('clip',50,(s?62:78)+dy,s?6:2,s?8:9,-3);
    label(honest.replace('. ',s?'.\n':'. '),50,s?75:89,s?25:36,'hand',-2,interval(p,.95,1));
  }
}
export function invent(i:number,t:number,s:boolean){
  const f=frame(s);
  f.image('@rack');
  if(i<2)rack(f,i===0?t:1,i===1?t:0);
  else if(i===2)imaginary(f,t);
  else exams(f,i,t);
  return f;
}
