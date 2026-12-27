import { path, line, group, move, oval, rng, splash } from './brush.js'

export function pavement(wet){
  // Project a pair of axes on the square. The long edge of each slab follows the stand.
  const P=(u,v)=>{
    let z=v-.28*u, k=1/(1-.00048*z)
    return [940+(u+.44*v)*k,560+z*k]
  }
  const quad=(u,v,w,h)=>'M'+[P(u,v),P(u+w,v),P(u+w,v+h),P(u,v+h)].join('L')+'Z'
  let stone='', r=rng(97304)
  for(let j=-15;j<9;j++){
    let v=j*72
    for(let i=-11;i<=10;i++){
      let u=(i+(j%2)*.5)*157
      stone+=path(quad(u,v,157,72),r()>.5?'white':'black',r(.014,.088))
      stone+=line('M'+P(u,v)+'L'+P(u,v+72)+'L'+P(u+157,v+72),'#1b364c',1.4,.21)
    }
  }
  // A narrow storm drain runs beside each paved border.
  for(let u of [-1140,540]){
    stone+=path(quad(u,-1200,49,2000),'#385066',.34)
    for(let e of [2,45])stone+=line('M'+P(u+e,-1200)+'L'+P(u+e,800),'#1b3246',2,.5)
    for(let v=-1100;v<630;v+=12){
      stone+=path(quad(u+11,v,28,5),'#142c40',.6)+line('M'+P(u+11,v+6)+'L'+P(u+39,v+6),'#c7dbdd',1,.45)
    }
  }
  // Cut each tread back to meet the side cheek. Its riser faces the window.
  let edge=path(quad(-2400,-1500,1960,803),'#2e4353')
  for(let j=6;j>=0;j--){
    const v=-622-j*30, end=-426
    edge+=path(quad(-2460,v,2460+end,26),j%2?'#8295a1':'#748c9c')+
      path(quad(-2460,v+24,2460+end,9),'#203647')+
      line('M'+P(-2460,v+23)+'L'+P(end,v+23),'#c1d7df',2)+
      path(quad(end,v,5,32),'#1a3145')
    for(let i=-12;i<-2;i++){
      const u=(i+(j%2)*.5)*188
      edge+=line('M'+P(u,v)+'L'+P(u,v+23),'#223548',1,.58)
      if(wet)edge+=line('M'+P(u+8,v+20)+'L'+P(u+r(60,164),v+20),'#deffff',1.6,r(.3,.86))
    }
  }
  edge+=path(quad(-467,-1000,49,420),'#324b61')+
    path(quad(-467,-1000,38,403),'#748996')+
    line('M'+P(-467,-1000)+'L'+P(-467,-597)+'L'+P(-429,-597),'#adbdc2',2)+
    path(quad(-467,-597,38,17),'#172f41')+
    line('M'+P(-467,-580)+'L'+P(-418,-580),'#1e3544',3)
  const field=fill=>'<use href="#field" fill="'+fill+'"/>'
  return field(wet?'url(#sky)':'url(#dry)')+stone+edge+field('url(#clouds)')+
    field('url(#wash)')+(wet?puddles():'')
}
function puddles(){
 const r=rng(975234)
 let pools='', broken=''
 for(let i=0;i<80;i++){
   let x=r(-30,1650),y=r(150,1010), k=r(.32,1.28)
   if(y<253-x*.19)continue
   const c=r()>.45?'#f5fffa':'#18334c'
   const d='M-136 0L-94 -2L-63 -8L-71 -10L-35 -11L-15 -18L35 -18L15 -12L43 -13L76 -6L115 -4L78 -1L136 0L30 7L56 8L2 10L-10 17L-88 18L-48 12L-126 11L-86 6Z'
   pools+=group(path(d,c,r(.071,.24)),`translate(${x} ${y}) scale(${k} ${k*r(.5,1.68)}) rotate(${r(-7,0)})`)
 }
 for(let i=0;i<1150;i++){
   const x=r(-95,1650),y=r(80,1030),w=r(7,120), h=r(.48,3.8)
   if(y<254-x*.19)continue
   broken+=path(`M${x} ${y}l${w} ${-h}l${-w*.37} ${h}Z`,r()>.28?'#f6fff9':'#092744',r(.02,.31))
 }
 return group(pools,'','filter="url(#edge)"')+group(broken,'','filter="url(#shiver)"')
}

