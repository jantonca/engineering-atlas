import { leg, step } from './walk.ts';
import type { Person, Stamp } from './walk.ts';

const necks = {
  child:[29,-208,.68], peer:[75,-187,.8], laugh:[5,-271,.92],
  search:[32,-306,.89], ice:[11,-282,.96], white:[6,-356,1.06], ring:[6,-327,1],
};

export function figure(draw:Stamp,id:Person,pose:ReturnType<typeof step>,turn:number,
  angle:number, gesture:number, breeze:number, breath:number){
  const {x,y,drag,sway}=pose;
  leg(draw,id,pose,false);
  leg(draw,id,pose,true);
  if(id==='white'){
    const a=52+16*sway-46*gesture;
    draw('palm',x+50,y-293,a);
    draw('whiteBack',x+50,y-293,a);
  }
  if(id==='ice')draw('balance',x+12,y-212,27+15*sway-27*gesture);
  if(id==='child')draw('reach',x+25,y-151,26*sway);
  // Shear about the collar so the heavier hem follows the hips a little late.
  const [dx,dy,k]=necks[id];
  const lean=.048*drag+.014*breeze;
  draw(id,x-dy*lean,y,0,1,1,lean);
  const hx=x+dx+(3-turn)*k*3, hy=y+dy;
  draw(id+'Neck',x+dx,y+dy,0,k);
  draw(id+turn,hx,hy,angle,k);

  switch(id){
    case 'white':
      draw('shrug'+Math.round(gesture*12),x-62,y-297,-16*sway,.9);
      break;
    case 'ring': {
      // In portrait the ring comes into view in front, then settles by the hip.
      const shoulder=y-277-18*Math.sin(gesture*Math.PI*.87);
      const a=(10*drag+2*breeze-110*gesture)*Math.PI/180;
      draw('float',x-48-72*Math.cos(a)-45*Math.sin(a),shoulder-72*Math.sin(a)+45*Math.cos(a),2+7*sway+1.5*breeze-22*gesture);
      draw('sleeve',x-48,shoulder,a*180/Math.PI);
      break;
    }
    case 'ice':draw('towel',x-29,y-237,-12*sway+breeze*2);break;
    case 'child':draw('roll',x-20,y-140,-5*sway);break;
    case 'peer':draw('rest',x+28,y-167,17*sway);break;
    case 'laugh':draw('giggle',x-34,y-214,44-46*gesture+4*sway);break;
    case 'search':draw('beard',x+29,y-257,7*sway+12+3*turn);break;
  }
  if(turn===7)return;
  const dir=(3-turn)/3;
  const size=(.28+breath*.63)*k;
  draw('breath',hx+dir*(41+breath*42)*k,hy+10-38*breath,
    -9,dir<0?-size:size,size,0,.85*Math.sin(breath*Math.PI));
}
