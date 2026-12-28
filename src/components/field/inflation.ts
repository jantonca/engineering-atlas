import {drape} from './art/drape.js';
import {again, boarding, pay, trip, delivery, filling} from './booking.ts';
import {ease, clamp, type View, type Stamp, type Stroke} from './stage.ts';
import tiles from './plates/tiles.json' with {type:'json'};
const {frames}=tiles;
const {sin,PI,min}=Math;

function unpack(draw:Stamp,line:Stroke,x:number,y:number,p:number){
  const open=ease(p,.067,.208);
  const rollX=x-173*open;
  if(open<1)draw('roll',rollX,y+836,1-open**2,1,(1-open)**1.55);
  for(const [i,offset] of [-73,6].entries()){
    const loose=ease(p,.009*i,.067+.008*i);
    const base=x+offset;
    const buckle=base-7-(34+11*i)*loose;
    const height=y+796+(56-8*i)*loose;
    const strap='M'+base+','+(y+749+89*loose)+
      'Q'+(base-11-18*loose)+','+(y+766+79*loose)+' '+buckle+','+height+
      'Q'+(base-8-18*loose)+','+(y+815+45*loose)+' '+(base+2+18*loose)+','+(y+831+26*loose);
    const width=10-6*loose;
    line(strap,'#271a2c',width);
    line(strap,'#b08353',1.2);
    line('M'+(buckle-7)+','+height+'h14','#ffb453',width+3);
    line('M'+(buckle-5)+','+height+'h10','#362535',width-1);
  }
}

function blower(draw:Stamp,line:Stroke,x:number,y:number,p:number){
  const spin=ease(p,.13,.23)*(1-ease(p,.55,.68));
  const {x:mx,y:my,depth}=drape(min(p,.68));
  const lip=my+14*(1-ease(p,.3,.5));
  const tilt=Math.atan2(792-lip,211-mx)*(1-ease(p,.69,.94));
  const rotor=Math.floor(clamp((p-.13)/.55)*84)%6;
  draw('shadow',x+211,y+833,.4);
  draw('stand',x+211,y+792,.8);
  draw('fan'+rotor,x+211,y+792,.8,1,.8,tilt);
  if(!spin)return;
  for(let i=-1;i<=1;i++){
    const from=y+792-33*sin(tilt)+12*i;
    const to=y+lip+depth*i*.43;
    const pulse=sin(p*95+3*i);
    line(`M${x+174},${from} Q${x+150},${from+(to-from)*.35+5*pulse} ${x+mx},${to}`,'#ffedc9',2.6,spin*(.63+.27*pulse));
  }
}

function rig(draw:Stamp,line:Stroke,x:number,y:number,p:number,angle:number,twin:boolean){
  const {r,x:mx,y:my,cx,cy}=drape(p);
  const taut=ease(p,.58,.98);
  for(const side of [-1,1]){
    const anchor=x+side*208, foot=y+856;
    const held=side===-1&&!twin;
    const slack=(1-taut)*49;
    const a=x+mx+(cx-mx)*.1+side*(r+32)+angle*53;
    const b=y+my+(cy-my)*.1;
    // The pilot feeds the slack through her gloves. The peg takes the
    // load as the envelope stands up and the line straightens.
    const gripX=x-146, gripY=y+753;
    const start=held?`M${anchor},${foot} Q${x-165+slack},${y+793+slack*2} ${gripX-12},${gripY+22} L${gripX},${gripY}`:
      `M${anchor},${foot}`;
    const u=held?gripX:anchor,v=held?gripY:foot;
    const lift=ease(p,.45,.61);
    const tied=x+side*79;
    const endX=tied+(a-tied)*lift,endY=y+824+(b-y-824)*lift;
    const d=start+` Q${(u+endX)/2+side*slack},${(v+endY)/2+slack} ${endX},${endY}`;
    line(d,'#2c1e30',3);
    line(d,'#ffd17e',.95,.89);
    draw('peg',anchor,foot,side===1?1:-1,1,1);
    if(p<.78)continue;
    for(const offset of [0,23]){
      line(`M${x+mx+side*(r-offset)},${y+my}L${x+side*57},${y+640}`,'#321e29',offset?1.3:2,ease(p,.78,.86));
    }
  }
}

function cart(draw:Stamp,line:Stroke,x:number,y:number,distance:number,unload:number){
  draw('trolley',x,y+837);
  for(const dx of [-100,89])draw('wheel',x+dx,y+852,1,1,1,distance/16);
  const hinge=.93+2.2*unload;
  const bar=`M${x+119},${y+834}l${80*Math.cos(hinge)},${-80*sin(hinge)}h19`;
  line(bar,'#201b2a',8);
  line(bar,'#fca952',2);
}

// All distances are in field coordinates, including the distance to the
// right edge. The wheels and feet travel with the same cart on every screen.
export function launch(draw:Stamp,line:Stroke,v:View,site:number,y:number,t:number,wind:number,twin:boolean){
  const elapsed=t-((twin?again:pay)+trip);
  if(twin&&elapsed<0)return;
  const p=clamp((elapsed-(twin?delivery:0))/filling);
  const remaining=twin?1-clamp(elapsed/(delivery-.17)):0;
  const distance=(v.w-site+130)*remaining**2.45;
  const x=site+distance;
  const unload=ease(elapsed,delivery-.17,delivery+.2);
  const side=twin?1:-1;
  const crewX=x+(twin?214:-188);
  const angle=ease(p,.81,1)*(.013*sin(wind*.88+side)+side*.008);
  draw('shadow',x,y+(twin?864:836));
  draw('shadow',crewX,y+865,.42);
  if(twin)cart(draw,line,x,y,distance,unload);
  if(!distance){
    draw('marks',x-140,y+931,.94,.82);
    rig(draw,line,x,y,p,angle,twin);
  }
  // After boarding begins, party() draws the front at the sill crossing.
  draw(twin?'empty':'floor',x,y);
  if(!twin&&t<boarding){
    draw('rim',x,y);
    draw('gate0',x,y);
  }
  const pose=drape(p);
  if(p>=.075){
    const n=Math.round(frames*p);
    const baked=drape(n/frames);
    // Pin each sampled drawing at both the crown and the throat.
    const sy=(pose.y-pose.cy)/(baked.y-baked.cy);
    const sx=pose.width/baked.width;
    const shear=((pose.x-pose.cx)-sx*(baked.x-baked.cx))/(baked.y-baked.cy);
    const X=x+pose.x-baked.x*sx-baked.y*shear+sin(angle)*pose.y;
    const Y=y+pose.cy-baked.cy*sy+14*(1-ease(p,.3,.5));
    draw('silk'+n,X,Y,sx,1,sy,angle,shear);
  }
  unpack(draw,line,twin?x:x+36,y,p);
  const clearance=(740-pose.y-pose.depth-4)/117;
  const lift=min(ease(p,.59,.78),clamp(clearance));
  if(lift>0)draw('burner',x,y+740*(1-lift),1,1,lift);
  if(p>.78){
    const burst=sin(PI*ease(p,.78,.99));
    draw('flame',x,y+625,1+burst*.54,ease(p,.78,.84),.92+burst*.94+.09*sin(wind*7));
  }
  if(!twin){
    blower(draw,line,x,y,p);
    draw('pilot',crewX,y+865);
  }else if(unload<1){
    draw('step'+(Math.round(distance/8)%12),crewX,y+865,-1,1,1);
    draw('push'+Math.floor(7*unload),crewX,y+865-3*Math.abs(sin(distance*PI/48)));
  }else draw('crew',crewX,y+865);
}
