import {bill,exchange,input,money,num,output,prefix,thinking,rules,noticeSize,questionSize} from './budget.ts';
import {notice} from './story.ts';
import {terrain,type Trail} from './trails.ts';
import {frame,interval,mix,type Picture,type Point} from './view.ts';
import {road} from './road.ts';
import {plough,shovel} from './snowcrew.ts';
import {walk} from './figures.ts';

const chat=input-rules-noticeSize-questionSize;
const cargo=[
  ['box','Rules',rules],['bundle','Notices',noticeSize],['roll','Chat',chat],
  ['slip','Question',questionSize],['mail','Answer',output],
] as const;

function signs(f:Picture,clock:number,truck?:Point){
  const {small:s,image,label}=f,sx=s?7.8:15,sy=s?10.4:6.4;
  const posts=s?[[310,385],[561,427],[310,608],[408,980],[151,759]]:
    [[464,440],[1110,448],[626,251],[1010,74],[1329,234]];
  for(const [i,[prop,name,n]] of cargo.entries()){
    const [x,y]=posts[i],w=s?201:239;
    image('mile',x/sx,y/sy,w/sx,84/sy);
    const box=x-w*.37;
    if(prop==='roll'){
      for(let j=-1;j<2;j++)image(prop,(box+j*15)/sx,(y-11)/sy,15/sx,(48-j*4)/sy,j*6);
    }else image(prop,box/sx,(y-10)/sy,44/sx,(prop==='mail'?35:49)/sy);
    const hidden=truck&&Math.abs(truck[0]-x)<(s?145:181)&&Math.abs(truck[1]-y)<(s?64:73);
    const covered=s?((i===0&&clock>.15&&clock<.43)||(i===2&&clock>.59&&clock<.92)):
      i===2&&clock>.31&&clock<.81;
    if(!hidden&&!covered)label(name+(s?'':' '+num(n)),(x+24)/sx,(y-9)/sy,s?14:23,'mile');
  }
}

function receipt(f:Picture,cached:number,reason:number,readTokens:number,written:number){
  const {image,label,small:s}=f,sx=s?7.8:15,sy=s?10.4:6.4;
  const {saved,read,write,sum}=bill(cached,reason,readTokens,written);
  // Leave the first hairpin clear, including the plough’s roof light.
  const x=s?538:197,y=s?94:164;
  image('receipt',x/sx,y/sy,(s?461:390)/sx,(s?186:310)/sy);
  const prices=cached?[saved,read,write]:[read,write];
  const titles=cached?['Cached','Read','Write']:['Read','Write'];
  for(const [i,value] of prices.entries()){
    const left=x+(i-(prices.length-1)/2)*(s?137:112);
    if(s&&value){
      // Beside the amount there's room for a full-height stack. The rim
      // height carries the price and the top face keeps its perspective.
      const cx=(left-45)/sx,base=y+13,height=value*5.3;
      for(let h=0;h<height;h+=5)image('fare',cx,(base-h)/sy,39/sx,15/sy);
      image('fare',cx,(base-height)/sy,39/sx,15/sy);
    }else if(value){
      const height=value*6,cap=Math.min(15,height);
      const base=y-39;
      // Only the top face is visible. Rims below it touch, even on a small screen.
      for(let h=0;h<height-cap;h+=5){
        image('fare',left/sx,(base-h-6)/sy,52/sx,13/sy);
      }
      image('fare',left/sx,(base-height+cap/2)/sy,52/sx,cap*1.08/sy);
    }
    label(titles[i]+'\n'+money(value),(left+(s?19:0))/sx,(y-(s?21:7))/sy,s?13:25,'fare-line');
  }
  label(money(sum),x/sx,(y+(s?45:66))/sy,s?19:45,'board-text fare-total');
}

