import {source,question,search,hours,notice,reply,formal,noMatch,skating} from './story.ts';
import {frame,interval,mix,type Picture} from './view.ts';
import {walk,water,swimmer,cast} from './figures.ts';
import {terrain} from './trails.ts';

const pinned=notice.season+'\n'+source;
const brief=reply.replace(' Open','\nOpen').replace(' open','\nopen');
const today='Today: Wednesday';

function notices(f:Picture,i:number,t:number){
  const {image,label,small:s,line}=f;
  image('@valley');
  image('board',50,55,s?106:84,113);
  const near=i?1:interval(t,.03,.62),filter=i?interval(t,.07,.62):0;
  const papers=['Ski bus\n08:15','Bakery\nBread at 7','Church\nConcert','Lost\nLeft glove'];
  const positions=s?[[37,20,15,17],[41,83,27,81],[63,20,85,17],[67,83,83,82]]:
    [[38,19,25,19],[42,81,27,80],[62,19,74,19],[59,81,81,81]];
  for(const [j,title] of papers.entries()){
    const [x,y,u,v]=positions[j],a=[-6,4,-4,6][j]*near;
    const px=mix(x,u,near),py=mix(y,v,near);
    image(j%2?'butter':'sky',px,py,s?24:14,s?14:16,a);
    label(title,px,py,s?13:22,'',a);
  }
  const qy=s?35:31;
  const current=search(question);
  for(const entry of search(question,null).reverse()){
    const old=!current.includes(entry),side=old?1:-1;
    const x=50+side*(mix(s?26:27,s?21:13,near)+(old?9:-13)*filter);
    const y=mix(s?60:52,54,near)+(old?4:2)*filter;
    const k=old?1-.28*filter:1+.14*filter;
    const angle=side*(6-4*near+filter*(old?8:-2));
    const h=(s?27:34)*k;
    const flip=old?Math.cos(filter*Math.PI):1;
    const w=(s?45:26)*k*Math.max(.01,Math.abs(flip));
    if(!old||flip>.05){
      const sx=s?7.8:15,sy=s?10.4:6.4;
      line(`M${50*sx} ${qy*sy} Q${x*sx} ${qy*sy} ${x*sx} ${(y-h*.33)*sy}`,'#543951',3*near);
    }
    image(flip<0?'plain':old?'old':'paper',x,y,w,h,angle);
    if(flip<0){
      image('butter',x,y,w*1.1,h*.7,-4);
      label('Ended\n31 August',x,y,s?15:28,'',-4,interval(-flip,.72,.98));
    }else{
      label(entry.season+'\n'+entry.name+'. '+(s?'\n':'')+entry.kind+'\n'+hours(entry),x-.7,y,(s?16:28)*k,'notice',angle,interval(flip,.86,.99));
    }
  }
  label(question,50,qy,s?18:32,'question');
}

