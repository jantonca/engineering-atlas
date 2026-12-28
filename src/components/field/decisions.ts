import {ledger} from './ledger.ts';
import {contract} from './contract.ts';
import {composition} from './composition.ts';
import {placement} from './placement.ts';
import {ground} from './crews.ts';
import type {Decision} from './morning.ts';
import type {Label,Shot} from './views.ts';

export function picture(kind:Decision,beat:number,t:number,view:Pick<Shot,'small'|'w'|'h'>,draw:Shot['draw']=()=>{},line:Shot['line']=()=>{}){
  const labels:Label[]=[];
  const s:Shot={...view,draw,line,label(x,y,text,kind='ink',size=34){
    labels.push({x:x/view.w*100,y:y/view.h*100,text,kind,size:size/view.w*100});
  }};
  if(kind==='contract')contract(s,beat,t);
  else if(kind==='composition')composition(s,beat,t);
  else if(kind==='placement')placement(s,beat,t);
  else if(kind==='retry'||beat===0)ledger(s,kind,beat,t);
  else ground(s,beat,t);
  return labels;
}
