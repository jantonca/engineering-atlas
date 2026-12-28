import { path, line, group, oval, rng, splash, deg } from './brush.js'

function spray(r,h){
 let mist=''
 for(let i=0;i<14;i++){
   const a=r(0,2*Math.PI), t=r(.12,.89), x=Math.sin(a)*t*39,y=Math.cos(a)*t*h
   mist+=line('M'+x+' '+y+'l-.3 '+r(.2,1.65),'#fffbec',r(.44,1.1),r(.4,.91))
 }
 if(r()>.28)mist+=splash(r(-20,16),r(-.86*h,-.36*h),r(.52,1.19),r)
 return mist
}
// The runner lifts the ribs from beside the shaft. Their tips sweep an arc
// while the loose cloth between them gradually draws taut.
export function canopy(i,frame){
  const r=rng(6719*i+41), angle=i===0?11:r(-38,39)
  const t=frame/10
  const span=.12+.88*Math.sin(t*Math.PI/2)
  const fold=34*Math.cos(t*Math.PI/2)

  const rise=r(10,19), h=r(25,33), spin=r(0,45)
  const tip=[r(-4,4),-rise]
  const point=(i,k=1)=>[40*span*k*Math.cos((spin+45*i)*deg),fold+(h*span*k*Math.sin((spin+45*i)*deg))]
  // Each gore bows from the crown to a rib tip. Adjacent cloth panels share that rib.
  const bow=i=>[point(i)[0]*.64+tip[0]*.55,point(i)[1]*.6-rise*.93]
  let panels='', seams='',rim='M'+point(0)
  for(let j=0;j<8;j++){
    const p=point(j), q=point(j+1)
    const curve=Math.sin((spin+45*j+22.5+angle)*deg)
    const edge='Q'+point(j+.5,.932-.104*curve-.15*(1-t))+' '+q
    const d='M'+tip+'Q'+bow(j)+' '+p+edge+'Q'+bow(j+1)+' '+tip+'Z'
    const light=-Math.cos((spin+45*j+22.5+angle-34)*deg)
    panels+=path(d,light>0?'#fffacd':'#8d1007',.04+.211*Math.abs(light)+r(-.028,.03))
    const rib='M'+tip+'Q'+bow(j)+' '+p
    seams+=line(rib,light>.2?'#ffffcf':'#9c2b10',.65,light>.2?.5:.35)+
       oval(p[0],p[1],.75,.65,'#511c18',.74)
    if(curve<-.31)seams+=line('M'+p+edge,'#fff0ae',.9,.75)
    rim+=edge
  }
  // Below the crown the near gores hide the far side until the rim flattens.
  const cloth=frame<9?Array.from({length:8},(_,j)=>path('M'+tip+'Q'+bow(j)+' '+point(j)+'L'+point(j+1)+'Q'+bow(j+1)+' '+tip,'url(#copper)')).join(''):''
  const silk=cloth+path(rim,'url(#copper)')+panels+path(rim,'url(#silk)')+seams+path(rim,'url(#bloom)')+
    oval(tip[0]+1,tip[1]+1,2.4,1.15,'#c13d17',.6)+
    line('M'+tip+'l-.75 -3.8','#462933',1.5)+oval(tip[0]-.8,tip[1]-3,1,.66,'#ffdfbb')+(frame>7?spray(r,h):'')
  const water=frame>6&&frame<10?splash(33+frame-6,-5*(frame-6),1.3,r)+splash(-36,-3*(frame-6),1.2,r):''
  return group(silk+water,'rotate('+angle*t+')')

}
