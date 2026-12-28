import { cabinet, gate, stock, returnSlots, railScale } from './service.ts';
import { checkedTaps } from './counts.ts';
import { stride } from './gather.ts';
import { ease } from './motion.ts';
import { rain, type Stamp } from './trace.ts';

// The people who came back after the repair are separate from the
// twelve checks. Keep their original coats, luggage and gestures.
export const returningTour=[19,20,11,16,22,18,15,21];

export function clearing(small:boolean) {
  const rails=small?[[37,283,9,.83],[186,428,11,.61],[87,697,9,.52*railScale]]
    :[[355,248,9,1.16],[990,241,11,1.19],[607,571,9,1.04*railScale]];
  const returns=[[0,2],[1,6],...returnSlots.map(slot=>[2,slot])];
  const places=small?[[39,181,.64],[97,165,.48],[289,248,.72],[355,234,.68],
    [50,421,.79],[136,498,.83],[260,555,.8],[71,585,.74]]
    :[[113,477,1.42],[201,501,1],[782,164,1.17],[901,178,1.23],
    [1402,404,1.42],[280,323,1.33],[372,677,1.53],[1327,593,1.7]];
  for (const [i,slot] of returns) {
    const [x,y,,s]=rails[i], u=slot*27+14;
    places.push([x+(u+28)*s,y+(33-u*.28)*s,s]);
  }
  // The first eight cross the square in pairs. The last four stay
  // within walking distance of the slots where they return the umbrellas.
  const travel=small?[[-18,-48],[22,-27],[-21,53],[5,47],[14,29],[-32,44],[48,-5],[32,15]]
    :[[-95,49],[-104,83],[99,46],[101,57],[71,43],[-60,32],[-129,17],[107,-46]];
  const order=places.map((_,i)=>i).sort((a,b)=>places[a][1]-places[b][1]);
  return (draw:Stamp,arrive:number,t:number,weather:number,reverse:boolean)=>{
    const sun=ease(t,.08,.65);
    draw('plaza',0,0);
    if(sun)draw('day',0,0,1,sun);
    if(sun && sun<1)draw('beam',(small?540:1900)*(1-sun),small?310:275,small?8:15,.47*sun*(1-sun)*4,1,2);
    const guests=order.map(i=>{
      const [x,y,k]=places[i];
      const trip=ease(arrive,i*.024,.71+i*.024);
      const turn=i>=checkedTaps-returns.length;
      const away=turn?ease(t,.043,.432):0;
      const [tx,ty]=travel[i]??[0,small?57:104];
      const delta=turn?trip-away:trip-1;
      const dx=tx*delta,dy=ty*delta;
      const u=x+dx,v=y+dy;
      const moving=trip<1 || (away>0&&away<1);
      const direction=away?-1:1;
      const drop=ease(t,.077+(i%4)*.046,.327+(i%4)*.046);
      const hang=turn?ease(t,.453,.665):0;
      const face=turn?-1:i%2?-1:1;
      const person=i<4?i:i%3+3;
      draw('shadow',u,v,k);
      if(sun)draw('shade',u-19*k,v+14*k,k*.35,.43*sun,1,.63,-28);
      const spread=ease(arrive,.04+(i%4)*.05,.36+(i%4)*.05)*(1-drop);
      if(spread)draw('echo'+i%5,u,v,k,.58*spread);
      return {u,v,k,turn,drop,tx,ty,moving,face,direction,person,delta,spread,hang,i};
    });
    rails.forEach(([x,y,n,k],index)=>{
      if(index===2){
        const scale=k/railScale;
        cabinet(draw,x,y,scale);
        stock(draw,x,y,scale);
        gate(draw,x,y,scale,0);
        return;
      }
      draw('rail'+n,x,y,k);
      for(let j=0;j<n;j++){
        if(returns.some(([i,slot])=>index===i&&slot===j))continue;
        const u=(j*27+14)*k;
        draw('folded',x+u,y-.28*u,k);
      }
    });
    for(const guest of guests){
      const {u,v,k,turn,drop,tx,ty,moving,face,direction,person,delta,spread,hang,i}=guest;
      const facing=moving?stride(draw,{x:u,y:v,w:k*80,dx:tx*direction,dy:ty*direction,moving:true,
        phase:direction*delta*Math.hypot(tx,ty)/(48*k)},reverse,1):face;
      if(!moving)draw('legs0-0',u,v,k,1,face);
      draw(turn?'turn'+i%11:'stroll'+person,u,v,k,1,facing);
      if(turn)draw('returning',u,v,k,drop);
      if(drop<1){
        const key=spread===1?'open'+i:'unfold'+i+'-'+Math.floor(10*spread);
        draw(key,u+face*21*k*drop,v-62*k,k);
      }else{
        draw('folded',u+face*(turn?28:21)*k,v-(turn?7+26*hang:5)*k,k*(turn?.68+.32*hang:.62));
      }
    }
    // A second party comes in from the edges as the rain lifts.
    const home=small?
      [[145,152,.80],[203,155,.79],[46,338,.56],[163,335,.55],[357,485,.94],[227,490,.59],[62,785,1.15],[251,749,.99]]:
      [[666,300,1.35],[764,287,1.34],[346,403,.94],[443,452,.88],[1213,407,1.63],[1410,238,.9],[517,695,2.03],[936,685,1.86]];
    for(const [j,[x,y,k]] of home.entries()){
      const id=returningTour[j];
      const arrive=ease(t,.04+.027*j,.45+.028*j);
      if(!arrive)continue;
      // Approach on the open side of each rail. The guides at the front
      // enter from below while the children come from the sides.
      const [startX,startY]=small?
        [[70,-200],[270,-210],[-180,290],[-185,350],[582,495],[599,438],[12,1050],[335,1080]][j]:
        [[691,-223],[839,-200],[-510,356],[-510,450],[2100,316],[2110,238],[415,1090],[1023,1105]][j];
      const dx=startX-x,dy=startY-y;
      const u=x+dx*(1-arrive),v=y+dy*(1-arrive);
      const facing=(j===1||j===4||j===5||j===7?-1:1);
      draw('shadow',u,v,k);
      draw('shade',u-20*k,v+14*k,k*.35,.43*sun,1,.63,-28);
      if(id!==15){
        if(arrive<1)stride(draw,{x:u,y:v,w:k*80,dx:-dx,dy:-dy,moving:true,phase:arrive*Math.hypot(dx,dy)/(48*k)},reverse,1);
        else draw('legs0-2',u,v,k,1,facing);
      }
      const side=arrive<1?(dx>0?-1:1)*(reverse?-1:1):facing;
      draw('home'+id,u,v,k,1,side);
      draw('folded',u+facing*(id===15?29:21)*k,v+(id===15?6:0)*k,k*.62);
    }
    rain(draw,small,weather,.8*(1-ease(t,0,.4)));
  };
}