function swim(f:Picture,t:number){
  const {image,label,small:s}=f;
  image('@baths');
  const gather=interval(t,0,.24),show=interval(t,.2,.45);
  const cx=s?50:20,cy=s?19:29;
  // The note and date tuck under the clip together. Only the loose
  // slip is dated. The pinned winter hours are reused for both answers.
  image('clipboard',cx,cy,s?86:36,s?35:55);
  label(question,cx,s?5.7:11,s?17:28,'question');
  image('plain',cx+1+(1-gather)*(s?9:10),cy,s?76:31,s?24:32,-2);
  label(pinned,cx+(1-gather)*(s?9:10),cy,s?15:25,'',-2);
  label(today,cx-(1-gather)*(s?18:8),s?33:46,s?15:25,'source',2);
  terrain(f,[{from:s?[-6,48]:[-6,89],to:s?[31,63]:[53,62],bend:s?-13:-15,width:s?79:78,prints:1}]);
  const x=s?56:69,y=s?63:55,w=s?87:57,h=s?30:50;
  water(f,x,y,w,h,t);
  const hx=s?70:72,hy=s?44:15;
  image('rail',hx,hy,s?55:41,s?14:24);
  // Walk in single file. Each robe stays on the hook from the moment
  // its owner reaches the bank. The child jumps over the near rim.
  const dockX=s?29:46,dockY=s?62:65;
  const arrivals=cast.map((id,j)=>({id,j,start:.09+(6-j)*.065}));
  // Throw each coat up behind the swimmers. Keeping the hook above the
  // arc of the jump leaves the child's face clear all the way across.
  for(const {id,j,start} of arrivals){
    if(t<start)continue;
    const toss=interval(t,start,start+.063);
    const arc=Math.sin(Math.PI*toss);
    const robeX=hx+(j-3)*(s?7.7:5.75);
    image('hang-'+id,mix(dockX,robeX,toss),mix(dockY-(s?5:10),hy+(s?1:2),toss)-arc*(s?8:14),
      s?8:6,s?12:21,-26*arc+10*(1-toss)*Math.sin(8*toss));
  }
  // The first visitor in the water stands behind the others on the shallow left.
  const first=arrivals.at(-1)!;
  if(t>=first.start)arrivals.unshift(arrivals.pop()!);
  for(const {id,j,start} of arrivals){
    const p=interval(t,start,start+.11+.009*j);
    if(t<start){
      const u=1-(start-t)/.41;
      const px=mix(s?-62:-37,dockX,u);
      if(px>-14){
        const k=s?.35:.34;
        walk(f,id,px,dockY+(1-u)*(s?-29:36)+(s?0:2),k,px*(s?7.8:15)/k);
      }
    }else{
      const u=x+w*[-.355,-.225,-.115,.026,.13,.268,-.11][j];
      const v=y+h*[.20,.015,.31,.10,.31,.04,-.062][j];
      const child=id==='child';
      // He wades along the near edge until the child has jumped past him.
      const px=mix(dockX,u,id==='white'?interval(t,start,start+.12):p);
      const py=id==='white'?
        mix(mix(dockY,y+h*.28,interval(t,start,start+.10)),v,interval(t,start+.116,start+.18)):
        mix(dockY,v,p);
      const side=(s?15.5:9.2)*(j===2?.89:1);
      if(child&&p<.91){
        image('jump',px,py-(s?6:12)-Math.sin(p*Math.PI)*(s?6:15),side,side*(s?.95:2.88),p*15-9);
      }else{
        const dive=child?interval(p,.91,1):interval(p,0,.58);
        const dip=Math.sin(dive*Math.PI);
        const fall=child?0:1-interval(p,0,.18);
        swimmer(f,j,px,py+(s?1:2)*dip-fall*(s?5:10),side,t,dip);
      }
    }
  }
  label(s?brief:reply.replace(' Open','\nOpen'),s?50:68,s?85:84,s?16:27,'answer',0,show);
  label('Source · '+notice.season+'’s pool notice',s?50:68,96,s?14:22,'source',0,show);
}
function skatingTrip(f:Picture,t:number){
  const {small:s,image,label}=f;
  const p=interval(t,.04,.62);
  image('@office');
  terrain(f,[{from:s?[-5,69]:[-5,88],to:s?[43,68]:[70,86],bend:-20,width:88,prints:1}]);
  label(skating,s?48:23,s?6:14,s?20:38,'question');
  label('Tourist office',s?51:71,s?29:37,s?21:39,'house');
  for(const [i,id] of (['child','ring','white'] as const).entries()){
    const destination=(s?9:40)+i*(s?15:11);
    const x=mix(-17+i*13,destination,p),k=s?.39:.54;
    const y=(s?69:89)-i*(s?2:2.4)*p;
    image('foot-shadow',x-3,y+1,s?16:11,s?3:6);
    walk(f,id,x,y,k,(x-destination)*(s?7.8:15)/k,0,id==='white'?p:0);
  }
  label(noMatch.replace(' about',s?'\nabout':' about').replace('. ','.\n'),s?50:24,s?84:44,s?18:31,'answer',0,interval(t,.32,.6));
}
function style(f:Picture,t:number){
  const {image,label,small:s}=f;
  image('@valley');
  image('board',50,57,s?107:83,114);
  image('paper',s?51:31,s?22:43,s?78:31,s?24:48,-2);
  label(pinned,s?50:30,s?22:43,s?16:27,'',-2);
  label(today,s?50:30,s?36:72,s?15:27,'source',2);
  image('sky',s?51:66,s?53:32,s?89:40,s?27:39,2);
  const long=s?formal.replace(' facility.','\nfacility.').replace(' is 34','\nis 34').replace(' closes','\ncloses'):
    formal.replaceAll('. ','.\n');
  label('Before',s?24:53,s?43:20,s?14:23,'tag',2);
  label(long,s?50:65,s?54:34,s?15:25,'',2);
  const p=interval(t,.07,.61),x=(s?51:66)+(1-p)*65;
  image('butter',x,s?79:70,s?84:39,s?25:35,-2-7*(1-p));
  label('After fine-tuning',s?30:56,s?70:59,s?14:23,'tag',-2,interval(p,.84,1));
  label(brief,s?50:65,s?81:73,s?17:30,'',-2,interval(p,.87,1));
}
export function ground(i:number,t:number,s:boolean){
  const f=frame(s);
  if(i<2)notices(f,i,t);
  else if(i===2)swim(f,t);
  else if(i===3)skatingTrip(f,t);
  else style(f,t);
  return f;
}
