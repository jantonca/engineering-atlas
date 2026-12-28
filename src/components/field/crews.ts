import {booking,crews,jobs,moment,tries,chevron,pattern} from './morning.ts';
import {ease,clamp} from './stage.ts';
import {arc,balloon,swatch,type Shot} from './views.ts';

export function roll(s:Shot,i:number,x:number,y:number,k:number,open=0){
  const {draw,line}=s;
  draw('shadow',x,y,k,.83);
  draw(i===chevron?'bigRoll':'bundle'+pattern(i),x,y,k,1,k*(1-open));
  for(const dx of [-67,34]){
    const X=x+dx*k,Y=y-86*k*(1-open);
    const d=`M${X} ${Y}q${-21*k} ${44*k} 0 ${86*k*(1-open)}`;
    line(d,'#211826',9*k);
    line(d,'#f7b067',1.25*k);
  }
}
function crew(s:Shot,x:number,y:number,k:number,pilot=false){
  s.draw('shadow',x,y,k*.47);
  s.draw(pilot?'pilot':'crew',x,y,k);
}
export function meadow(s:Shot,light=1){
  const {w,h,draw,small}=s;
  const sx=(w+4)/1800,sy=h/1000;
  if(light<1)draw('early',-2,0,sx,1,sy);
  draw('morning',-2,0,sx,light,sy);
  draw('sun',w*.231,h*.246,small?.42:.64,light);
  draw('mist',w*.49,h*.287,.93,.45);
}
function workday(s:Shot,beat:number,t:number){
  const {draw,label,w,h,small,line}=s;
  const {field}=moment('queue',beat,t);
  meadow(s,.2+field.progress*.8);
  const hx=w*(small?.19:.111),hy=h*(small?.46:.696);
  const hutScale=small?Math.min(h*.00136,1.2):1.82;
  draw('lodge',hx,hy,hutScale);
  // The clock is fixed to the eaves. Move its hands with the crews,
  // then update the written time once the last basket is in position.
  const cx=hx-41*hutScale,cy=hy-76*hutScale;
  const radius=hutScale*16;
  for(const [color,size] of [['#201b2b',1],['#fbb459',.88],['#fff6d2',.76]] as const){
    line(`M${cx-radius*size*.5} ${cy}a${radius*size*.5} ${radius*size*.5} 0 1 0 ${radius*size} 0a${radius*size*.5} ${radius*size*.5} 0 1 0 ${-radius*size} 0`,color,radius*size);
  }
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,dx=Math.sin(a)*radius,dy=Math.cos(a)*radius;
    line(`M${cx+dx*.74} ${cy+dy*.74}l${-dx*.1} ${-dy*.1}`,'#46262e',2.8);
  }
  const elapsed=field.clockMinutes;
  for(const [a,len] of [[elapsed/60,.7],[elapsed/720,.45]]){
    line(`M${cx} ${cy}l${Math.sin(a*2*Math.PI)*radius*len} ${-Math.cos(a*2*Math.PI)*radius*len}`,'#341927',4);
  }
  label(hx,hy-139*hutScale,field.clock,'clock',small?43:52);
  const status=field.ready.size===jobs.length?'Ready':'Preparing';
  if(beat===1){
    label(w*(small?.68:.832),h*(small?.443:.58),'Booked ✓\nPreparing your balloon.','phone wide',small?35:37);
    label(w*.5,h*(small?.575:.679),field.waiting+' jobs waiting','sky',small?40:44);
  }else label(w*(small?.51:.155),h*.078,status+' · '+field.ready.size+' of '+jobs.length+' standing','sky',small?36:39);

  const spacing=small?1/4:.072;
  const rollSize=small?.72:.61;
  // Collect the far row first so waiting rolls never cover a launch.
  const staff=small?.48:.64;
  const positions=field.line.map(({lift,crew:col},i)=>{
    const row=small?Math.floor(i/4):0;
    const x=small?w*(.13+spacing*(row%2?3-i%4:i%4)):w*(.102+spacing*i);
    const y=h*(small?.687+row*.114:.894+.027*Math.cos(i*.55));
    const group=Math.floor(i/crews);
    const tx=w*(small?
      [.395,.62,.85,.447,.659,.88,.135,.383,.676,.258,.535,.848][i]:
      .261+(.247*col)+.116*(group%2)+.018*Math.floor(group/2));
    const ty=h*(small?[.397,.443,.384,.591,.61,.564,.736,.765,.785,.946,.932,.942][i]:
      [.405,.47,.42,.544,.58,.533,.76,.704,.74,.912,.872,.922][i]);
    const k=Math.min((small?[.218,.241,.255,.318]:[.31,.365,.406,.49])[group],(ty-h*.12)/835);
    return {x,y,tx,ty,k,lift,col};
  });
  const workers=Array.from({length:crews},(_,i)=>({
    x:w*(small?.088+i*.119:.085+i*.068),
    y:h*(small?.523+.02*(i%2):.78-.014*(i%2)),
  }));
  for(const [i,{x,y,tx,ty,k,lift,col}] of positions.entries()){
    const move=ease(lift,.15,.4);
    const X=x+(tx-x)*move,Y=y+(ty-y)*move;
    if(lift<.47)roll(s,i,X,Y,rollSize*(1-.32*move),ease(lift,.37,.47));
    if(lift>.38)balloon(s,tx,ty,k,(lift-.38)/.62,pattern(i),lift>=.94);
    // Walk to the next roll, carry it to the launch place and stay
    // beside its basket until the next job. Preserve each crew's order.
    const actor=workers[col];
    const walk=ease(lift,0,.16);
    const side=col===1?1:-1;
    actor.x+=(X+side*(small?54:74)-actor.x)*walk;
    actor.y+=(Y+10-actor.y)*walk;
  }
  for(const [i,actor] of workers.entries())crew(s,actor.x,actor.y,staff,i!==1);
  draw('grass',0,h-1000);
  draw('grass',w-624,h-1000);
}