export function rack(n){
 const r=rng(n*51), l=27*n
 const run=(start,end,fill)=>path(`M0 ${start}l${l} ${-l*.28}v${end-start}l${-l} ${l*.28}Z`,fill)
 const bar=(h,c,w=1)=>line(`M0 ${h}l${l} ${-l*.28}`,c,w)
 let d=run(-67,-48,'#223849')+run(-17,-6,'#314657')+run(-6,-1,'#182735')+bar(-12,'#9babb1',2)
 let cloth=''
 for(let i=0;i<n;i++){
   let a=i*27+14, b=-a*.28
   d+=group(path('M-12 -11l19 -5l5 4l-20 5Z','#0f202b')+line('M-7 -10l13 -3','#5a717a',1.3),move(a,b))
   const hook=line('M0 -55V-80C0 -91 13 -94 13 -83','#0d1b24',4.3)+
     line('M-1 -76V-82Q0 -89 7 -89','#7e959e',1.4)+oval(13,-83,2.1,1.6,'#192932')
   const folds=path('M-2 -13L-6 -25L-7 -40L-10 -51L-8 -58L-3 -55L-1 -61L3 -57L9 -59L10 -53L7 -41L6 -26L3 -14Z','#fa4c0f')+
     path('M10 -53L6 -54L3 -36L1 -14L4 -17L7 -32L7 -40Z M-1 -60L-1 -28L-4 -55Z','#be270c')+
     path('M-9 -53L-6 -50L-3 -29L-2 -16L-5 -25Z M-4 -55L-2 -57L-2 -33Z M0 -58L4 -57L1 -25Z','#ff9028')+
     path('M-9 -56L-7 -52L-2 -56L2 -52L8 -57L6 -51L1 -50L-3 -53L-7 -50Z','#ffba61')+
     path('M-7 -38L8 -40L8 -36L-7 -34Z','#ae2509')+
     line('M-7 -38L6 -40','#ff883a',2)+oval(-4,-37,1,1,'#ffd78a')+
     line('M1 -15v8','#0e202d',2.6)
   cloth+=group(hook+group(folds,`rotate(${r(-4,4)} 0 -55)`),move(a,b),'class="umbrella folded"')
 }
 // Top face, slot dividers and release housings
 d+=path(`M-10 -77l${l} ${-l*.28}l10 12l${-l} ${l*.28}Z`,'#698391')+
    bar(-65,'#bbd1d8',1.8)+bar(-60,'#0a1823',6)+bar(-52,'#0f2432',2)
 for(let i=0;i<n;i++){
   let a=i*27+14
   d+=group(path('M-10 -67L6 -72L11 -65L11 -59L-7 -54L-10 -56Z','#172631')+
    path('M-10 -67L6 -72L11 -65L-7 -60Z','#496572')+
    line('M-9 -66L4 -70','#96b5be')+line('M-3 -68L3 -61','#101e2d',6)+
    line('M-6 -58l4 -1','#d7e2db',1.8),move(a,-a*.28))
 }
 const upright=path('M-11 -79L2 -83L12 -71L12 -2L-1 2L-11 -11Z','#1a2e3b')+
   path('M-11 -79L-1 -67V2L-11 -11Z','#405b6b')+
   path('M-11 -79L2 -83L12 -71L-1 -67Z','#a4bcc5')+
   path('M-9 -79L1 -82L9 -72L-1 -69Z','#203448')+
   line('M1 -63L10 -66','#85a4b3',2)+line('M-10 -78L-1 -67V0','#cbe5e7',1)+
   oval(5,-9,1.5,1.8,'#5c7e8c')
 d+=cloth
 for(let i=0;i<n*3;i++){
   let u=r(0,l), v=-u*.28-r(65,75)
   d+=i%5===0?splash(u,v,r(.5,.94),r):line(`M${u} ${v}l2 -.4`,'white',r(.7,1.7),r(.4,.9))
 }
 d+=group(upright,move(-6,2))+group(upright,move(l+5,-l*.28-1))
 return d
}
