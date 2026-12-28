import {price,others} from './booking.ts';
import {key,booking,changedPrice,retry,moment,type Decision} from './morning.ts';
import {ease,clamp} from './stage.ts';
import {arc,landscape,swatch,balloon,type Shot} from './views.ts';

function windowLight(s:Shot,horizon:number,split:boolean,job=false){
  const {draw,w,small}=s;
  landscape(s,horizon*(small?1.09:1.165));
  const k=horizon/1000;
  for(let i=0;i<others&&!split&&!job;i++){
    const x=(i<6?.08+.058*i:.73+.048*(i-6))*w;
    const size=(.087+.02*(i%3))*k;
    draw('flight'+i,x,horizon*(.16+.28*Math.abs(Math.sin(i*2.7))),size,.8);
  }
  for(const [x,dir] of [[0,1],[w,-1]]){
    draw('post',x,0,(small?.34:1)*dir,1,k);
  }
  if(split)draw('post',w*.5-(small?9:21),0,small?.18:.42,1,k);
}

function couple({draw}:Shot,x:number,foot:number,k:number,basket=x,step=0){
  const people=Math.min(.73,k*1.34);
  for(let i=0;i<2;i++){
    const from=x+(i?26:-27)*people;
    const to=basket+(i?43:-46)*k;
    // Walk in front of the tether and step up only at the basket door.
    const X=from+(to-from)*step;
    const Y=foot+k*(22*Math.sin(Math.PI*step)-18*ease(step,.72,1));
    const scale=people+(k-people)*step;
    draw('shadow',X,Y,scale*.35,1-step);
    draw('step'+Math.round(step*11),X,Y,scale);
    draw(i?'woman4':'man',X,Y,scale);
  }
  if(step>.9)draw('rim',basket,foot-834*k,k);
}

// Two sides of one spread, with identical screens and different evidence.
function comparison(s:Shot,t:number){
  const {draw,label,w,h,small}=s;
  const desk=h*.51;
  windowLight(s,desk,true);

  const k=w/1200;
  const ky=h*.32/460;
  const x=w*(small?.778:.731),foot=desk*.89,size=Math.min(w*.00061,h*.000355);
  balloon(s,x,foot,size);
  couple(s,x-327*size,foot,size);
  draw('table',0,desk,w/1800,1,(h-desk)/600);
  draw('book',w/2,h*.484,k,1,ky);
  const absent=retry(['request lost']),present=retry(['reply lost']);
  for(const [i,result] of [absent,present].entries()){
    const x=w*(i?.731:.269);
    label(x,h*.081,i?'Reply lost':'Request lost','sky',small?40:45);

    if(result.entries.length){
      draw('inkBalloon',x-w*.106,h*.636,Math.min(w/1170,h/680));
      label(x+w*.065,h*.637,booking+'\n€'+result.total,'entry',small?47:44);
    }else label(x,h*.636,'No booking','ink',small?38:44);
    label(x,h*.885,'€'+price+'\n'+result.reply,'phone',small?35:30);
    if(i)arc(s,x+w*.085,desk*.96,x+w*.19,h*.85,h*.27,t/.6,true);
    else arc(s,x-w*.09,h*.85,x-w*.12,desk*.91,h*.35,t/.6,true);
  }
}