function compare(f:Picture,t:number){
  const {image,label,small:s}=f,sx=s?7.8:15,sy=s?10.4:6.4;
  image('@valleys');
  const one=interval(t,0,.19),two=interval(t,.08,.61);
  const start:Point=s?[13,35]:[8,69],end:Point=s?[mix(18,72,one),mix(34,25,one)]:[mix(12,36,one),mix(66,44,one)];
  const low:Point=s?[12,82]:[52,81],high:Point=s?[mix(21,78,two),mix(82,74,two)]:[mix(55,89,two),mix(80,47,two)];
  const trails:Trail[]=[{from:start,to:end,bend:-8,width:58,prints:1},{from:low,to:high,bend:28*two,width:69,prints:1}];
  for(let j=0;j<3;j++){
    const part=.23+.24*j,k=interval(two,part,part+.25);
    const x=mix(low[0],s?78:89,part),y=mix(low[1],s?74:47,part)-1;
    const dir=j%2?1:-1;
    if(k)trails.push({from:[x,y-2],to:[x+k*(s?13:dir*3),y+k*(s?dir*11:dir*14)-2],bend:11*k,width:37});
  }
  terrain(f,trails);
  for(const [x,y] of [start,low])image('car',x,y,s?21:11,s?7:11);
  for(const [x,y] of [end,high])shovel(f,[x*sx,y*sy],Math.min(t,.65)*6,interval(t,.47,.54)-interval(t,.58,.65));
  label('When does the pool open?',s?50:23,s?9:17,s?19:33,'ticket');
  label(notice.opens,s?81:40,s?34:60,s?21:37,'answer',0,interval(one,.68,1));
  label(s?"We are seven, one can’t swim,\ntwo want the late bus.\nWhen should we go?":"We are seven, one can’t swim, two want\nthe late bus. When should we go?",s?50:74,s?53:17,s?17:31,'ticket');
  label('Swim before '+notice.closes+' on the shallow left.\nCheck the last bus first.',s?50:77,s?93:86,s?16:27,'answer',0,interval(two,.77,1));
}

function surface(f:Picture,start:number,clear:number,cached:number,written:number){
  const {line,small:s}=f,{line:trace}=road(s);
  if(clear>start){
    const main=trace(start,clear);
    line(main,'#fffef5',77);
    line(main,'#7486a2',67);
    line(main,'#a7b6cc',56);
    if(cached>start)line(trace(start,cached),'#485575',58);
    for(const side of [-1,1]){
      const path=trace(start,clear,side*15);
      line(path,'#364261a6',9);
      line(path,'#bacbe08c',3);
    }
  }
  if(written){
    const cut=trace(input,input+written);
    line(cut,'#fffef3',61);
    line(cut,'#8594b5',48);
    line(cut,'#c0cae1',41);
    for(let n=45;n<written;n+=82){
      const [x,y]=road(s).point(input+n,n%4>1?6:-6);
      line('M'+x+' '+y+'l9 -2','#717898',6);
    }
  }
}

function trials(f:Picture,t:number,written:number){
  const {small:s,image,label}=f;
  const {unit,point}=road(s);
  const p=interval(t,.02,.42);
  const [x,y]=point(input);
  const ends:Point[]=[];
  for(let j=0;j<2;j++){
    const angle=s?(j?-.87:-1.98):(j?1.29:2.48);
    const length=unit*thinking*.5*p;
    const u=x+length*Math.cos(angle),v=y+length*Math.sin(angle);
    const bend=(j?1:-1)*length*.14;
    const d='M'+x+' '+y+'Q'+((x+u)/2+bend)+' '+((y+v)/2)+' '+u+' '+v;
    f.line(d,'#fffef4',45*p);
    f.line(d,'#8493b1',38*p);f.line(d,'#bac7da',31*p);
    for(let n=20;n<length;n+=26)f.line('M'+(x+n*Math.cos(angle))+' '+(y+n*Math.sin(angle))+'l3 5','#6478a3',5);
    // Keep the crew on their respective sides of the junction on the return, too.
    const side=s?mix(j?3:-91,j?-42:-49,p):mix(j?100:6,j?54:85,p);
    ends.push([u+side,v+(s?20:mix(87,8,p))]);
  }
  image('fir',s?31:71,s?80:40,s?10:5,s?12:17);
  image('fir',s?48:75,s?79:42,s?9:5,s?9:17);
  walk(f,'ice',s?7:97,s?87:32,.27,0,4);
  const count=Math.round(thinking*p);
  label(num(count)+' thinking',s?69:59,s?58:41,s?14:22,'ticket');
  const generated=count+written;
  label(num(input)+' + '+num(generated)+' = '+num(input+generated),s?70:62,s?52:94,s?14:25,'ticket');
  return {count,ends};
}

