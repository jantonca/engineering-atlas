import {uphill,downhill,forks,villageForks,question,pool,springs} from './story.ts';
import {frame,interval,mix,type Picture,type Point} from './view.ts';
import {cast,walk,swimmer,water} from './figures.ts';
import {terrain,type Trail} from './trails.ts';

const between=([x,y]:Point,[u,v]:Point,t:number):Point=>[mix(x,u,t),mix(y,v,t)];
const bank=(share:number)=>9+share*1.96;
const uphillGroup=['child','ring','white'] as const;
const downhillGroup=cast.slice(0,4);

function line(f:Picture,pieces:readonly string[],count:number,x:number,y:number,advance=0){
  const {small:s,label}=f;
  const prior=pieces.slice(0,count-1).join(''),last=pieces[count-1].trim();
  const size=s?24:44;
  const at=x+(prior.length-last.length)*(s?1.02:.5)-Math.sin(advance*Math.PI)*(s?2:1);
  if(prior)label(prior,at,y,size,'piece earlier');
  label(last,at+(pieces[count-1].startsWith(' ')?(s?1.2:.55):0),y,size,'piece fresh latest');
}

function slope(f:Picture,d:number,down:boolean){
  const {small:s,image}=f;
  const t=d/6;
  if(s){
    const shift=(down?-1:1)*(t-.5);
    image('@fork',50-20*t,50+shift*3,160,104);
    image('fir',11-1.7*t,43+shift*5-(down?18*t**8:0),16,22);
    image('fir',17-1.7*t,46+shift*5-(down?18*t**8:0),9,13);
    image('fir',90-1*t,54+shift*8,17,23);
    image('fir',84-2*t,59+shift*8,11,15);
  }else{
    image('@fork',50-30*t,50+(down?-22:22)*(t-.5),160,124);
    image('fir',34-64*t,32+14*t,10,38);
    image('fir',92-87*t,103,13,43);
  }
}
function fork(f:Picture,progress:number,down:boolean,approach=1){
  const {small:s,label,image}=f;
  const table=down?villageForks:forks,pieces=down?downhill:uphill;
  const times=down?[.05,.32,.394,.456,.505,.55,.59]:[0,.16,.30,.42,.52,.60,.67];
  const step=Math.max(0,times.filter(t=>t<=progress).length-1);
  const local=(progress-times[step])/((times[step+1]??1)-times[step]);
  const pick=step===6?0:interval(local,.30,.88);
  const travel=step+pick,finish=down?interval(progress,.585,.69):0;
  slope(f,travel,down);
  const root:Point=s?[55,56]:[44,67];
  const crest=17.3+(down?-3:3)*(travel/6-.5);
  const ends:Point[]=s?[[2,crest],[33,crest],[69,crest],[98,crest-1]]:[[51,-6],[78,-6],[106,17],[107,68]];
  const points:Point[]=s?[[18,28],[39,25],[64,25],[86,30]]:[[50,17],[68,19],[83,37],[87,67]];
  const trails:Trail[]=[];
  const next=table[step+1];
  const picked=step<6?table[step].findIndex(b=>b.word===pieces[step+1].trim()):-1;
  const origin:Point=s?[11,78]:[-10,82];
  const merge=interval(pick,.79,1);
  const start=between(between(root,s?[17,77]:[12,76],pick),origin,merge);
  const target=points[picked]??root;
  const joint=between(ends[picked]??root,between(target,root,Math.sqrt(pick)),interval(pick,0,.23));
  const centre=between(root,s?[34,41]:[26,56],finish);
  const fill=interval(local,.21,.68);
  const grow=interval(local,.52,.99);
  const bed:Trail=s?{from:origin,to:start,bend:4,width:181,prints:1}:
    {from:origin,to:start,bend:-16,width:194,prints:1};
  const rear=between(bed.from,s?[-6,34]:[-5,68],finish);
  const elbow=between([12,90],[-24,56],finish);
  if(s&&finish<1)trails.push({from:[112,94+finish*95],to:elbow,width:133*(1-finish),bend:19,prints:1},
    {from:elbow,to:rear,width:143*(1-finish),bend:16,prints:1});
  const fan=(index:number,origin:Point,k:number,arriving:boolean)=>{
    if(k<=0)return;
    table[index].forEach(({share,word},i)=>{
      if(!arriving&&i===picked&&pick>0)return;
      const [x,y]=points[i];
      const end=between(origin,ends[i],arriving?k:1);
      trails.push({from:origin,to:end,taper:s?1:0,bend:[-13,26,24,-24][i]*k,width:bank(share)*k,drift:arriving?0:1-k});
      label(word+'\n'+share+'%',x,y,s?18:35,'choice',s?0:[-6,-8,-9,3][i],interval(k,.28,.87));
    });
  };
  if(finish<1){
    if(step<6||!down)fan(step,start,step===6?1:(1-fill)*(.7+.3*approach),false);
    if(pick>0){
      const item=table[step][picked];
      trails.push({from:start,to:joint,taper:s?1-interval(pick,0,.23):0,bend:mix([-13,26,24,-24][picked],mix(3,bed.bend,merge),interval(pick,0,.18)),width:mix(bank(item.share),bed.width,interval(pick,0,.46)),prints:1});
      const tail=between(target,joint,pick);
      if(pick<.42)label(item.word,tail[0],tail[1],s?24:44,'piece picked',0,1-interval(pick,.18,.4));
    }
    if(next)fan(step+1,joint,grow,true);
    if(!finish&&merge<1)trails.push(bed);
  }
  if(finish>0){
    const a=centre,b=between(root,s?[64,70]:[75,68],finish);
    const c:Point=s?[105,15]:[70,-6];
    const [hot,village]=table[0];
    const open=interval(finish,0,.36);
    trails.push({from:rear,to:a,bend:mix(bed.bend,-15,finish),width:mix(bed.width,124,finish),prints:1},
      {from:a,to:between(a,c,open),taper:s?1:0,bend:55*open,width:bank(hot.share)*open,prints:-1},
      {from:a,to:b,bend:-14,width:bank(village.share),prints:1});
    label(hot.word+' '+hot.share+'%',s?54:44,s?25:21,s?22:37,'piece',0,finish);
    label(village.word+' '+village.share+'%',s?50:31,s?56:61,s?21:38,'piece picked',0,interval(finish,.7,1));
  }
  terrain(f,trails,travel*(s?160:278));
  if(finish>0)water(f,mix(135,s?63:80,finish),s?69:63,s?65:35,s?23:37,finish);
  const group=down?downhillGroup:uphillGroup;
  group.forEach((id,i)=>{
    const position=i/(group.length-1);
    const scale=s?(down?.49:.54):.64;
    const stride=(1-approach)*-96+travel*(s?160:278);
    const lunge=Math.sin(Math.PI*pick);
    const rest=s?(down?11+position*39:14+position*36):11+position*26;
    const x=rest+lunge*(s?2:5)-(1-approach)*4;
    const base=s?78-position*14:78-position*8;
    // The lead boot steps onto the winning bank. The others reach
    // the same bend later, in single file.
    const into=interval(pick,.21,.47)*(1-interval(pick,.77,1));
    const along=Math.max(0,Math.min(1,(x-start[0])/Math.max(9,joint[0]-start[0])));
    const climb=mix(start[1],joint[1],along);
    const y=mix(base,Math.min(base+3,Math.max(base-12,climb)),into);
    // On the tight downhill bend the whole line moves left together.
    const shift=s&&down?Math.max(-5,Math.min(0,joint[0]-50)):Math.min(0,joint[0]-x);
    const u=mix(x+into*shift,s?11+i*13:39+i*8,finish);
    const v=mix(y,s?39+i*3.2:63+i*2,finish);
    const k=scale*(1-.26*finish);
    image('foot-shadow',u-3,v+1,s?18:12,s?3:6);
    walk(f,id,u,v,k,(stride+(x-rest)*(s?7.8:15)+finish*(s?204:352))/scale);
  });
  label(question,s?50:18,s?6:10,s?19:30,'question');
  if(finish>0)label(pool,s?50:mix(23,47,finish),mix(s?91:85,s?90:91,finish),s?23:44,'piece');
  else line(f,pieces,step+1+(pick>.46?1:0),s?51:23,s?91:85,pick);
}

