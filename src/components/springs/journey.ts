import {frame,interval,mix,type Point} from './view.ts';
import {cable,cabin,equipment} from './cabin.ts';
import {cast,walk,water,swimmer} from './figures.ts';
import {terrain} from './trails.ts';
import {guests,pack,type Result,type Choice,type Destination} from './game.ts';

export const scenery=[...equipment,'gate','cast','boot','dust','drift','foot-shadow',
  'spa','ripples','splash','mist',...cast.map(id=>'swim-'+id)];
const ends:Record<Destination,Point>={
  station:[13,86],pool:[52,79],bench:[62,63],door:[36,68],snow:[33,84],lift:[32,54],hollow:[79,30],
};
const portrait:Record<Destination,Point>={
  station:[16,89],pool:[48,84],bench:[66,68],door:[39,67],snow:[34,87],lift:[26,57],hollow:[69,28],
};
const seats=[[60,78],[80,76],[68,85],[57,85.5],[71,72]];

// Lay the growing answer along the walked stretch. Long answers keep
// their latest two lines here and the complete text in the message.
function words(f:ReturnType<typeof frame>,text:string,x:number,y:number,mapWidth:number){
  const w=x-9,h=(y-87)*.533,length=Math.hypot(w,h);
  const pixels=length*mapWidth/100;
  const excerpt=text.startsWith('…');
  const capacity=Math.floor(pixels/(Math.max(16,mapWidth*.027)*.46));
  if(capacity<7)return;
  const lines=[''];
  for(const word of text.replace(/^…/,'').trim().split(' ').reverse()){
    if(word.length+lines[0].length+1>capacity){
      if(!lines[0]||lines.length===2)break;
      lines.unshift('');
    }
    lines[0]=(word+' '+lines[0]).trim();
  }
  f.label((excerpt?'… ':'')+lines.join('\n'),3+w/2,87+(y-87)/2,30,'walked',Math.atan2(h,w)*180/Math.PI);
}

export function journey(i:number,c:Choice,result:Result|undefined,t:number,finished:boolean,s:boolean,text:string,mapWidth:number){
  const f=frame(s);
  if(finished){
    f.image('@last');
    if(s){
      water(f,50,64,110,55,t);
      for(const [j,x,y,w] of [[0,28,56,22],[4,70,56,23],[2,49,60,22],
        [6,15,70,23],[3,85,70,22],[5,60,80,22],[1,37,78,22]]){
        swimmer(f,j,x,y,w,t);
      }
      return f;
    }
    water(f,50,66,88,65,t);
    for(const [j,x,y,w] of [[0,29,61,13],[4,67,61,14],[2,48,58,12],[6,17,74,15],
      [3,80,76,15],[5,57,83,14],[1,37,81,15]]){
      swimmer(f,j,x,y,w,t);
    }
    return f;
  }
  const place=result?.place??'station',viaOffice=place==='bench'&&result?.right;
  const arrive=viaOffice||place==='pool';
  // The last visitor pauses for directions before joining the others.
  const progress=interval(t,.13,viaOffice?.58:.83);
  const onwards=viaOffice?interval(t,.68,.86):0;
  const points=s?portrait:ends;
  const [u,v]=points[place],[startX,startY]=points.station;
  const corner=s?.53:.76;
  const first=place==='hollow'?Math.min(1,progress/corner):progress;
  const bend:Point=place==='hollow'?(s?[56,70]:[79,64]):[u,v];
  const rest=place==='hollow'?Math.max(0,(progress-corner)/(1-corner)):0;
  const x=mix(mix(startX,bend[0],first),u,rest)+onwards*5;
  const y=mix(mix(startY,bend[1],first),v,rest)+onwards*11;
  f.image('@journey');
  f.label('Tourist office',s?78.6:66,s?43.4:41.2,21,'office-name');
  if(progress>0){
    const split=rest||onwards,span:Point=split?bend:[x,y];
    const width=s?83:114;
    terrain(f,[{from:[0,startY+1],to:span,bend:0,width,prints:1},
      {from:bend,to:[x,y],bend:s&&rest?18*rest:0,width:split?width*(s?.57:.72):0}]);
    if(!s){
      if(result?.excerpt&&x>=31)f.label(result.excerpt.replace(' · ','\n'),17,63,24,'excerpt');
      words(f,text,span[0],span[1],mapWidth);
    }
  }
  f.image('gate',s?46:45,s?58:57,s?19:16,s?14:22);
  f.image('@evening',50,50,100,100,0,i/(guests.length-1));
  const ride=place==='station'?0:interval(t,0,.33);
  const cx=mix(s?25:21,s?41:45,ride),slope=s?.18:.28;
  const wire=(s?10:15)-slope*(cx-(s?25:21)),height=(s?22:33)*(1-.56*ride);
  cable(f,cx,wire,slope);
  cabin(f,cx,wire+height*.635,(s?47:39)*(1-.56*ride),height,pack(i,c),interval(ride,0,.3));
  if(place==='door')f.label('Closed',s?47:45,s?57:56,23,'closed');
  water(f,73,s?81:76,s?55:50,s?31:44,t);
  const dip=arrive?interval(t,viaOffice?.86:.83,.99):0;
  for(const j of [4,1,0,3,2]){
    if(j>i||j===i&&!dip)continue;
    const a=j===i?dip:1,[sx,sy]=seats[j];
    swimmer(f,cast.indexOf(guests[j].id),mix(x,sx,a),mix(y,sy+(s?5:0),a),s?15:9,t,j===i?Math.sin(a*Math.PI):0);
  }
  if(!dip){
    const k=(s?.82:.7)*mix(1,.7,Math.max(0,(startY-y)/50));
    const distance=Math.hypot((x-startX)*(s?7.8:15),(y-startY)*(s?10.4:6.4));
    const depth=place==='snow'?interval(t,.62,.9):0;
    f.image('foot-shadow',x-3,y+1,s?25:14,s?3:5);
    walk(f,guests[i].id,x,y+depth*5,k,distance/k,arrive?0:Math.round(interval(t,.8,.96)*3));
    if(depth)f.image('drift',x,y+(1-depth)*(s?9:11),s?35:24,s?21:32);
  }
  return f;
}