export function ledger(s:Shot,kind:Decision,beat:number,t:number){
  const {w,h,small,draw,label}=s;
  const job=kind==='queue',limits=beat===4,cut=beat===3;
  if(beat===1)return comparison(s,t);
  const {saved}=moment(kind,beat,t);
  const top=h*(small?.42:.433);
  const sx=small?.656:1.035,sy=(small?.377:.526)*h/466;
  const bx=small?w/2:w*.575;
  const px=small?390:272,py=h*(small?.896:cut?.789:.719);
  const left=bx-258*sx,right=bx+258*sx;
  const row=top+176*sy;
  const scale=Math.min(sx,sy);
  windowLight(s,top*1.045,false,job);
  const foot=top*.938;
  const k=Math.min(foot*.00109,small?.59:.61);
  const shift=beat===2?ease(t,0,.23):0;
  const first=w*.525-shift*k*299;
  // Only the original basket takes the couple, even if two bookings exist.
  const confirmed=cut?.635:.59;
  const step=beat===2||cut?ease(t,cut?.49:.36,confirmed):0;
  if(!job&&!limits){
    for(const [i] of saved.entries.entries()){
      const open=i?ease(t,.22,.59):beat===0?ease(t,.19,.45):cut?ease(t,.26,.41):1;
      balloon(s,i?w*.525+k*299:first,foot,k,open,-1,i===0&&step===1);
    }
  }
  const pair=job||limits?w*.49:w*.525-k*(327+240*shift);
  if(step<1)couple(s,pair,foot,k,first,step);
  draw('table',0,top*1.04,w/1800,1,(h-top*1.04)/600);
  if(!cut||!small)draw('spool',w*(small?.882:.943),h*(small?.916:.637),small?.7:1.08);
  draw('book',bx,top,sx,1,sy);
  if(job)draw('form',bx,top,sx,1,sy);
  if(!job&&(!cut||!small))draw('pen',w*(small?.13:.947),h*(small?.91:.79),small?.49:.73,1,small?.49:.73,small?-.74:-1.13);
  const heading=small?34:33;
  const headerY=top+(job?66:59)*sy;
  label(left,headerY,limits?'Same payment':'Bookings','heading',heading);
  label(right,headerY,job?'Outbox':limits?'New amount':cut?'Saved reply':'Paid','heading',heading);

  if(limits){
    for(let i=0;i<2;i++){
      if(i&&t<.35)continue;
      const x=i?right:left;
      swatch(s,x,row-11*sy,.74*scale);
      label(x,top+265*sy,key+' · €'+(i?changedPrice:price),'ink',small?31:34);
      if(t>(i?.56:.15))label(x,top+333*sy,i?'Refused':'Still working','answer',small?37:43);
    }
    label(px,py,key+'\n'+(t<.35?'In progress':'€'+changedPrice),'phone',small?33:32);
    return;
  }

  const written=saved.entries.length>0;
  for(const [i,id] of saved.entries.entries()){
    const y=row+(job?28:130*i)*sy;
    if(cut||job)swatch(s,left-130*sx,y,scale*.76);
    else draw('inkBalloon',left-130*sx,y,scale*.74);
    label(left+87*sx,y,id+'\n€'+price,'entry',small?Math.min(42,sy*53):40);
  }
  if(job){
    if(written){
      label(left,top+307*sy,key,'ink',small?35:34);
      draw('chit',right-10*sx,top+212*sy,sx,1,sy);
      swatch(s,right-122*sx,top+212*sy,.63*scale,false);
      label(right+55*sx,top+212*sy,'Prepare\n'+booking,'entry',small?34:36);
    }
    const write=ease(t,0,.38);
    const park=ease(t,.35,.57);
    const pen=small?.54:.81;
    const X=bx+sx*(800*write-320);
    draw('pen',X+(w*(small?.13:.94)-X)*park,(top+sy*(96+130*write))*(1-park)+h*(small?.915:.812)*park,pen,1,pen,2.3+.14*park);
  }else if(cut){
    const snip=ease(t,0,.11);
    if(t<=.09)swatch(s,small?161:363,h*(small?.878:.522),.61*scale,false);
    if(t<=.09)draw('scissors',small?123:245,h*(small?.893:.537),small?.45:.67,1,small?.45:.67,-.47+.22*snip);
    for(let i=0;i<2;i++){
      const p=clamp((t-(i?.32:.09))/.17);
      const tx=small?(i?666:116):(i?351:182);
      const ty=h*(small?.862:.522);
      if(p>0){
        swatch(s,tx,ty,.8*scale,false,i?.12:-.09);
        label(tx,ty+(small?103:92)*scale,'Tap '+(i+1),'ground',small?30:28);
      }
      if(p>0&&p<1){
        arc(s,tx,ty,left-130*sx,row,h*.26,p);
        swatch(s,tx+(left-130*sx-tx)*p,ty+(row-ty)*p-h*1.04*p*(1-p),.76*scale,false,-.106);
      }
    }
    if(written){
      label(left,top+318*sy,key,'ink',small?35:34);
      label(right,top+212*sy,'Booked ✓\n'+booking,'answer',small?43:47);
    }
    if(t>.48)arc(s,right,row,px,py,h*.22,(t-.48)/.17);
  }else{
    if(saved.total)label(right,top+231*sy,'€'+saved.total,'sum',small?68:84);
    arc(s,px,py,left,row,h*.3,.17+.83*t/(beat===2?.22:.19));
    if(beat===0)arc(s,left,row,px,py,h*(small?.57:.4),(t-.23)/.41,true);
  }
  let display='€'+price+'\n'+(t<confirmed?'Waiting…':saved.reply);
  if(job)display='€'+price+'\n'+(t<.42?'Waiting…':saved.reply);
  if(cut)display=key+'\n'+(t<.09?'Before Pay':t<.26?'First tap':t<.32?'No reply':t<confirmed?'Second tap':saved.reply);
  label(px,py,display,'phone',33);
}
