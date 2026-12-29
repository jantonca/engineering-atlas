// Fictional village requests. A reservation is a limit, not a bill.
export const limit=8000, rules=1500, questionSize=100, reservation=900;
export const noticeSize=1500, shortChat=500, output=450;
export const exchange=questionSize+output;
export type Parcel={kind:'rules'|'notices'|'question'|'roll'|'summary'|'seat'|'rule',size:number};
export const total=(load:Parcel[])=>load.reduce((sum,p)=>sum+p.size,0);
export const rolls=(count:number):Parcel[]=>Array.from({length:count},()=>({kind:'roll',size:exchange}));
export const num=(n:number)=>n.toLocaleString('en-US');
export function request(n:number,mode:'all'|'omit'|'short'='all'){
  const load:Parcel[]=[{kind:'rules',size:rules}];
  if(mode!=='omit')load.push({kind:'notices',size:noticeSize});
  if(mode==='short')load.push({kind:'summary',size:shortChat});
  load.push(...rolls(n-1-(mode==='short'?6:0)),{kind:'question',size:questionSize},{kind:'seat',size:reservation});
  return load;
}

// USD per million. The example assumes a warm cache, without write fees.
export const rates={input:2,cached:.2,output:10};
export const visitors=1000,thinking=600;
// For the reasoning run the app raises the shared output limit before sending.
export const reasoningReservation=thinking+output;
export const input=total(request(8))-reservation;
export const prefix=input-exchange;
export const money=(amount:number)=>'$'+amount.toFixed(2);
export function bill(cached:number,reasoning=0,readTokens=input,written=output){
  const price=(size:number,rate:number)=>Math.round(size*rate*visitors/10000);
  const saved=price(cached,rates.cached),read=price(readTokens-cached,rates.input);
  const write=price(written+reasoning,rates.output);
  return {saved:saved/100,read:read/100,write:write/100,sum:(saved+read+write)/100};
}

export const gameNotice=1200,ruleSize=100,smallAnswer=200;
