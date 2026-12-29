import {bill,exchange,input,money,num,output,prefix,thinking} from './budget.ts';
import {notice} from './story.ts';
import {terrain,type Trail} from './trails.ts';
import {frame,interval,mix,type Picture,type Point} from './view.ts';

function crew(f:Picture,[x,y]:Point,t:number){
  const {image,small:s}=f;
  const lift=Math.sin(t*Math.PI*12),angle=lift*32;
  const w=s?8:4.1,h=s?8:12.5;
  image('worker',x-w*.62,y-h*(.43+.07*lift),w,h,lift*7);
  image('shovel',x-w*.035,y+h*(-.24+.08*lift),w*.87,h*.16,angle);
  image('flurry',x+w*.44,y+h*(-.19+.22*lift),w*.68,h*.3,angle);
}

function receipt(f:Picture,cached:number,reason:number,readTokens:number,written:number){
  const {image,label,small:s}=f;
  const {saved,read,write,sum}=bill(cached,reason,readTokens,written);
  const x=s?74:20,y=s?20:30;
  image('receipt',x,y,s?48:26,s?36:60,-3);
  const lines=[cached?'Cached  '+money(saved):'1,000 visits','Read  '+money(read),'Write  '+money(write)];
  label(lines.join('\n'),x-1,y-(s?6:10),s?16:31,'',-3);
  label(money(sum),x,y+(s?5:9),s?24:46,'board-text',-3);
}

function compare(f:Picture,t:number){
  const {label,small:s}=f;
  const dig=interval(t,.03,.62);
  const first:Point=s?[13,27]:[13,41],last:Point=s?[28,69]:[25,79];
  const one:Point=[mix(first[0]+5,s?49:42,interval(t,0,.22)),first[1]];
  const two:Point=[mix(last[0],s?86:88,dig),last[1]];
  const trails:Trail[]=[{from:first,to:one,bend:0,width:50,prints:1},{from:[first[0],last[1]],to:two,bend:31,width:63,prints:1}];
  for(let j=0;j<3;j++){
    const x=last[0]+j*16,k=interval(t,.15+j*.09,.4+j*.09);
    if(k>0)trails.push({from:[x,last[1]-2],to:[x+14*k,last[1]+(j%2?1:-1)*k*12],bend:-14*k,width:35});
  }
  terrain(f,trails);
  crew(f,one,t);
  crew(f,two,t+.04);
  label('When does the pool open?',s?50:27,s?13:20,s?20:34,'ticket');
  label(s?"We are seven, one can’t swim,\ntwo want the late bus.\nWhen should we go?":"We are seven, one can’t swim, two want\nthe late bus. When should we go?",s?50:70,s?45:40,s?18:33,'ticket');
  label(notice.opens,s?73:53,s?27:20,s?23:39,'answer',0,interval(t,.12,.27));
  label('Swim before '+notice.closes+' on the shallow left.'+(s?'\n':' ')+'Check the last bus first.',s?50:57,s?90:92,s?16:27,'answer',0,interval(t,.48,.66));
}

