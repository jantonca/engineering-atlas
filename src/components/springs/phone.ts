export const question='Where can we swim outside?';
export const answers=[
  {pieces:['The',' hot',' spr','ings',' are',' 40',' minutes',' up',' this',' path','.'], direction:'hollow'},
  {pieces:['The',' hot',' spr','ings',' are',' 25',' minutes',' past',' the',' church','.'], direction:'church'},
  {pieces:['The',' village',' has',' an',' outdoor',' pool','.'], direction:'village'},
] as const;
type Direction=typeof answers[number]['direction']|'reader';
export type Play={index:number, time:number, opening:boolean, from:Direction};
const arrivals=[.42,.6,.8,.91,1.06,1.36,1.55,1.74,1.87,2.09,2.2];
export const end=9.4;
export function replay(still=false):Play{
  return {index:0,time:still?end:0,opening:true,from:'hollow'};
}
function written(index:number){
  return arrivals[answers[index].pieces.length-1];
}
function duration(opening:boolean,index:number){
  return opening?end:written(index)+.93;
}
export function advance(play:Play,delta:number):Play{
  return {...play,time:Math.min(duration(play.opening,play.index),play.time+delta)};
}
export function phone({index,time,opening,from}:Play){
  const {pieces,direction}=answers[index];
  const count=pieces.filter((_,i)=>time>=arrivals[i]).length;
  const state=count===0?'asking':count<pieces.length?'writing':'answered';
  const text=pieces.slice(0,count).join('');
  const turn=time-written(index);
  const finished=time>=duration(opening,index);
  const action=finished?'Ask again':opening?'Skip opening':'Finish answer';
  const look:Direction=opening?'reader':direction;
  return {text,state,action,look,from,turn,opening,finished,time,
    announcement:state==='answered'?text:''};
}
export type Frame=ReturnType<typeof phone>;
export function press(play:Play,instant=false):Play{
  const frame=phone(play);
  if(!frame.finished)return advance(play,Infinity);
  const next={index:(play.index+1)%answers.length,time:0,opening:false,from:frame.look};
  return instant?advance(next,Infinity):next;
}