function replay(s:Shot,t:number){
  const {w,h,label,draw,line,small}=s;
  const {standing,repeat}=moment('queue',3,t);
  meadow(s);
  const x=w*.5,foot=h*(small?.716:.676);
  const k=Math.min(h*.000671,w*.00068);
  // All the other jobs are already done. Find the matching pattern in
  // the middle of the field, even if the radio never reported success.
  for(let i=0;i<jobs.length;i++){
    if(i===chevron)continue;
    const left=i<chevron;
    const u=left?i:jobs.length-1-i;
    const X=w*(left?.055+.049*u:.945-.049*u);
    const K=(.129+.023*(u%3))*(small?.53:1);
    balloon(s,X,h*(.405+.048*(u%2)),K,1,pattern(i),true);
  }
  balloon(s,x,foot,k,1,-1,true);
  label(x,h*.075,standing.size+' balloons','sky',45);
  const a=w*(small?.147:.208),b=w-a;
  const base=h*.895,person=small?1.42:1.9;
  crew(s,a,base,person,true);
  crew(s,b,base,person);
  const radioX=a+person*53,radioY=base-118*person;
  draw('radio',radioX,radioY,person*.74);
  const failed=t>.1;
  if(failed){
    const u=radioX,v=radioY-63*person;
    for(const dir of [-1,1]){
      const cross=`M${u-17} ${v+17*dir}l34 ${-34*dir}`;
      line(cross,'#30162b',13);
      line(cross,'#fff4af',6);
    }
  }
  label(a,h*.945,failed?'Radio failed':'Reporting…','ground',small?31:36);
  const d=ease(t,.16,.45);
  const tx=w*(small?.448+.152*d:.371+.287*d),ty=h*(small?.811:.767)-Math.sin(Math.PI*d)*h*.014;
  if(failed){
    const f=small?.61:.78;
    draw('chit',tx,ty,f);
    swatch(s,tx-111*f,ty,.62*f,false);
    label(tx+65*f,ty-(repeat?18*f:0),booking,'entry',small?35:43);
    if(repeat){
      // Keep the tick in ink. A first-use fallback glyph in the ledger
      // serif otherwise stalls this frame on the phone.
      line(`M${tx+30*f} ${ty+36*f}l${21*f} ${18*f}l${42*f} ${-35*f}`,'#076457',10*f);
    }
    if(t>.42)arc(s,tx,ty,x,foot-k*560,h*.15,(t-.42)/.17);
  }
  if(t>.22)label(w*.692,h*.945,repeat?'Already up · Closed':t<.44?'Back in queue':'Checking…','ground',small?31:36);
}
function repair(s:Shot,t:number){
  const {w,h,label,draw,line,small}=s;
  meadow(s);
  const attempt=tries*clamp(t/.30);
  const attempts=Math.floor(attempt);
  const tug=Math.sin(Math.PI*attempt)**2;
  const aside=ease(t,.335,.49),fixed=t>=.63;
  const k=small?1.24:1.76;
  const x=w*(small?.205:.26)+aside*w*(small?.19:.18),y=h*(.615+aside*.236);
  draw('lodge',w*.18,h*.446,small?1:1.68);
  label(w*.5,h*.09,'Another morning','sky',small?43:53);
  for(let i=0;i<3;i++){
    const u=w*(.475+.168*i-.154*aside);
    const v=h*(.592-.026*i);
    roll(s,i,u,v,small?.59:1.2);
  }
  const open=ease(t,.44,.53);
  const seam=x+67*k*open,yarn=y-42*k;
  const person=small?1.96:Math.min(2.65,h*.0034);
  const wx=x+67*k+74*person;
  draw('kneel',wx,y,person);
  if(open>0)draw('loose',x,y+6*k,k*open,1,k);
  if(open<1)roll(s,chevron,x-104*k*open,y,k*(1-open),-.22*tug);
  const tear=`M${seam-26*k} ${y-(72+17*tug)*k}l${22*k} ${(20+17*tug)*k}l${-19*k} ${12*k}l${25*k} ${28*k}`;
  line(tear,'#ffe4a6',10*k);line(tear,'#231127',6*k);
  const sew=ease(t,.52,.66);
  if(t>=.51)swatch(s,seam-10*k,yarn,k*.55,false);
  const a=.32*Math.sin(sew*Math.PI*5);
  draw('sleeve',wx-24*person,y-48*person,person,1,person,a);
  if(t>=.51){
    const px=wx-(24+65*Math.cos(a)+17*Math.sin(a))*person;
    const py=y-(48+65*Math.sin(a)-17*Math.cos(a))*person;
    const thread=`M${px} ${py} Q${px-26*k} ${py-63*k} ${seam-19*k} ${yarn-25*k}`;
    line(thread,'#47252b',5);line(thread,'#fff2be',2.6);
    for(let i=0;i<sew*8;i++)line(`M${seam+(i*9-43)*k} ${yarn-31*k}l2 ${9*k}`,'#ffe4b4',3*k);
  }
  label(w*.49,h*.252,attempts===0?'Testing the seam…':attempts+' of '+tries+' tries failed','sky',small?36:43);
  label(w*.5,h*.94,fixed?'Patched ✓':aside===1?'Set aside for repair':'Torn cloth','ground',small?39:44);
}
export function ground(s:Shot,beat:number,t:number){
  if(beat<=2)workday(s,beat,t);
  else if(beat===3)replay(s,t);
  else repair(s,t);
}
