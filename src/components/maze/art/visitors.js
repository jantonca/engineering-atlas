import {seq,g,at,path,oval,line,box,cream,ink,round} from './brush.js'
export const coats={
 brick:['#802c26','#cb4929','#ff8d42','#ffe196'],
 ivory:['#af7161','#ffe3ae','#fff9d6','#bd4828'],
 blue:['#181b35','#304266','#617493','#ffb750'],
 oak:['#42412c','#777435','#b1a349','#fff2cd'],
 smoke:['#49435a','#878699','#dbcebe','#7e281c'],
 tan:['#803c24','#b66829','#f29942','#2b283b']
}
export const complexions=[['#aa452b','#f78a48','#ffca81'],['#743025','#ac5131','#e68948'],['#502637','#843829','#ce6b3a'],['#da6b42','#ffac74','#ffe19a']]
const hair=['#281f2c','#6e3028','#cf612b','#fabd59','#e6d3ad']
export function head(tone,cut,h,tilt,spec,yaw=1){
 const [u,v,w]=complexions[tone],c=hair[h]
 const beard=spec.includes('beard')
 const clearJaw=!beard&&(yaw<0||cut==='bun')
 const cap='#30415a'
 const locks={
 brim:path('M-12 -5L-10 -16Q-3 -14 5 -16L11 -5Z','#86422f')+path('M-10 -8L9 -10L10 -6L-11 -5Z','#ffcd61')+path('M-19 -4Q-4 -8 19 -6Q17 -2 10 -3L-17 0Z','#df8533'),
 beret:path('M-11 1Q-22 -7 -8 -14Q6 -20 12 -8Z','#922238')+path('M-14 -8Q-4 -18 9 -12L-4 -11Z','#ff7341')+line('M-11 1L11 -7','#e5392c',4),
 braid:seq(5,i=>oval(-11-i*1.6,i*4,4,4,c))+path('M-23 11L-12 17L-24 20Z','#ffc15c')+line('M-10 -5Q-6 -12 5 -9','#ffdf8d',2),
 band:path('M-11 -1Q-8 -21 6 -13L13 -5Z','#972a36')+line('M-12 0L13 -5','#ffbd54',3),
 wrap:path('M-3 -12Q-22 -10 -12 4L-19 16L-5 9Q-10 -7 11 -4Q8 -13 -3 -12Z','#58305d')+path('M-14 -4Q-5 -15 9 -8L-1 -8Z','#fba5be')+line('M-9 5Q-9 -9 10 -5','#f2ba78',2),
 cap:path('M-11 2Q-15 -9 -5 -12Q8 -17 12 -4L3 -5L-5 1Z',cap)+path('M-6 -11Q7 -15 11 -4L7 -4Q3 -11 -6 -11','#768392')+path('M1 -4Q9 -6 19 -2L17 0L0 -2Z',ink)+line('M2 -4L17 -2','#eea045',1),
 wool:path('M-11 1Q-15 -11 -5 -13Q4 -17 10 -7L12 -4Z',cap)+oval(-6,-14,4,4,'#ffe2af')+path('M-12 -2L10 -9L13 -4L-10 3Z','#b8b3ba')+line('M-7 -3L-6 1M-3 -4L-2 0M1 -5L2 -1M5 -7L6 -3','#ffeabd',1.3),
 bun:oval(-10,-10,7,6,c)+path('M-10 -15Q-5 -17 -3 -9L-7 -11Z','#ffaa51')+path('M-14 -7L-8 -12L-4 -10L-10 -6Z','#c73625'),
 curls:seq(5,i=>oval(-9+4*i,-1-6*Math.sin(i*.65),5,5,c))+path('M-9 -10Q-3 -17 2 -12L-3 -11ZM3 -10Q11 -13 12 -5L8 -8Z','#bb6336'),
 long:path('M-10 -4Q-12 -10 -4 -11L-8 4Q-10 10 -21 8Q-13 6 -13 -1Z',c),
 sweep:path('M-12 -8Q-2 -7 5 -14L5 -11Q13 -10 11 -4L0 -4Z',c)+path('M0 -9L5 -11L4 -9L8 -10L5 -7Z','#ffaf5c')
 }
 if(Math.abs(yaw)<.98){
   const x=yaw*8, gaze=yaw*3, eye=(m)=>oval(m+gaze,0,1.15,1.55,ink)+line('M'+(m+gaze-2)+' -2.4l4 -.7',ink,1)
   const chin=beard?path('M-10 1L-6 4L1 3L9 2L8 10L1 14L-6 12Z',c):''
   return g('',oval(0,-1,11.6,12,c)+oval(-9,2,2.6,3,v)+oval(9,2,2.6,3,v)+
     g('',path('M-9 -6Q0 -12 9 -5V5Q7 12 0 12Q-8 11 -9 5Z',v)+
       path('M4 -7Q12 -5 8 6L4 9L2 5Z',w)+chin+eye(-4)+eye(4)+
       path('M'+gaze+' -2l'+(yaw*3)+' 5l-3 1Z',u)+line('M'+(gaze-3)+' 6q3 2 6 -1',beard?cream:u,1.3)+
       (spec.includes('glass')?line('M-9 -2H9M-8 -2Q-8 6 -2 2V-2M1 -2V2Q7 6 8 -2',ink,1.5):''),at(x*.46,0))+
     (locks[cut]||locks.sweep),at(0,-66,1,tilt))
 }
 return g('',path('M-8 -3Q-3 -14 8 -6L10 -1L13 3L10 4Q9 13 1 11L-8 6Z',v)+
 path('M1 -6L8 -6L10 0L13 3L8 3L10 5L8 10L4 8Z',w)+
 (clearJaw?
   path('M-8 -2L2 -5L5 3L10 4Q10 11 5 11Q-3 11 -7 5Z',v)+
   path('M-1 2Q4 0 6 4L2 6L-1 4Z',w,'opacity=".44"')+
   path('M10 4Q10 12 3 11L7 9L8 5Z',w):
   path('M-8 -1L-2 -5L4 6L7 9L2 12L-9 6Z',u))+
 (beard?path('M-4 0L1 5L6 3L11 4L10 10L5 14L-2 10L-6 4Z',c):'')+
 path(clearJaw?'M-10 5Q-16 -7 -6 -10Q7 -14 10 -4L3 -6Q-3 -6 -4 1L-8 5Z':'M-10 6Q-16 -7 -6 -10Q7 -14 10 -4L3 -6Q-1 -5 -2 2L-7 1L-6 7Z',c)+
 (locks[cut]||'')+oval(-4,2,2.6,3,v)+path('M-6 1L-4 0L-3 2Z',w)+
 (clearJaw?line('M4 5Q6 7 9 6','#582331',1.05,round):path('M3 5Q6 6 10 4Q7 10 3 5Z',beard?cream:'#6b2322'))+
 path('M3 -2Q6 -5 8 -2L6 -3Z',ink)+oval(6,0,1,1.35,ink)+
 (spec.includes('glass')?line('M-3 -1H2L9 -2V2Q5 6 3 2L2 -1',ink,1.5):''),at(0,-66,1,tilt)+' scale('+Math.sign(yaw)+' 1)')
}
function cob(){
 return path('M-17 0Q-18 -7 -7 -6L13 -5Q23 -1 15 5L-10 6Q-17 6 -17 0Z','#c76514')+
 path('M-17 0Q-18 -6 -7 -6L13 -5Q21 -4 16 1L-14 3Z','#ffba16')+
 seq(8,i=>oval(-12+i*3.8,-3,1.38,1.72,'#ffe77a')+oval(-13+i*3.8,1,1.3,1.6,'#ffda33'))+
 path('M-9 5Q-19 8 -25 -5L-15 -1L-19 -9Q-15 -11 -9 5Z','#80712a')+path('M-14 5L-20 5L-30 14L-28 6L-32 7Q-23 -3 -14 5Z','#b3982c')
}
// Turning towards the viewer shortens the back. The white bib and the
// far ear come into view before the nose passes the centre of the chest.
function houndTurn(yaw,look,stolen){
 const x=yaw*21,y=-49-look*7
 const back=-27*yaw
 const feet=[-1,1].map(i=>line('M'+(back+i*8)+' -27v21','#6b2825',10,round)+
   oval(back+i*8,-5,7,4,'#d27a45')).join('')
 const legs=[-1,1].map(i=>line('M'+(x+i*8)+' -21l'+(yaw*5)+' 19',cream,9,round)+
   oval(x+i*8+yaw*7,0,6,3,cream)).join('')
 const ears=[-1,1].map(i=>g('',path('M-5 -13Q6 -17 9 -5Q16 20 2 16Q-7 13 -6 -4Z','#612831')+
   path('M-5 -11Q3 -17 8 -6L-2 -7L-5 8Z','#a14226'),at(i*16,2,1,-i*14))).join('')
 const eyes=[-1,1].map(i=>oval(yaw*5+i*8,-2,3.1,3.8,ink)+oval(yaw*5+i*8+.7,-3,1,1,cream)).join('')
 const head=ears+oval(0,-1,17,16,'#dd5f1f')+
   path('M-5 -16Q0 -10 -5 -1L-10 9H11L4 -3L4 -16Z',cream)+eyes+
   g('',oval(0,0,12,9,cream)+oval(0,-5,6,5,ink)+
     line('M-7 4Q0 7 7 4',ink,1.8,round)+(stolen?g('',cob(),at(0,5,1,8)):''),
     at(14*yaw,7-look*8))
 return line('M'+back+' -30l'+(-25*yaw)+' -18l-2 -12','#b13b1f',9,round)+
   oval(back-25*yaw-2,-61,4,6,cream)+feet+
   line('M'+back+' -28L'+x+' -31','#bd481e',29,round)+legs+
   oval(x,-27,16,17,cream)+oval(x,-37,17,5,'#ad2724')+oval(x,-31,3,3,'#ffab2e')+
   g('',head,at(x,y,1,-yaw*look*28))
}
export function spaniel(look,stolen,phase,yaw=1){
 if(Math.abs(yaw)<1)return houndTurn(yaw,look,stolen)
 if(yaw===-1)return g('',spaniel(look,stolen,phase),'scale(-1 1)')
 // Chestnut spaniel in a long trot, the four paws separated in profile.
 const body='#ad3e1d',copper='#e56a22',dark='#5c2730'
 function paw(x,forward,far){
   const step=phase*(forward?1:-1), tip=x+step*15, y=-3-(1-step**2)*(forward?6:1)
   const col=far?dark:x<0?body:cream
   return line('M'+x+' -31L'+(x-step*4)+' -16L'+tip+' '+y,col,10,round)+
     line('M'+tip+' '+y+'l8 1',far?dark:cream,7,round)+oval(x,-28,11,12,col)
 }
 return g('cob-thief',
 paw(-20,0,true)+paw(11,1,true)+
 g('', path('M-24 -29C-49 -30 -62 -41 -57 -56Q-54 -59 -52 -52Q-48 -37 -25 -40Z',body)+
 path('M-58 -55Q-54 -62 -51 -50L-44 -42L-53 -44Z',cream),'rotate('+phase*19+' -27 -34)')+
 path('M-37 -29Q-36 -45 -16 -43Q6 -40 15 -51L29 -31Q24 -15 11 -16L-18 -22L-37 -20Z',body)+
 path('M-35 -29Q-39 -43 -18 -43L11 -48L6 -34L-21 -30Z',copper)+
 path('M-30 -41L-11 -44L4 -45L-14 -39Z','#ffa33f')+
 paw(-26,1,false)+paw(14,0,false)+
 path('M1 -30L11 -48Q33 -44 24 -20L14 -13Z',cream)+
 path('M6 -47L24 -37L23 -31L17 -32L4 -41Z','#b62021')+oval(19,-33,2.8,3.2,'#ec982d')+
 g('',path('M9 -46L14 -58Q19 -70 32 -64Q39 -63 41 -55L56 -52Q60 -37 39 -36L27 -34Z',copper)+
 path('M28 -64L33 -60L37 -50L57 -52L57 -44L43 -41L30 -45L24 -57Z',cream)+
 path('M22 -43Q33 -39 47 -43L46 -37L34 -36Z',ink)+
 path('M21 -60Q-3 -61 -6 -42Q-7 -34 4 -36Q21 -40 25 -55Z',dark)+
 path('M-5 -45Q3 -65 23 -60L6 -52Z','#8e3223')+
 oval(30,-54,3.5,4,ink)+oval(31,-55,1.3,1.3,cream)+oval(55,-51,5.4,4.5,ink)+
 path('M22 -59Q27 -64 32 -60L26 -60Z','#ffde85')+
 (stolen?g('',cob(),at(45,-36,1.11,13)):'') ,'rotate('+(-look*57+phase*4)+' 16 -43)'))
}
function buggyTurn(yaw){
 const rim=28-10*Math.abs(yaw)
 const wheels=[-1,1].map(i=>g('',oval(0,0,6,9,ink)+oval(0,0,2,5,'#838297')+
   line('M0 -8L'+(-i*rim)+' -38',ink,4,round),at(i*rim,2))).join('')
 return wheels+oval(0,-46,32,29,'#c04b2c')+oval(yaw*7,-46,27,22,'#59293b')+
   path('M-31 -49Q-31 -80 0 -79Q28 -80 32 -51Q0 -81 -31 -49','#ff8d3e')+
   line('M-29 -57Q-6 -91 29 -59','#ffdf88',2,round)+
   g('',head(3,'curls',1,-9,'',yaw),at(yaw*12,7,.8))+
   path('M-33 -38Q0 -24 33 -38L25 -13Q0 -7 -28 -17Z','#a73328')+
   path('M-32 -38Q0 -28 32 -38L30 -30Q0 -20 -30 -31Z','#ff842a')+
   oval(0,-20,5,5,'#f9c864')+oval(0,-20,2,2,ink)
}
export function buggy(stolen,yaw=1,alert=false){
 if(Math.abs(yaw)<1)return buggyTurn(yaw)
 if(yaw===-1)return g('',buggy(stolen),'scale(-1 1)')
 const tyre=(x,y)=>g('',oval(0,1,8,9,ink)+oval(2,0,4.7,5.7,'#878ca1')+oval(2,0,2,2,ink),at(x,y))
 return g('pushchair',
 tyre(29,-6)+tyre(-10,-9)+line('M-27 -54L26 -10M-18 -10L21 -36',ink,4,round)+
 path('M-23 -31L-27 -55Q-25 -75 -5 -72Q10 -70 15 -53L13 -26Z','#31243b')+
 path('M-23 -54Q-17 -68 4 -58L10 -27L-5 -33Z','#84463e')+
 path('M-11 -31Q-13 -47 -3 -48Q6 -48 11 -34L20 -30L17 -23Z','#df9f39')+
 g('',head(3,'curls',1,alert?-49:-19,''),at(2,-5,.69))+
 path('M-22 -38Q-40 -70 -9 -76Q4 -79 12 -65Q-9 -69 -16 -36Z','#c83820')+
 path('M-30 -57Q-34 -74 -11 -77Q4 -79 12 -65Q-4 -71 -22 -59L-23 -48Z','#ff8537')+
 line('M-28 -65Q-16 -80 9 -68','#fff0ac',2)+
 (stolen?g('',cob(),at(22,-53,.65,-65)):'')+
 line('M-4 -42L9 -36L17 -44','#fff1bd',6,round)+
 oval(17,-44,4,4,'#ffb065')+line('M16 -46L21 -44M15 -44L20 -42','#db7040',.95)+
 path('M-24 -38L-2 -31L29 -37Q29 -16 14 -14L-11 -17Z','#992421')+
 path('M-17 -36Q8 -32 29 -37L26 -28Q7 -23 -17 -31Z','#f5752a')+
 line('M-36 -58L-26 -58L17 -5M-19 0L10 -28',ink,4,round)+
 line('M-26 -59L17 -6','#b8c5b2',1.6)+
 tyre(16,-1)+tyre(-19,2)+oval(-8,-34,5,5,'#edc787')+oval(-8,-34,2,2,ink),at(0,0,.99))
}

