import {drape} from './art/drape.js';
import {again, lost, others, pay, trip, replyAt, returnTrip, type scene} from './booking.ts';
import tiles from './plates/tiles.json' with {type:'json'};
const {frames}=tiles;

export type Stamp = (key:string,x:number,y:number,scale?:number,alpha?:number,sy?:number,angle?:number,shear?:number)=>void;
export type Stroke = (d:string,c:string,w:number,a?:number)=>void;
export type View = {w:number;h:number;small:boolean;bottom:number;copy:number};
const {sin,cos,PI,min,max}=Math;
const clamp=(n:number)=>max(0,min(1,n));
function ease(n:number,a:number,b:number){
  const t=clamp((n-a)/(b-a));
  return t*t*(3-2*t);
}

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
  const light=.42*ease(t,pay,lost)+.58*ease(t,again,8.37);
  const ground=top-48;
  const sx=w/(small?1160:2200);
  const sy=max(1,(ground+1070)/(small?2360:1320), (h-ground)/1070);
  const edge=ground+1070*sy;
  if(light<1)draw('dawn',0,edge,sx,1,sy);
  if(light>0)draw('valley',0,edge,sx,light,sy);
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
  const enter=ease(t,6.69,7.3);

  for(let i=0;i<2;i++){
    const step=ease(t,5.76+i*.42,7.11+i*.42);
    const X=x-81+48*i+step*(50-i*3)+sin(step*PI)*(i?9:34);
    const Y=y+893-step*68-4*Math.abs(sin(step*PI*3));
    draw('shadow',X,Y,.26,1-step);
    draw('step'+(Math.round(step*18)%12),X,Y);
    const look=ease(t,6.1,7.7)*(5.48+.51*sin(wind*1.1));
    draw(i?'woman'+Math.round(look):'man',X,Y);
  }

  draw('rim',x,y,1,enter);
  draw('gate'+Math.round(ease(t,7.56,8.31)*14),x,y,1,enter);
}

function rig(draw:Stamp,line:Stroke,x:number,y:number,p:number,angle:number){
  const {r,x:mx,y:my,cx,cy}=drape(p);
  const taut=ease(p,.58,.98);
  for(const side of [-1,1]){
    const anchor=x+side*208;
    const foot=y+856;
    draw('peg',anchor,foot,side===1?1:-1,1,1);
    if(p<.55)continue;
    // Peg lines take the load one panel above the mouth. Burner wires
    // run from the mouth itself and stay inside the two peg lines.
    const a=x+mx+(cx-mx)*.1+side*(r+32)+angle*53;
    const b=y+my+(cy-my)*.1;

    const opacity=ease(p,.55,.69);
    const slack=(1-taut)*55;
    const d=`M${a},${b} Q${(a+anchor)/2+side*slack},${(b+foot)/2+slack} ${anchor},${foot}`;
    line(d,'#2c1e30',3,opacity);
    line(d,'#ffd17e',.95,opacity*.89);
    if(p<.78)continue;
    for(const offset of [0,23]){
      line(`M${x+mx+side*(r-offset)},${y+my}L${x+side*57},${y+640}`,'#321e29',offset?1.3:2,ease(p,.78,.86));
    }
  }
}

function launch(draw:Stamp,line:Stroke,x:number,y:number,t:number,wind:number,twin:boolean){
  const elapsed=t-(twin?again:pay)-trip;
  const p=clamp(elapsed/2.29);
  const side=twin?1:-1;
  const crewX=x+(twin?214:-188);
  const angle=ease(p,.81,1)*(.013*sin(wind*.88+side)+side*.008);
  const n=Math.round(frames*p);
  const pose=drape(p), baked=drape(n/frames);
  // Pin each sampled drawing at both the crown and the throat. Between
  // poses use the continuous height so the lift follows the air, frame by frame.
  const sy=(pose.y-pose.cy)/(baked.y-baked.cy);
  const sx=pose.width/baked.width;
  const shear=((pose.x-pose.cx)-sx*(baked.x-baked.cx))/(baked.y-baked.cy);
  const X=x+pose.x-baked.x*sx-baked.y*shear+sin(angle)*pose.y-43*(1-ease(p,0,.24));
  const Y=y+pose.cy-baked.cy*sy+14*(1-ease(p,.3,.5));
  draw('marks',x-140,y+931,.94,.82);
  draw('shadow',x,y+830);
  draw('shadow',crewX,y+865,.42);
  const revealed=ease(p,.29,.49);
  if(revealed)draw(twin?'empty':'floor',x,y,1,revealed);
  draw('silk'+n,X,Y,sx,1,sy,angle,shear);
  rig(draw,line,x,y,p,angle);
  // Keep the top of the frame below the lower lip as it opens.
  const clearance=(740-pose.y-pose.depth-4)/117;
  const lift=min(ease(p,.59,.78),clamp(clearance));
  if(lift>0)draw('burner',x,y+740*(1-lift),1,1,lift);
  if(!twin){
    draw('shadow',x+213,y+830,.4);
    draw('fan',x+213,y+794,.78);
    if(revealed)draw('rim',x,y,1,revealed);
    party(draw,x,y,t,wind);
  }
  if(p>.78){
    const burst=sin(PI*ease(p,.78,.99));
    draw('flame',x,y+625,1+burst*.54,ease(p,.78,.84),.92+burst*.94+.09*sin(wind*7));
  }
  draw(twin?'crew':'pilot',crewX,y+865);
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
  launch(draw,line,center-gap,top,t,wind,false);
  launch(draw,line,center+gap,top+19,t,wind,true);
  for(const tap of [pay,again]){
    const y=small?h-bottom+86:h*.79;
    signal(draw,line,small?w*.447:w*.132,y,hutX+16,hutY-46,t-tap,tap===again);
  }
  const lean=3*sin(wind*1.32);
  for(let i=0;i<3;i++)draw('grass',w*i*.46+lean*9,h-1000,1,.94,1,0,-lean*.009);
}
