import {uphill,downhill,forks,villageForks,question,pool,springs} from './story.ts';
import {frame,interval,mix,type Picture,type Point} from './view.ts';

const blue='#afbdda';
function branch(f:Picture,index:number,share:number,opacity:number,grow:number,tread:number){
  const {small:s,path,image}=f;
  const [x,y]=s?[40,61]:[60,56];
  const [u,v,bend]=(s?[[4,105,-7],[34,109,-5],[69,106,3],[106,83,11]]:
    [[36,-5,-4],[60,-8,7],[87,-6,-3],[103,56,2]])[index];
  const at=(t:number):Point=>[mix(x,u,t)+bend*t*(1-t)*3,mix(y,v,t)+t*(1-t)*(index===3?19:0)];
  const [a,b]=at(grow),[c,d]=at(grow/2);
  const cx=2*c-(x+a)/2,cy=2*d-(y+b)/2;
  // Offset both banks perpendicular to the branch in picture space.
  const ratio=s?.75:1500/640,angle=Math.atan2(v-y,(u-x)*ratio);
  const width=share*(s?.20:.29),dx=width*Math.sin(angle)/ratio,dy=-width*Math.cos(angle);
  const bank=(k:number)=>`Q${cx+dx*k} ${cy+dy*k} ${a+dx*k*.25} ${b+dy*k*.25}`;
  const shape=`M${x+dx} ${y+dy}${bank(1)}L${a-dx*.25} ${b-dy*.25}Q${cx-dx} ${cy-dy} ${x-dx} ${y-dy}Z`;
  path(shape,blue,opacity);
  path(`M${x+dx} ${y+dy}${bank(1)}Q${cx+dx*.7} ${cy+dy*.7} ${x+dx*.89} ${y+dy*.89}Z`,'#8496bf',opacity*.7);
  // Snow breaks along the edges. The chosen trail gets deep boot marks.
  for(let i=0;i<4*grow;i++){
    const p=(i+.32)/4,[px,py]=at(p),side=(1-p*.72)*(i%2?1:-1);
    image('dust',px+side*dx,py+side*dy,s?18:10,s?3:5,angle*57.3,opacity*.83);
  }
  for(let i=0;i<18*grow;i++){
    const t=i/18,[px,py]=at(t),lane=(1-t*.7)*(.4+.45*(i%3))*(i%2?-1:1);
    const k=t<tread?1.83:1.15;
    image('boot',px+lane*dx*.8,py+lane*dy*.8,(s?3:1.66)*k,(s?1.14:1.9)*k,angle*57.3+i%4*5,opacity*(t<tread?1:.52));
  }
}
function prefix(f:Picture,pieces:readonly string[],n:number){
  const {small:s,label}=f;
  const prior=pieces.slice(0,n-1).join(''),last=pieces[n-1].trim();
  const end=s?48:55;
  const w=(s?1.29:.72)*last.length;
  if(prior)label(prior,s?45:31,s?53.6:78,s?22:48,'piece',s?-1:-5);
  label(last,prior?end-w*.58:s?45:52,s?62:63,s?25:49,'piece fresh',s?-8:-20);
}
function loop(f:Picture,progress:number,down:boolean){
  const {small:s,image,label}=f;
  const choices=down?villageForks:forks,pieces=down?downhill:uphill;
  const times=down?[.11,.32,.407,.49,.56,.62,.68]:[0,.16,.3,.42,.52,.6,.67];
  const step=Math.max(0,times.filter(t=>t<=progress).length-1);
  const local=(progress-times[step])/((times[step+1]??1)-times[step]);
  image('@fork');
  const points=s?[[12,85],[36,90],[62,86],[86,77]]:[[44,17],[62,18],[78,22],[88,54]];
  const picking=step<6?interval(local,.23,.93):0;
  // The camera stays at the latest junction. Bring the new banks up
  // behind the approaching word, before the old banks disappear.
  const next=choices[step+1],open=interval(local,.63,1);
  if(next&&open>0){
    next.forEach(({word,share},i)=>{
      const [x,y]=points[i];
      branch(f,i,share,open,open,0);
      label(word+'\n'+share+'%',x,y,s?19:36,'choice',s?0:[8,-5,-10,4][i],interval(open,.36,1));
    });
  }
  if(step<6||!down){
    choices[step].forEach(({word,share},i)=>{
      const win=word===pieces[step+1].trim();
      const opacity=win?1:1-picking;
      const [px,py]=points[i];
      const shift=win?interval(picking,.43,1):0;
      branch(f,i,share,opacity*(1-shift*.94),1-shift*.84,win?picking:0);
      const chosen=win&&picking>.32;
      label(chosen?word:word+'\n'+share+'%',mix(px,s?46:53,shift),mix(py,s?62:63,shift),s?19:36,
        chosen?'piece fresh':'choice',s?0:[8,-5,-10,4][i]*(1-shift),opacity);
    });
  }else{
    const {path}=f;
    path(s?'M32 64Q29 87 77 93L82 84Q47 82 48 59Z':
      'M55 53Q73 49 82 75L77 82Q65 61 57 67Z',blue);
    for(let j=0;j<15;j++){
      const p=j/15;
      image('boot',s?40+24*p*p:57+18*p,s?64+24*p:59+14*p*p,s?5:2,2,24+j%2*9);
    }
    choices[0].slice(0,2).forEach(({word,share},j)=>{
      label(word+' '+share+'%',s?(j?31:19):(j?69:48),s?(j?83:71):(j?39:20),s?21:42,'piece'+(j?' picked':''));
    });
    image('spa',s?77:84,s?87:67,s?45:32,s?15:33);
  }
  f.path(s?'M31 60Q45 52 53 62L49 68L30 67Z':'M53 55L60 46Q65 49 64 61L58 67L52 63Z',blue);
  image('wait',s?36:24,s?39:47,s?72:37,s?27:44);
  label(question,s?48:18,s?8:10,s?21:32,'question');
  if(down&&step===6){
    label(pool,s?45:33,s?54:77,s?23:46,'piece',s?-1:-6);
  }else if(picking>.32){
    const prior=pieces.slice(0,step+1).join('');
    label(prior,s?45:31,s?53.6:78,s?22:48,'piece',s?-1:-5);
  }else prefix(f,pieces,step+1);
}
function tokens(f:Picture){
  const {small:s,image,label}=f;
  image('@valley');
  for(const j of [0,1]){
    const x=50+(j?1:-1)*(s?22:14);
    image('sign',x,s?45:51,s?44:27,s?27:48,j?6:-5);
    label(uphill[2+j].trim(),x,s?40:42,s?52:108,'board-text',j?4:-7);
  }
  const xs=s?[12,32,49,67,87,10,33,56,71,86,96]:[8,17,25,34,43,51,63,74,82,91,97];
  uphill.forEach((piece,i)=>label(piece.trim(),xs[i],s?(i<5?69:80):81,s?21:39,'token'+(i===10?' fresh':'')));
}
function destinations(f:Picture){
  const {small:s,image,label,path}=f;
  image('@split');
  path(s?'M43 104Q8 55 74 37Q30 62 67 104Z':'M44 104Q52 70 79 58Q60 74 56 105Z',blue);
  path(s?'M44 105Q36 96 16 76Q53 88 68 105Z':'M46 104Q44 82 16 70Q52 72 56 104Z',blue);
  for(let i=0;i<10;i++){
    const u=i/10;
    image('boot',s?51-u*6:51+u*u*22,s?98-56*u:99-36*u,s?5:2,2.4,-48+i%2*9);
    image('boot',s?52-u*25:48-u*20,s?99-u*22:99-u*27,s?5:2,2.4,36+i%2*9);
  }
  image('lost',s?26:54,s?47:43,s?45:32,s?23:49);
  image('lucky',s?47:20,s?70:56,s?81:38,s?28:39);
  label(s?springs.replace(' 40','\n40'):springs,s?52:69,s?8:83,s?20:32,'piece');
  label(pool,s?49:22,s?87:83,s?19:32,'piece');
}
export function predict(i:number,t:number,s:boolean){
  const f=frame(s);
  if(i===2)tokens(f);
  else if(i===4)destinations(f);
  else loop(f,i===0?-1:t,i===3);
  return f;
}
