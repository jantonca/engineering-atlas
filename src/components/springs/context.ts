import {exchange,request,limit,noticeSize,num,reservation,rules,questionSize,shortChat,total} from './budget.ts';
import {reply,springs} from './story.ts';
import {frame,interval,mix,type Picture} from './view.ts';
import {cabin,ride,type Grip} from './cabin.ts';
import {walk} from './figures.ts';

function loader(f:Picture,x:number,writing:number,steps:number,grip?:Grip){
  const {image,label,small:s}=f;
  const sx=s?7.8:15,sy=s?10.4:6.4;
  const w=s?21:12,h=s?28:40;
  const hold=grip?.hold??0;
  const reach=hold*interval((s?60:78)-(grip?.y??78),0,s?14:20);
  const y=(s?60:78)-reach*h*.05;
  const lean=4*hold+Math.sin(writing*Math.PI)*5;
  image('foot-shadow',x-w*.1,y+h*.49,w*1.4,h*.14);
  for(const j of [0,1]){
    const gait=Math.sin(steps*Math.PI)*(2*j-1)*(1-hold);
    image('leg-'+j,x+w*((2*j-1)*.194+gait*.062),y+h*(.278-.064*Math.max(0,gait)+reach*.025),w*.46,h*(.43+reach*.05),-13*gait);
  }
  image('porter',x,y,w,h,lean);
  // Both mittens follow the lower seam, including the tilt of the parcel.
  // The elbows bend on the way up and drop as the hands let go.
  for(const side of [1,0]){
    const sign=side*2-1;
    const ax=(x+sign*w*.255)*sx,ay=(y-h*.115)*sy;
    const restX=x+w*sign*.39,restY=y+h*.126;
    const offset=sign*(grip?.span??0);
    const slope=Math.tan((grip?.tilt??0)*Math.PI/180);
    const pen=side&&writing>0&&writing<1;
    const u=pen?(x+w*.84+.82*Math.sin(22*writing))*sx:mix(restX,(grip?.x??x)+offset,hold)*sx;
    const v=pen?(y+h*(s?.36:.035)+2*writing)*sy:mix(restY*sy,(grip?.y??y)*sy+offset*sx*slope,hold);
    const dx=u-ax,dy=v-ay;
    const ex=ax+dx*.43+sign*17,ey=ay+dy*.51+hold*(42-17*reach);
    const angle=Math.atan2(u-ex,ey-v);
    const d='M'+ax+' '+ay+'Q'+(ex+sign*10)+' '+ey+' '+ex+' '+ey+'L'+(u-11*Math.sin(angle))+' '+(v+11*Math.cos(angle));
    f.line(d,'#354569',42);
    f.line(d,'#506d98',34);
    f.line('M'+ax+' '+(ay-13)+'Q'+(ex+sign*10)+' '+(ey-8)+' '+ex+' '+(ey-9),'#7899bf',8);
    if(pen){
      f.line('M'+(u-28)+' '+(v-42)+'l42 61','#53394a',9);
      f.line('M'+(u-28)+' '+(v-42)+'l37 54','#ffc65c',6);
    }
    image('mitt-'+side,u/sx,v/sy,47/sx,49/sy,angle*180/Math.PI);
  }
  if(hold<.16||reach>.88)label('APP',x,y-h*.025,s?14:28,'uniform',lean);
}
export function context(i:number,t:number,s:boolean){
  const f=frame(s),{image,label}=f;
  image('@station');
  // The portrait platform has a higher loading step, level with the sill.
  if(s&&i!==3)image('step',46,78,96,10);
  let n=1,placed=1,close=0,travel=0,mail=false,remove=0,fold=0;
  if(i===0){
    placed=interval(t,.02,.43)*3;
    close=interval(t,.41,.53);
    travel=interval(t,.53,.69)*.45;
  }else if(i===1){
    // Each trip starts with only the previous answer on the return run.
    const times=[0,.17,.29,.39,.48,.55,.61,.69];
    const cycle=Math.min(6,times.filter(v=>v<=t).length-1);
    const u=Math.min(1,(t-times[cycle])/(times[cycle+1]-times[cycle]));
    n=cycle+2;
    travel=(cycle===0?.45:.27)*(1-interval(u,0,.18))+(n<8?.27*interval(u,.82,1):0);
    mail=u<.25;
    placed=(n+2)*interval(u,.25,.79);
    close=1-interval(u,.12,.23)+interval(u,.78,.91);
  }else if(i===2){
    n=9;
    remove=interval(t,.32,.55);
    placed=12;
    close=interval(t,.02,.2)*.83-interval(t,.2,.32)*.83+interval(t,.53,.66);
  }else if(i===3){
    n=9;mail=true;travel=.6*(1-interval(t,0,.32));close=1-interval(t,.24,.41);
  }else{
    n=9;
    fold=interval(t,.05,.24);
    placed=6*interval(t,.29,.44);
    travel=.72*Math.sin(Math.PI*interval(t,.45,.67));
    close=interval(t,.42,.49)-interval(t,.58,.67);
    mail=t>=.56;
  }
  const load=request(n,i===4?'short':i===2&&remove===1?'omit':'all');
  const count=total(load);
  const {x,y,w,h}=ride(f,travel,mail?0:Math.min(1,placed/load.length));
  const swinging=Math.sin(placed*Math.PI);
  // Move the bundle out of the door before sliding the rolls across.
  const leaving=i===2&&remove>0&&remove<1;
  const visible=mail?[]:leaving?load.filter(p=>p.kind!=='notices'):load;
  const {left,unit,floor,grip}=cabin(f,x,y,w,h,visible,close,placed,mail,swinging*1.45,leaving?noticeSize*(1-interval(remove,.22,.9)):0,i===0||i===1&&placed>0);
  const benchX=s?72:78,benchY=s?81:86;
  let holding=grip;
  image('counter',benchX,benchY,s?49:25,s?16:24);
  if(i===2&&remove>0||i===3){
    const p=i===3?1:remove;
    const bx=mix(left+unit*(rules+noticeSize/2),benchX,p);
    const by=mix(floor-h*.19,benchY-(s?10:14),p)+Math.sin(Math.PI*p)*7;
    image('bundle',bx,by,unit*noticeSize,h*.39,-8*p);
    if(p<1)holding={x:bx,y:by+h*.16,span:noticeSize*unit*.31,tilt:-8*p,hold:interval(p,0,.1)-interval(p,.86,1)};
    if(p===1)label('Notices',bx,by+(s?2:4),s?14:24,'ticket');
  }
  const writing=i===4?interval(t,.125,.29):0;
  if(i===4&&fold<1)for(let j=0;j<6;j++){
    image('roll',benchX+(j-2.5)*(s?6:3)*(1-fold),benchY-(s?9:13),exchange*unit*(1-fold),h*.4*(1-fold),fold*72);
  }
  if(i===4&&fold>0&&placed<=2){
    const move=interval(placed,1.1,2),sx=s?7.8:15,sy=s?10.4:6.4;
    const ax=mix(benchX-(s?4:5),left+unit*(rules+noticeSize+shortChat/2)+w*(s?.025:-.018),move);
    const ay=mix(benchY-(s?7:11),floor+h*(s?.39:.235),move);
    const wide=mix(s?17:10,shortChat*unit,move)*fold;
    image('slip',ax,ay,wide,h*.37*fold,-6-8*move);
    for(let j=0;j<3;j++){
      const p=interval(writing,.32*j,.32*(j+1));
      if(p&&move<1){
        const u=(ax-wide*.31)*sx,v=ay*sy+j*7;
        f.line('M'+u+' '+v+'l'+(wide*sx*.51*p)+' -4','#565277',3*(1-move));
      }
    }
  }
  if(i===3){
    for(const [j,id] of (['ring','child','white'] as const).entries()){
      const a=interval(t,.29+j*.045,.55+j*.045);
      walk(f,id,(s?17:20)+j*(s?19:12),s?88:97,s?.53:.54,0,Math.round(a*3),j===2?a:0);
    }
  }else{
    const home=s?14:12;
    const desk=benchX-(s?23:16);
    const offset=s?10:7.2;
    const rest=i===4?mix(desk,home,interval(t,.255,.29)):home;
    let actor=rest;
    if(i===2){
      const ready=interval(t,.19,.32);
      actor=mix(home,holding?holding.x-offset:remove===1?desk:left+unit*(rules+noticeSize/2)-offset,ready);
      actor=mix(actor,desk,interval(remove,.85,1));
    }else if(visible.length){
      let at=left;
      for(const [j,item] of visible.entries()){
        if(item.kind==='seat')break;
        const centre=at+unit*item.size*.5;
        actor=mix(actor,centre-offset,interval(placed,j-.19,j+.1));
        at+=unit*item.size;
      }
      actor=mix(actor,rest,interval(placed,visible.length-1.19,visible.length));
    }
    actor=Math.max(s?10.5:7,actor);
    loader(f,actor,writing,(actor-home)/(desk-home)*(s?4:8),holding);
  }
  if(!mail&&placed>=1){
    label('Rules',left+rules*unit/2,floor-h*.168,s?13:25,'piece');
    if(placed>=2&&!leaving&&i!==2)label('Notices',left+(rules+noticeSize*.5)*unit,floor-h*.094,s?13:24,'piece');
  }
  const over=i===2&&remove<1;
  const counter=over?num(count)+'  ·  '+num(count-limit)+' too many':num(count)+' / '+num(limit);
  if(i!==3)label('Q'+n+'    '+counter,s?50:26,s?7:8,s?20:34,over?'over ticket':'ticket');
  if(mail&&(i===3||i===4)){
    const text=i===3?springs.replace(' 40','\n40'):reply.replace(' Open','\nOpen').replace(' open','\nopen');
    label(text,50,s?37:41,s?20:36,'answer',0,interval(t,i===3?.12:.56,i===3?.31:.68));
    if(i===4)label('Source · This winter’s pool notice',50,s?50:59,s?14:24,'source',0,interval(t,.6,.68));
  }else{
    const desc=i===4&&placed<2?num(6*exchange)+' in chat   →   '+num(shortChat)+' summary':i===0?'Rules '+num(rules)+'   ·   Notices '+num(noticeSize)+'\nQuestion '+questionSize+'   ·   Answer '+reservation:
      i===4?'6 × '+exchange+' → '+shortChat+'     +     2 × '+exchange:
      mail?'Only the answer comes back':(n-1)+' × '+exchange+' in chat   ·   '+reservation+' kept free';
    label(desc,s?50:44,s?93:92,s?16:25,'ticket');
  }
  return f;
}
