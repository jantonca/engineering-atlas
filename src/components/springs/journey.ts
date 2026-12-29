import {frame,interval,mix,type Point} from './view.ts';
import {cable,cabin,equipment} from './cabin.ts';
import {cast,walk,water,swimmer} from './figures.ts';
import {terrain} from './trails.ts';
import {guests,pack,type Result,type Choice,type Destination} from './game.ts';

export const scenery=[...equipment,'journey','evening','last','gate','cast','boot','dust',
  'spa','ripples','splash','mist',...cast.map(id=>'swim-'+id)];
const ends:Record<Destination,Point>={
  station:[13,86],pool:[52,79],bench:[62,59],door:[36,68],snow:[33,84],lift:[32,54],hollow:[84,37],
};
const seats=[[60,78],[80,76],[68,85],[87,84],[71,72]];

export function journey(i:number,c:Choice,result:Result|undefined,t:number,finished:boolean){
  const f=frame(false);
  if(finished){
    f.image('last');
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
  const [u,v]=ends[place];
  // Go below the office, then round the bench and up to the hollow.
  const first=place==='hollow'?Math.min(1,progress/.82):progress;
  const bend:Point=place==='hollow'?[79,59]:[u,v];
  const rest=place==='hollow'?Math.max(0,(progress-.82)/.18):0;
  const x=mix(mix(13,bend[0],first),u,rest)+onwards*5;
  const y=mix(mix(86,bend[1],first),v,rest)+onwards*11;
  f.image('journey');
  f.label('Tourist office',68.9,38.1,21,'office-name');
  if(progress>0){
    const split=rest||onwards;
    terrain(f,[{from:ends.station,to:split?bend:[x,y],bend:0,width:45},
      {from:bend,to:[x,y],bend:0,width:split?45:0}]);
  }
  f.image('gate',45,57,16,22);
  f.image('evening',50,50,100,100,0,i/(guests.length-1));
  const ride=place==='station'?0:interval(t,0,.33);
  const cx=21+24*ride,wire=15-.28*(cx-21),height=35-20*ride;
  cable(f,cx,wire,.28);
  cabin(f,cx,wire+height*.635,39-22*ride,height,pack(i,c),interval(ride,0,.3));
  if(place==='door')f.label('Closed',45,56,23,'closed');
  water(f,73,76,50,44,t);
  const dip=arrive?interval(t,viaOffice?.86:.83,.99):0;
  for(const j of [4,1,0,3,2]){
    if(j>i||j===i&&!dip)continue;
    const a=j===i?dip:1,[sx,sy]=seats[j];
    swimmer(f,cast.indexOf(guests[j].id),mix(x,sx,a),mix(y,sy,a),9,t,j===i?Math.sin(a*Math.PI):0);
  }
  if(!dip){
    const k=mix(.70,.51,progress),distance=Math.hypot((x-13)*15,(y-86)*6.4);
    walk(f,guests[i].id,x,y,k,distance/.6,arrive?0:Math.round(interval(t,.8,.96)*3));
  }
  return f;
}
