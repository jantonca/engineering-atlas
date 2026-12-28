import { ease } from './motion.ts';
import { time } from './gather.ts';
import { tap, rain, traceStarts, incidentStarts, type Stamp } from './trace.ts';
import { response } from './response.ts';
import { clearing } from './clearing.ts';

export type Story = 'trace' | 'incident';
export const startsFor = (kind:Story)=>kind==='trace'?traceStarts:incidentStarts;

function blend(draw:Stamp,amount:number):Stamp {
  if(amount===1)return draw;
  return (key,x,y,k,a=1,...other)=>draw(key,x,y,k,amount*a,...other);
}

// Each transition starts with the exact end pose of the preceding beat.
// The moment before the staff arrive is shared by both scenes.
export function story(kind:Story,small:boolean,heights:number[]) {
  const crowd=response(small,heights);
  const clear=clearing(small);
  return (draw:Stamp,p:number,reverse=false)=>{
    const {beat,t}=time(p,startsFor(kind));
    const fall=(p+(kind==='incident'?1:0))*3640;
    if(kind==='trace'){
      if(!beat){
        tap(draw,small,t,false,false);
        rain(draw,small,fall);
        if(t<.05)draw('join',0,0,1,1-ease(t,0,.05));
      }else if(beat===1){
        tap(draw,small,t*.55,true,true);
        if(t<.085)tap(blend(draw,1-ease(t,0,.085)),small,1,false,false);
        rain(draw,small,fall);
      }else if(beat===2){
        // These are different phones. Leave an empty frame between hands.
        if(t<.28)tap(draw,small,1,true,true,0,0,-1,ease(t,0,.26));
        else tap(draw,small,1,true,true,1,1,-1,1-ease(t,.28,.63));
        rain(draw,small,fall);
      }else{
        const rise=ease(t,0,.44);
        if(rise<1)tap(draw,small,1,true,true,1,1,-1,rise*1.2);
        crowd(blend(draw,rise),0,0,fall,ease(t,.32,.659));
      }
      return;
    }
    if(beat<2){
      crowd(draw,beat?1:t,beat?t:0,fall,1,reverse);
    }else if(beat===2){
      // Change the view only under full cover. No two racks share a frame.
      if(t<.13){
        crowd(draw,1,1,fall);
        draw('night',0,0,1,ease(t,0,.13));
      }else{
        tap(draw,small,0,false,true,1,0,ease(t,.36,.627),1-ease(t,.13,.36));
        rain(draw,small,fall);
        draw('night',0,0,1,1-ease(t,.13,.27));
      }
    }else if(beat===3){
      const wide=ease(t,.394,.5);
      if(wide<1){
        tap(draw,small,Math.max(0,(t-.063)*2.11),false,true,1-ease(t,0,.134),0,1,wide);
        rain(draw,small,fall);
      }
      if(wide)clear(blend(draw,wide),ease(t,.394,.685),0,fall,reverse);
    }else clear(draw,1,t,fall,reverse);
  };
}
