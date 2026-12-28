import { launch } from './inflation.ts';
import {again, boarding, lost, others, pay, trip, replyAt, returnTrip, end, type scene} from './booking.ts';
import {ease, clamp, type Stamp, type Stroke, type View} from './stage.ts';
const {sin,cos,PI,max}=Math;

// A loose flight path in the gap between the headline and the first crown.
// The narrower view sends them up, into a separate current above the twins.
const wide=[
  [.2,416,47],[.36,352,68],[.281,518,39],[.402,259,49],
  [.397,486,40],[.269,429,40],[.312,563,34],[.705,403,40],
  [.344,490,75],[.228,550,38],[.139,423,96],
];
const tall=[
  [.18,.66,59],[.69,.56,75],[.43,.76,43],[.78,.28,44],
  [.09,.29,47],[.54,.31,60],[.39,.18,36],[.8,.79,42],
  [.304,.51,96],[.59,.76,49],[.9,.39,109],
];

function sky(draw:Stamp,v:View,top:number,t:number,wind:number){
  const {small,w,h,copy}=v;
  // A reader may wait as long as they like before the second tap.
  const light=.42*ease(t,pay,lost)+.58*ease(t,again,end-.17);
  const ground=top-48;
  // Let the background bleed past the cut on both canvas and stills.
  const sx=(w+12)/(small?1160:2200);
  const sy=max(1,(ground+1070)/(small?2360:1320), (h-ground)/1070);
  const edge=ground+1070*sy;
  if(light<1)draw('dawn',-6,edge,sx,1,sy);
  if(light>0)draw('valley',-6,edge,sx,light,sy);
  draw('sun',w*(small?.5:.231),ground+495+40*(1-light),1,light);
  for(let i=0;i<others;i++){
    const [x,y,width]=(small?tall:wide)[i];
    const shift=sin(wind*.36+i)*4;
    const X=x*w+shift;
    const ceiling=copy+9-ground;
    const clearOfCopy=x>=.36;
    const rise=i===10?max(0,120-(h-ground-609)*.23):0;
    const Y=small?copy+(top-copy)*y-width*.65+shift:
      ground+max(y-rise,clearOfCopy?0:ceiling)+shift;
    const scale=width/500;
    draw('flight'+i,X,Y,scale,.63+scale);
    const burn=sin(wind*1.48+i*2.3);
    if(burn>.78)draw('glow',X,Y+616*scale,scale*1.9,(burn-.78)*4);
  }
  for(let i=0;i<3;i++)draw('mist',w*(.14+.39*i)+58*sin(wind*.09+i),ground+620+27*i,1.34,.69-.29*light);
  const hutX=small?w*.5:w*.302, hutY=ground+761;
  draw('hut',hutX,hutY,small?.87:1);
  draw('mist',hutX+45*cos(wind*.23),hutY-8,.74,.32-.21*light);
  return {hutX,hutY};
}

function party(draw:Stamp,x:number,y:number,t:number,wind:number){
  // They approach the sill from the foreground. Their feet disappear behind
  // the rim as each steps inside. The gate only swings after the second step.
  const front=()=>{
    draw('rim',x,y);
    draw('gate'+Math.round(ease(t,7.56,8.31)*14),x,y);
  };
  let crossing=t>=boarding;

  for(let i=0;i<2;i++){
    const step=ease(t,boarding+i*.42,boarding+1.35+i*.42);
    // Change depth only while both shoulders clear the doorway.
    if(crossing&&step<.61){
      front();
      crossing=false;
    }
    const X=x-107+48*i+step*(76-i*3)+sin(step*PI)*(i?19:68);
    const Y=y+893-step*68-4*Math.abs(sin(step*PI*3));
    draw('shadow',X,Y,.26,1-step);
    draw('step'+(Math.round(step*18)%12),X,Y);
    const look=ease(t,6.1,7.7)*(5.48+.51*sin(wind*1.1));
    draw(i?'woman'+Math.round(look):'man',X,Y);
  }

  if(crossing)front();
}

function signal(draw:Stamp,line:Stroke,x:number,y:number,hx:number,hy:number,elapsed:number,second:boolean){
  if(elapsed<0||elapsed>2.1)return;
  const reply=elapsed>replyAt;
  const u=reply?clamp((elapsed-replyAt)/(second?returnTrip:1.31)):clamp(elapsed/trip);
  const alpha=reply&&!second?1-ease(u,.4,.77):1-ease(u,.83,1);
  const spot=(s:number):[number,number]=>{
    const k=reply?1-s:s;
    return [x+(hx-x)*k+(hx-x<190?(reply?-1:1)*80*sin(PI*k):0),y+(hy-y)*k-(reply?206:122)*4*k*(1-k)];
  };
  let d='';
  for(let i=0;i<=18;i++)d+=(i?'L':'M')+spot(u*i/18).join(',');
  line(d,'#fff7c3',2.3,alpha);
  draw('glow',...spot(u),.86,alpha);
}

export function drawField(draw:Stamp,line:Stroke,v:View,frame:ReturnType<typeof scene>,wind:number){
  const {w,h,small,bottom}=v;
  const t=frame.time;
  const top=h-bottom-874;
  const {hutX,hutY}=sky(draw,v,top,t,wind);
  const center=w*(small?.5:.705);
  const gap=small?271:max(275,w*.137);
  launch(draw,line,v,center-gap,top,t,wind,false);
  party(draw,center-gap,top,t,wind);
  launch(draw,line,v,center+gap,top+19,t,wind,true);
  for(const tap of [pay,again]){
    const y=small?h-bottom+86:h*.79;
    signal(draw,line,small?w*.447:w*.132,y,hutX+16,hutY-46,t-tap,tap===again);
  }
  const lean=3*sin(wind*1.32);
  for(let i=0;i<3;i++)draw('grass',w*i*.46+lean*9,h-1000,1,.94,1,0,-lean*.009);
}