function tokens(f:Picture,t:number){
  const {small:s,image,label}=f;
  const p=interval(t,.08,.57);
  image('@valley');
  for(const j of [0,1]){
    const side=j?1:-1,x=50+side*((s?20:12)+p*3);
    image('board-'+j,x,(s?45:46)-p*side*2,s?40.25:24.1,s?27:48,side*7*p);
    const centre=50- (s?2:1);
    const offset=j?(s?8.5:4.5):(s?6.6:3.4);
    label(uphill[2+j].trim(),mix(centre,x-side*offset,p),(s?40:37)-p*side*2,
      s?49:100,'board-text '+(j?'latest':'earlier'),side*7*p);
  }
  const xs=s?[14,32,49,67,86,10,28,46,59.5,75,89]:[12.7,19.9,26.9,34.4,41.9,48.4,57.5,66.7,73.55,81.4,88.3];
  uphill.forEach((piece,i)=>label(piece.trim(),xs[i],s?(i<5?67:78):80,i===10?(s?22:43):(s?19:37),'token'+(i===10?' stop':'')));
}

function destinations(f:Picture,t:number){
  const {small:s,image,label}=f;
  const p=interval(t,0,.58);
  image('@split');
  terrain(f,[{from:s?[96,83]:[50,107],to:s?[66,45]:[73,67],bend:s?-58:18,width:75,prints:1},
    {from:s?[96,83]:[50,107],to:s?[66,70]:[20,60],bend:27,width:81,prints:1}]);
  uphillGroup.forEach((id,j)=>{
    const progress=interval(t,.05*j,.42+.06*j);
    const x=(s?15:44)+j*(s?16:10)-(s?9:12)*(1-progress);
    walk(f,id,x,(s?52:59)+4*(1-progress),s?.39:.54,(progress-1)*360,
      Math.round(3*interval(progress,.56,1)),j===2?progress:0);
  });
  const x=s?47:20,y=s?69:55;
  water(f,x,y,s?82:37,s?28:40,p);
  for(let i=0;i<downhillGroup.length;i++){
    const enter=interval(t,i*.11,i*.11+.31);
    const u=x+(i-1.5)*(s?16:7);
    if(enter>0)swimmer(f,i,u,y+(i%2)*(s?4:7)+2,s?16:8,t,Math.sin(Math.PI*enter),enter);
  }
  label(springs.replace(' 40','\n40'),s?50:81,s?8:81,s?21:31,'piece');
  label(pool,s?49:15,s?88:86,s?20:31,'piece');
}
export function predict(i:number,t:number,s:boolean){
  const f=frame(s);
  if(i===2)tokens(f,t);
  else if(i===4)destinations(f,t);
  else fork(f,i===0?0:t,i===3,i===0?interval(t,0,.59):1);
  return f;
}