export function cost(i:number,t:number,s:boolean){
  const f=frame(s),{label,image}=f;
  image('@aerial');
  if(i===4){compare(f,t);return f}
  const time=i===2,trial=i===3;
  const fall=time?interval(t,.04,.28):0,restore=time?interval(t,.44,.66):0;
  const cached=i===0||fall>.48&&restore<.65?0:prefix;
  const progress=trial?interval(t,.04,.45):0;
  const reason=Math.round(thinking*progress);
  const read=i<2?interval(t,.01,i===0?.31:.19):1;
  const dig=trial?interval(t,.45,.65):i<2?interval(t,i===0?.32:.21,.66):1;
  const writing=(Math.floor(dig*8)+interval(dig*8%1,.18,.92))/8;
  const end=input+output;
  const a:Point=s?[16,15]:[12,80],b:Point=s?[73,82]:[92,28];
  const at=(n:number):Point=>[mix(a[0],b[0],n/end),mix(a[1],b[1],n/end)];
  const width=s?43:62;
  const open=time?1-fall+restore:i===0?read:1;
  const clear=Math.max(i===1?prefix:0,input*read);
  const paths:Trail[]=[];
  if(open>0)paths.push({from:at(time?input*(1-open):0),to:at(clear),bend:0,width,prints:-1});
  if(writing&&open>.001)paths.push({from:at(input),to:at(input+output*writing*(time?open:1)),bend:0,width:width*.89,prints:1});
  if(trial){
    const [x,y]=at(input);
    const dx=(b[0]-a[0])*thinking/end,dy=(b[1]-a[1])*thinking/end;
    // Rotate a branch of the same length in design pixels.
    const ratio=s?1040/780:640/1500;
    const u:Point=[x-dy*ratio*progress,y+dx/ratio*progress];
    if(progress>0)paths.push({from:[x,y],to:u,width:width*.57,bend:0,prints:1});
    terrain(f,paths);
    crew(f,[u[0]-(s?1:0),u[1]+(s?3:0)],t);
    const [dx2,dy2]=at(input+output*writing);
    crew(f,[dx2+(s?6:4)*(1-writing),dy2+(s?4:0)],t+.054);
    label(num(reason)+' thinking',s?32:82,s?87:63,s?17:29,'ticket');
    const generated=Math.round(output*writing)+reason;
    label(num(input)+' + '+num(generated)+' = '+num(input+generated),s?33:58,s?95:85,s?16:31,'ticket');
  }else terrain(f,paths);
  // The two parallel tread marks stop exactly where the shovel work starts.
  const sx=s?7.8:15,sy=s?10.4:6.4;
  if(open>0){
    const [x,y]=at(time?input*(1-open):0),[u,v]=at(clear);
    for(const side of [-1,1]){
      const shift=side*width*.22;
      f.line('M'+(x*sx+(s?shift:0))+' '+(y*sy+(s?0:shift))+'L'+(u*sx+(s?shift:0))+' '+(v*sy+(s?0:shift)),'#778ba95e',3);
    }
  }
  if(cached&&open===1){
    const [x,y]=at(prefix);
    // A pair of cedar stakes marks the exact end of the reusable stretch.
    for(const side of [-1,1]){
      const u=x*sx+(s?side*width*.64:0),v=y*sy+(s?0:side*width*.57);
      f.line('M'+u+' '+v+'v-32','#684356',6);
      f.line('M'+u+' '+(v-29)+'l15 4l-15 3','#de8532',5);
    }
  }
  if(time){
    // A curtain of falling flakes moves across the tracks from the edited line.
    const storm=interval(t,0,.15)*(1-interval(t,.34,.53));
    for(let j=0;j<108&&storm;j++){
      const x=(j*719+t*147)%100,y=(j*57+t*223)%100;
      const d='M'+x*sx+' '+y*sy+'l-3 6';
      f.line(d,'#c1cce6',((j%5)+3)*storm);
      f.line(d,'#fff',((j%5)+1)*storm);
    }
    for(let j=0;j<16;j++){
      const p=interval(t,j*.012,.12+j*.012)*(1-interval(t,.36,.67));
      if(!p)continue;
      const [x,y]=at(input*j/16);
      image('flurry',x,y-28*(1-p),s?17:12,s?11:23,15*j);
    }
    const [,y]=at(prefix*restore);
    label('Time first  '+money(bill(0).sum),s?25:20,s?15:65,s?15:26,'ticket',0,interval(restore,.6,1));
    label('Today: Wednesday\n11:03',mix(s?23:15,s?61:76,restore),y+(s?3:11),s?15:27,'source',-4);
  }else if(!trial){
    const [x,y]=at(read*input);
    const park=interval(dig,0,.24);
    image('truck',x-5-park*(s?-10:6),y+(s?-6:2)-park*(s?13:14),s?21:12,s?10.2:18,s?45:-12);
    if(!park&&(!cached||clear>prefix))image('flurry',x,y,s?15:8,s?10:20,read*60);
    const [u,v]=at(input+output*writing);
    crew(f,[u+(s?10:4)*(1-writing),v+(s?0:9)*(1-writing)],t);
    crew(f,[u+(s?-2:1),v+(s?7:14)],t+.04);
  }
  label(cached?num(prefix)+' cached':num(input)+' input',s?23:48,s?56:42,s?17:32,'piece',s?0:-12,time?1-interval(restore,.12,.31)+interval(restore,.81,1):1);
  if(cached&&!time)label(exchange+' new',s?40:72,s?69:52,s?16:30,'piece');
  if(!time)label(Math.round(writing*output)+' written',s?83:88,s?94:trial?10:51,s?16:29,'piece');
  receipt(f,cached,reason,Math.round(clear),Math.round(writing*output));
  return f;
}
