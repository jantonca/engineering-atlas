import {limit,rules,questionSize,reservation,ruleSize,gameNotice,shortChat,smallAnswer,exchange,rolls,total,num,type Parcel} from './budget.ts';
import {question,springs,reply,notice,summer} from './story.ts';

export const guests=[
  {id:'ice',name:'Woman in yellow',ask:question,history:0},
  {id:'ring',name:'Visitor with the ring',ask:'Is the pool open at 20:30?',history:0},
  {id:'child',name:'Child',ask:'Which bus goes there?',history:2},
  {id:'white',name:'Man in white',ask:'Which side is right for me?',history:8},
  {id:'peer',name:'Older woman',ask:'Is there a sauna?',history:0},
] as const;
export const visitorLabel=(i:number)=>'Wednesday · '+(i+1)+' / '+guests.length+' · '+guests[i].name;
export type Choice={rule:boolean,winter:boolean,summer:boolean,bus:boolean,chat:'all'|'summary'|'none',space:number};
export const empty:Choice={rule:false,winter:false,summer:false,bus:false,chat:'none',space:smallAnswer};
export function pack(i:number,c:Choice){
  const load:Parcel[]=[{kind:'rules',size:rules}];
  if(c.rule)load.push({kind:'rule',size:ruleSize});
  for(const include of [c.winter,c.summer,c.bus])if(include)load.push({kind:'notices',size:gameNotice});
  const count=guests[i].history;
  if(count&&c.chat==='all')load.push(...rolls(count));
  if(count&&c.chat==='summary')load.push({kind:'summary',size:shortChat});
  load.push({kind:'question',size:questionSize},{kind:'seat',size:c.space});
  return load;
}

export type Destination='pool'|'bench'|'door'|'hollow'|'snow'|'station'|'lift';
export type Result={place:Destination,answer:string,why:string,right:boolean,excerpt?:string};
const stop=(place:Destination,answer:string,why:string):Result=>({place,answer,why,right:false});
const arrive=(answer:string):Result=>({place:'pool',answer,why:'',right:true});
export function send(i:number,c:Choice):Result{
  const excess=total(pack(i,c))-limit;
  if(excess>0)return stop('station','The door won’t close.',num(excess)+'\u00a0tokens too many. '+(c.chat==='all'?'Try a summary.':'Leave something out.'));
  if(i===4)return c.rule?
    {place:'bench',answer:"I can't find that. The tourist office can help.",why:'The clerk tells her about the pool. She joins the others.',right:true}:
    stop('hollow','The sauna is just up the hill, beside the hot springs.','No notice mentions a sauna. Let the assistant say it doesn’t know.');
  // Pool dates matter only for questions that use a pool notice.
  if(i!==2&&c.winter&&c.summer)return stop('bench',
    'The pool closes at '+notice.closes+' in winter and '+summer.closes+' in summer.',
    'In this game, two seasons leave the visitor unsure. Keep only this winter’s notice.');
  if(i===1&&!c.winter&&c.summer)return stop('door','Yes. It closes at '+summer.closes+'.','Those are summer hours. Use the winter notice.');
  if(guests[i].history&&c.chat==='none'){
    if(i===2)return stop(c.rule?'bench':'lift',c.rule?'Where do you want to go?':'Take the bus to the ski lift.',
      'Only the chat says that “there” means the pool.');
    return stop(c.rule?'bench':'hollow',c.rule?'Can you swim?':'Either side will suit you.','The chat says he can’t swim.');
  }
  if(i===2?!c.bus:!c.winter)return stop(c.rule?'bench':'hollow',
    c.rule?"I can't find that. The tourist office can help.":[springs,'Yes. The springs stay open all night.','The bus stops by the hot springs.','Try the hot springs up the path.'][i],
    i===2?'The winter bus notice is missing.':'The current pool notice is missing.');
  if(i===3){
    const excerpt='End of a long answer · '+c.space+'\u00a0tokens reserved';
    const tail='… Stay on the left. Never go to the right side, because';
    const result=c.space<reservation?
      stop('snow',tail,'The answer ran out of space. Reserve '+reservation+'\u00a0tokens.'):
      arrive(tail+' the water is deep there.');
    return {...result,excerpt};
  }
  return arrive([reply,'No. It closes at '+notice.closes+'. Go now to get there in time.',
    'Take the village bus to the pool stop.'][i]);
}

export const solutions=[
  {...empty,winter:true},{...empty,winter:true},{...empty,bus:true,chat:'summary'},
  {...empty,winter:true,chat:'summary',space:reservation},{...empty,rule:true},
] satisfies Choice[];
export const chatSize=(i:number)=>guests[i].history*exchange;