export function cost(i:number,t:number,s:boolean){
  const f=frame(s),{image,label}=f;
  if(i===4){compare(f,t);return f}
  image('@aerial');
  const sx=s?7.8:15,sy=s?10.4:6.4;
  const time=i===2,trial=i===3;
  const move=time?interval(t,.355,.464):0;
  const cached=i===0||time&&move<.65?0:prefix;
  const first=time&&t<.44;
  const read=trial?1:time?(first?interval(t,.115,.295):interval(t,.48,.59)):interval(t,.008,i===0?.255:.19);
  const drive=time&&!first?mix(prefix,input,read):read*input;
  const start=first&&t<=.115?interval(t,0,.115)*input:0;
  const clear=first&&t<.115?input:Math.max(drive,cached);
  const dig=time?(first?interval(t,.292,.33):interval(t,.59,.677)):interval(t,trial?.445:i===0?.265:.21,.658);
  const steps=(Math.floor(dig*7)+interval((dig*7)%1,.16,.9))/7;
  const written=Math.round(output*(first&&t<.115?1-interval(t,.1,.115):steps));
  surface(f,start,clear,cached,written);
  image('car',s?17:10,s?22:70,s?16:8,s?5.4:8);
  image('spa',s?14:92,s?89:16,s?27:15,s?12:19);
  const signsAt=f.art.length;
  let truck:Point|undefined;
  const paths=trial?trials(f,t,written):undefined;
  if(!trial){
    const park=interval(dig,0,.2);
    const reverse=time&&!first?interval(t,.44,.48):0;
    const d=time&&!first&&reverse<1?mix(input,prefix,reverse):drive;
    truck=plough(f,d,t,time&&!first&&reverse<1?1-reverse:park,!start&&d>cached);
  }
  // Poles and lettering stand on the bank behind the working crew.
  const action=f.art.splice(signsAt);
  signs(f,move,truck);
  receipt(f,first&&t<.115?prefix:cached,paths?.count??0,Math.round(clear),written);
  f.art.push(...action);
  const [tipX,tipY]=road(s).point(input+written);
  for(const j of [0,1]){
    const approach=interval(dig,.09,.27);
    let u=s?mix(105,tipX-26,approach)+j*85:mix(1254,tipX-40-25*dig,approach)+j*88;
    let v=s?mix(898,tipY,approach)+(j?5:-9):tipY+(j?29:6);
    if(paths){
      const [a,b]=paths.ends[j],back=interval(t,.355,.47);
      u=mix(a,s?tipX-26+j*85:tipX-40-25*dig+j*88,back);
      v=mix(b,v,back);
    }
    const wipe=interval(dig,.71,.83)-interval(dig,.91,1);
    shovel(f,[u,v],(trial?Math.min(4,t*10):0)+dig*5+j*.12,wipe,s);
  }
  if(time){
    const storm=interval(t,0,.035)*(1-interval(t,.1,.16));
    const tail=interval(t,.42,.46)*(1-interval(t,.51,.55));
    for(let j=0;j<145&&(storm||tail);j++){
      const [x,y]=tail?road(s).point(prefix+(j*103%990),j*117%156-78):[(j*719+t*524)%(sx*100),(j*57+t*1730)%(sy*100)];
      const d='M'+x+' '+y+'l-3 6';
      f.line(d,'#c1cce6',(j%6+5)*(storm+tail));
      f.line(d,'#fff',(j%6+3)*(storm+tail));
    }
    const slipX=mix(22,s?53:50,move),slipY=mix(s?22:56,s?71:9,move);
    const pin='M'+slipX*sx+' '+(slipY*sy-(s?41:39))+'v6';
    f.line(pin,'#674129',17);
    f.line(pin,'#ffb238',11);
    label('Today: Wednesday\n11:03',slipX,slipY,s?14:23,'source',-4);
    label('Time first  '+money(bill(0).sum),s?21:23,s?22:55,s?14:24,'ticket',0,interval(move,.75,1));
  }
  const roadLabel=s?45.5:86.1;
  if((cached||read>.75)&&(!truck||Math.abs(truck[1]-roadLabel*sy)>80)&&!(s&&move>.34&&move<.62)){
    label(cached?num(prefix)+' cached':num(Math.round(read*input))+' read',s?47:49,roadLabel,s?14:23,cached?'mile':'mile distance');
  }
  if(cached&&dig>.8&&!trial)label(num(exchange)+' new',s?55:66,s?82:21,s?14:23,'mile distance',s?-6:2);
  return f;
}
