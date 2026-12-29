import {marks,honest,question} from './story.ts';
import {frame,interval,mix,type Picture} from './view.ts';

function rack(f:Picture,t:number,lift:number){
  const {small:s,image,label}=f;
  const towns=['Fellau','Lunsee','Talpin','Nival','Rosalp','Vesca','Avel'];
  const rows=s?5:3,cols=s?4:7,width=s?22.8:13.1,height=s?13:21;
  for(let row=0;row<rows;row++){
    const y=(row+.5)*100/rows;
    image('wire',50,y-height*.51,100,2);
    for(let col=0;col<cols;col++){
      const index=row*cols+col,x=5+(col+.5)*90/cols;
      const empty=index===10;
      const turn=Math.sin(index*23)*5+12*Math.exp(-(((t*12-col-row*.48-1)/1.6)**2));
      const p=interval(lift,.015*(col+row),.5+.013*col);
      if(!empty){
        if(index%3===1){
          label(towns[Math.floor(index/3)],x,y+height*.29,s?14:25,'postmark',turn,1-interval(lift,0,.17));
        }
        image('card'+(index>10?index-1:index),mix(x,50,p),mix(y,50,p),mix(width,43,p),mix(height,43,p),turn+p*19,1-interval(p,.6,1));
      }
      image('clip',x,y-height*.42,(s?4.7:2.2)*(empty?1.7:1),(s?5.5:8)*(empty?1.6:1),empty?12:-4,1-lift);
    }
  }
}
function imaginary(f:Picture,t:number){
  const {small:s,image,label}=f;
  const paint=interval(t,.04,.28),peel=interval(t,.33,.47)-interval(t,.53,.66);
  const w=s?95:54,h=s?49:81;
  image('wire',50,s?30:15,100,2);
  image('bare',52,56,w,h,-2);
  image('dream',52+34*(1-paint)-4*peel,56-(s?23:33)*peel,w,h,-2-peel*8,paint*(1-.34*peel));
  image('clip',50,s?33:20,s?8:4,s?12:18);
  label(question,50,s?12:8,s?22:32,'question');
}
function exams(f:Picture,i:number,t:number){
  const {small:s,image,label}=f;
  const change=i===4?interval(t,.03,.37):0;
  const y=(s?49:52)-change*(s?12:9),h=s?32:61,w=s?31:23;
  image('wire',50,y-h*.49,100,2);
  for(const [j,item] of marks.entries()){
    const x=50+(j-1)*(s?31:28),a=[-4,1,4][j];
    image('exam',x,y,w,h,a);
    image('clip',x,y-h*.43,s?5:2,s?7:11,a);
    const word=change>.5&&j===2?'Right':item.answer;
    label(s?word.replace(' ','\n'):word,x,y-h*.24,s?16:36,'',a);
    label(String(item.points[change>.5?1:0]).replace('-','−'),x-1,y+h*.09,s?29:76,'score',a);
  }
  if(i===4){
    const p=interval(t,.25,.58),dy=(s?8:3)*(1-p);
    image('wire',50,s?60:78,100,2,0,p);
    image('plain',51,(s?75:88)+dy,s?85:51,s?30:22,-2,p);
    image('clip',50,(s?62:81)+dy,s?6:2,s?8:10,-3,p);
    label(honest.replace('. ',s?'.\n':'. '),50,(s?75:88)+dy,s?25:38,'hand',-2,p);
  }
}
export function invent(i:number,t:number,s:boolean){
  const f=frame(s);
  f.image('@rack');
  if(i<2){
    const lift=i===1?interval(t,0,.66):0;
    rack(f,i===0?t:1,lift);
    if(i===1){
      const p=interval(t,.25,.61);
      f.image('blur',52,52,s?97:55,s?53:83,-5,interval(t,.18,.34)*(1-p));
      f.image('pattern',52,52,s?97:55,s?53:83,-5,p);
    }
  }else if(i===2)imaginary(f,t);
  else exams(f,i,t);
  return f;
}
