import {input,output} from './budget.ts';
import type {Point} from './view.ts';

// One continuous centreline for the buried road, the plough and every parcel.
// Measure the curves in design pixels so a tight bend costs as much as a straight.
function survey(start:Point,curves:number[][]){
  const samples=[{x:start[0],y:start[1],d:0}];
  for(const [a,b,c,e,x,y] of curves){
    const p=samples.at(-1)!;
    for(let n=1;n<=48;n++){
      const t=n/48,r=1-t,last=samples.at(-1)!;
      const u=p.x*r**3+3*a*r*r*t+3*c*r*t*t+x*t**3;
      const v=p.y*r**3+3*b*r*r*t+3*e*r*t*t+y*t**3;
      samples.push({x:u,y:v,d:last.d+Math.hypot(u-last.x,v-last.y)});
    }
  }
  const length=samples.at(-1)!.d,unit=length/(input+output);
  function point(tokens:number,side=0):Point{
    const d=Math.min(length,Math.max(0,tokens*unit));
    let lo=0,hi=samples.length-1;
    while(hi-lo>1){
      const mid=(lo+hi)>>1;
      if(samples[mid].d<d)lo=mid;
      else hi=mid;
    }
    const a=samples[lo],b=samples[hi],dx=(b.x-a.x)/(b.d-a.d),dy=(b.y-a.y)/(b.d-a.d);
    return [a.x+(d-a.d)*dx-side*dy,a.y+(d-a.d)*dy+side*dx];
  }
  function line(from:number,to:number,side=0){
    const count=Math.ceil((to-from)*unit/15);
    let d='M'+point(from,side);
    for(let i=1;i<=count;i++)d+='L'+point(from+(to-from)*i/count,side).map(Math.round);
    return d;
  }
  return {point,line,unit};
}
const wide=survey([137,502],[
  [395,404,622,626,958,531],[1154,475,1391,553,1361,414],
  [1330,272,1132,399,917,327],[722,261,415,422,421,238],
  [428,95,672,203,825,152],[1001,94,1151,179,1314,129],
]);
const tall=survey([129,292],[
  [281,369,637,215,669,354],[721,539,433,477,260,471],
  [31,460,59,646,219,668],[399,693,673,556,684,719],
  [697,895,401,799,161,912],
]);
export const road=(small:boolean)=>small?tall:wide;