// Figure coordinates are relative to the heels. The grip is also the
// pivot of the flag. Turn through front and three-quarter drawings.
export const wardrobe={
 hiker:['oak',1,'brim',1,'beard'],
 climber:['tan',0,'braid',3,'bag'],
 painter:['blue',3,'beret',0,'glass'],
 weaver:['brick',2,'wrap',0,''],
 guardian:['ivory',2,'curls',1,'glass'],
 sleepy:['blue',0,'band',0,'bag'],
 dad:['blue',1,'cap',0,'glass beard'],
 mum:['ivory',2,'bun',0,'bag'],
 elder:['oak',3,'sweep',4,'glass beard'],
 teen:['brick',0,'long',1,'bag'],
 junior:['blue',2,'curls',0,''],
 kid:['tan',3,'wool',1,'bag'],
 scout:['brick',0,'curls',1,'beard'],
 student:['smoke',2,'sweep',0,'glass'],
 teacher:['ivory',1,'long',0,'glass'],
 boy:['blue',1,'curls',0,'bag'],
 friend:['tan',0,'bun',2,''],
 artist:['blue',3,'sweep',2,'glass'],
 guide:['tan',3,'braid',3,''],
 rambler:['oak',0,'brim',1,'beard'],
 son:['brick',3,'band',3,''],
 neighbour:['blue',1,'wrap',0,'glass'],
 potter:['ivory',2,'beret',0,''],
 skater:['smoke',3,'curls',3,'bag'],
 guard:['brick',3,'sweep',3,'']
}
export function visitor(who,{stride=0,yaw=1,gaze=yaw,down=.35,leaves=false,phone=false,flag=false,wave=0,kick=0,raise=0,alone=false,touch=0,arrow=false,placing,tucked=false}={}){
 const [coat,tone,cut,h,spec]=wardrobe[who]
 const [dark,mid,hi,trim]=coats[coat],[u,v,w]=complexions[tone]
 const father=who==='dad',mum=who==='mum',old=who==='elder',child=who==='kid'
 const swing=Math.sin(stride), step=Math.cos(stride)
 const bob=stride?1.8*Math.cos(stride*2):0
 const lean=old?6:father?2+down*3:1
 const neck=old?-64:-68
 const looking=(down*44-14)*yaw
 const toe=father?'#893422':ink
 function leg(i){
   const lift=stride?Math.max(i*step,0)*(child?11:8):0
   const x=i*(7+15*swing*yaw*(1-kick))+(i===1?kick*40:0)
   const y=-lift+(i===1?kick*4:0)
   const k=x*.46+(3+lift*.57)*yaw
   const bend=-15-lift*.68+k*.03
   const d='M'+(i*5)+' '+(-31+bob)+'L'+k+' '+bend+'L'+x+' '+(y-5)
   return line(d,i>0?'#384461':ink,11,round)+
     line('M'+(i*5+3)+' '+(-29+bob)+'L'+(k+3)+' '+(bend-1)+'L'+(x+3)+' '+(y-6),i>0?'#68708a':'#38334a',2,round)+
     g('',box(-5,-10,10,5,trim)+path('M-6 -7L5 -8L9 -4L14 -2L13 2H-6Z',toe)+
      path('M2 -8L6 -8L9 -4L14 -2L14 0L8 -2Z',father?'#db682c':'#615369')+
      line('M4 -6L2 -3M7 -5L5 -2',cream,1.2)+
      path('M-6 -1L7 0L14 -1V3H-6Z',father?'#ffb054':trim),
      at(x,y,father?1.15+(i===1?.32*kick:0):1,(-i*step*swing*29-12*kick)*yaw)+' scale('+(yaw<0?-1:1)+' 1)')
 }
 function arm(far){
   const dir=yaw
   const sx=far?-5:1, [ex,ey,hx,hy]=far&&flag?[-16,-34,-21,-43]:
    !far&&tucked?[10,-32,12,-42]:
    !far&&placing!==undefined?[12,-40,26,-47+18*placing]:
    !far&&raise?[19,-39-raise*16,28,-45-raise*33]:
    !far&&touch?[23,-50,28+16*touch,-51-4*touch]:
    !far&&mum&&phone?[7*dir,-40,27*dir,-42]:
    mum?[8*dir,-39,26*dir+(far?-10:10)*(1-Math.abs(dir)),-44]:!far&&phone?[6*dir,-34,26*dir+3,-36-down*9]:
    !far&&wave?[14,-51,20+wave*7,-69]:!far&&old?[8*dir,-41,23*dir,-42]:
    [sx+(far?1:-1)*swing*10,-37,sx+(far?1:-1)*swing*21,-27-6*Math.abs(swing)]
   const elbow='M'+sx+' -49L'+ex+' '+ey+'L'+hx+' '+hy
   const screen=phone&&!far&&!touch
   return line(elbow,dark,12,round)+g('',line(elbow,far?dark:mid,9,round),at(0,-1))+
    line('M'+sx+' -54L'+ex+' '+(ey-5)+'L'+hx+' '+(hy-4),far?mid:hi,2.3,round)+
    g('',box(-5,-4,7,9,trim)+(screen?g('',box(-6,-20,12,22,'#161527')+box(-4.6,-17,9.2,15,cream)+
      line(arrow&&father?'M4 -10H-3.8M.1 -14L-3.8 -10L.1 -6':arrow?'M3 -3V-11H-4M-1 -14L-4 -11L-1 -8':father?'M0 -4V-15M-3 -12L0 -15L3 -12':'M-2 -4L2 -9H-2L1 -15',arrow&&father?'#0b5261':'#b56336',arrow&&father?2.2:1.5)+
      oval(0,0,1,1,cream),at(3*dir,1,arrow&&father?1.36:father?1.14:1,dir*(arrow&&father?6:18))):'')+
      oval(0,0,4.8,4.6,u)+path('M-4 -2Q-4 -6 -1 -5L5 -3L4 3L-3 3Z',v)+
      line('M-3 -3L2 -2M0 0L4 0M0 2L3 2',w,1.45,round)+
      (touch&&!far?line('M1 -2L12 -3',w,3.2,round):'')+
      (wave&&!far?line('M-3 -2L-6 -7M-1 -3L-2 -10M1 -2L2 -9M3 -2L6 -7',w,2,round):''),at(hx,hy))
 }
 const coatBody=path('M-16 -25Q-16 -54 -7 -58L7 -58Q17 -54 16 -38L19 -25Q6 -20 -16 -25Z',dark)+
 path('M-6 -52L5 -58Q16 -52 15 -37L17 -29L9 -28L2 -31L-6 -29Z',mid)+
 path('M4 -56Q17 -55 15 -35L13 -33L9 -47Z',hi)+
 path('M1 -47L4 -36L11 -28L1 -31L-3 -35Z',dark)+
 line('M7 -52L11 -29',trim,1.6)+path('M-14 -55Q-3 -64 10 -59L10 -54L7 -52L-7 -50Z',father?'#bc3623':trim)+
 (spec.includes('bag')?path('M-9 -55Q-23 -58 -25 -41L-22 -30L-13 -29L-8 -50Q0 -51 -1 -42L2 -42Q2 -55 -9 -55Z',ink)+path('M-12 -53Q-23 -52 -23 -42L-15 -42Z','#bc7034')+box(-23,-39,8,6,'#884130'):'')
 const face=g('',head(tone,cut,h,0,spec,gaze),at(0,66))
 const husk=leaves&&father?path('M13 -11Q-4 -13 -18 -4L-13 -10L-27 -12L-9 -14L-14 -24L-5 -18L-10 -27L5 -17L3 -24L9 -18Z','#ffbf3e')+
    path('M-10 -25L-2 -15L11 -12L-2 -17ZM-23 -12L-10 -16L-7 -13L-18 -12L-13 -10Z','#fff289')+path('M-9 -15L-17 -3L-22 2L-19 -5L-23 -4Z','#c07b1d'):''
 return leg(-1)+leg(1)+g('',arm(true)+g('',coatBody,'skewX('+(-lean*.65)+')')+
   path(yaw<0||mum?'M-3 -66L6 -66L5 -56L0 -54L-3 -58Z':'M-4 -66L8 -66L9 -55L3 -54L-4 -58Z',u)+
   g('',face+husk,at(lean*yaw,neck+down*1.8,child?1.16:1,looking))+
   (old?g('',line('M19 -43Q23 -49 26 -43L'+(28-7*swing)+' '+(-bob),ink,3,round)+line('M26 -40L'+(29-7*swing)+' '+(-bob),'#f7ac4e',1.5),at((yaw-1)*23,0)):'')+
   arm(false),at(0,bob))+(mum&&!alone?g('',buggy(leaves,yaw,down<0),at(53*yaw,-3+10*(1-Math.abs(yaw)),.74)):'')
}
