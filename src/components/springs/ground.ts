import {source,question,search,hours,notice,reply,formal,noMatch,skating} from './story.ts';
import {frame,interval,mix,type Picture} from './view.ts';

const pinned='Wednesday · '+notice.season+'\n'+source.replace('°C. Open ','°C.\nOpen ').replace('. Closed ','.\nClosed ');
const brief=reply.replace(' Open','\nOpen').replace(' open','\nopen');

function notices(f:Picture,i:number,t:number,opacity=1){
  const {image,label,small:s}=f;
  if(i<2)image('@valley');
  image('board',s?50:45,55,s?105:71,108,0,opacity);
  const forward=i===3?0:i===1?1:interval(t,.04,.58);
  const filter=i===1?interval(t,.12,.56):0;
  const papers=['Ski bus\n08:15','Bakery\nBread at 7','Church\nConcert','Lost\nLeft glove'];
  for(const [j,title] of papers.entries()){
    const x=(s?50:45)+(j-1.5)*(s?22:15),a=[-6,4,-4,7][j];
    const k=1.11-forward*.16;
    image(j%2?'butter':'sky',x,76,s?22*k:15*k,20*k,a,opacity);
    label(title,x,76,s?13:22,'',a,opacity);
  }
  const current=search(question);
  for(const entry of search(question,null).reverse()){
    const old=!current.includes(entry);
    const size=forward-(old?filter:0);
    const x=(s?50:45)+(old?1:-1)*(s?22.5:15.7),y=47-size*3;
    const w=(s?41:26)+size*(s?6:7),h=38+size*6;
    const angle=(old?1:-1)*(6-4*size);
    image(old?'old':'paper',x,y,w,h,angle,opacity);
    label(entry.season+'\n'+entry.name+'. '+(s?'\n':'')+entry.kind+'\n'+hours(entry),x-1,y,s?16:30,'notice',angle,opacity);
  }
  if(i<2)label(question,s?50:45,14,s?19:32,'question');
}
function swim(f:Picture,t:number){
  const {image,label,small:s}=f;
  const enter=interval(t,.08,.46),arrive=t>=.46;
  image('@road');
  // The two inputs join at the answer. On a narrow board the line
  // runs down the outside of the picture, clear of the bathers.
  f.path(s?'M81 7H96V75H89V77H97V6H81ZM82 26H96V27H82ZM83 76L90 73V79Z':
    'M35 11Q41 10 43 19Q43 39 38 40V38Q42 38 42 21Q42 13 35 13ZM42 19H47V16L50 20L47 24V21H42Z','#38496b',interval(t,0,.18));
  // Cut on the splash. Cross-fading the two groups would give each
  // visitor a second face if the reader stopped halfway through.
  if(arrive){
    const splash=1-interval(t,.46,.64);
    image('swimmers',s?48:70,(s?58:60)-splash*(s?2:4),s?94:59,s?32:59);
    image('spray',s?48:70,s?64:69,s?94:59,s?14:28,0,splash);
    image('mist',mix(32,36,t),s?54:55,s?28:18,s?14:23,0,.42);
  }else{
    const stride=Math.floor(enter*(s?29:105))%8;
    const lift=interval(t,.39,.46);
    image('walk'+stride,mix(s?31:18,s?49:68,enter),mix(s?62:81,s?58:64,enter)-lift*5,s?81:44,s?19:32);
  }
  label(question,s?50:22,s?7:12,s?18:30,'question');
  image('paper',s?51:23,s?26:41,s?71:34,s?29:42,-2);
  label(pinned,s?50:22,s?26:41,s?16:29,'',-2);
  const answer=s?brief:reply.replace(' Open','\nOpen');
  label(answer,s?50:70,s?85:17,s?17:32,'answer',0,interval(t,.04,.27));
  label('Source · '+notice.season+'’s pool notice',s?50:69,s?96:31,s?14:23,'source',0,interval(t,.14,.32));
}
function skatingTrip(f:Picture,t:number){
  const {small:s,image,label}=f;
  image('@office');
  // A second search, this time with no relevant notice to send on.
  const fade=interval(t,.04,.34);
  if(fade<1)notices(f,3,t,1-fade);
  label(skating,s?47:25,s?10:16,s?22:38,'question');
  label('Tourist office',s?72:71,s?46:47,s?17:28,'sign',0,interval(t,.34,.45));
  label(noMatch.replace(' about',s?'\nabout':' about').replace('. ','.\n'),s?50:35,s?82:63,s?18:31,'answer',0,interval(t,.34,.53));
}
function style(f:Picture,t:number){
  const {image,label,small:s}=f;
  image('@valley');
  image('board',50,57,s?107:83,114);
  image('paper',s?51:31,s?26:49,s?76:31,s?29:52,-3);
  label(pinned,s?50:30,s?26:49,s?16:28,'',-3);
  image('sky',s?51:66,s?53:32,s?84:39,s?26:37,2);
  const long=s?formal.replace(' facility.','\nfacility.').replace(' is 34','\nis 34').replace(' closes','\ncloses'):
    formal.replaceAll('. ','.\n');
  label(long,s?50:65,s?53:32,s?15:25,'',2);
  const p=interval(t,.18,.58);
  image('butter',s?51:66,s?76:68,s?79:37,s?22:34,-2,p);
  label(brief,s?50:65,s?76:68,s?18:32,'',-2,p);
}
export function ground(i:number,t:number,s:boolean){
  const f=frame(s);
  if(i<2)notices(f,i,t);
  else if(i===2)swim(f,t);
  else if(i===3)skatingTrip(f,t);
  else style(f,t);
  return f;
}
