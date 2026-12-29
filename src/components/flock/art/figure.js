import {pts,g,path,line,oval,trans,shadeInk} from './brush.js'
  // One unit of apparent vertical height casts a little over a unit
  // along the turf. Grounded points (hooves, studs, grazing mouths) stay put.
  function sun(x,y,ground=0){
    const height=Math.max(0,ground-y)
    return [x+height*1.23,ground+height*.34]
  }
  function taper(a,b,width,endWidth=width){
    const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1
    const offset=(p,d)=>[p[0]+dy*d/len,p[1]-dx*d/len]
    return path('M'+pts([offset(a,width),offset(b,endWidth),offset(b,-endWidth),offset(a,-width)])+'Z',shadeInk)
  }
  // Shirt light, local colour, shadow, shorts, shorts light, stockings, trim.
  const kit=[
    ['#b84a74','#852048','#531436','#281933','#50304c','#98234d','#fff4d2'],
    ['#fff6aa','#ffda5f','#d29636','#182a46','#334765','#ffda5f','#253254'],
    ['#444253','#22212f','#161825','#151725','#383445','#212332','#f3eccb'],
    ['#75d7f4','#3281c7','#23426d','#192e50','#2c5785','#3f95d7','#efffed'],
    ['#97aba2','#557566','#2a4748','#243337','#435354','#344340','#f7e7b5'],
    ['#fffbed','#ebdcce','#ba9c9a','#354654','#64707e','#324457','#882955'],
    ['#88b3ae','#3c7e7c','#1c4553','#2c3038','#4c4c67','#514a50','#f8e6bf']]
  const skins=[
    ['#ffdbac','#e79e78','#b35c47','#723a39'],
    ['#efac79','#ae5e40','#733d33','#462831'],
    ['#ffcf8f','#d78350','#9f4839','#69373a'],
    ['#bd7751','#804133','#5c2d2e','#311e27']]
  const hair=['#211c25','#42252a','#865236','#d3ae6a','#d9cfc2','#37232c']
export function figure(K,S,draw) {
    let [lit,shirt,fold,pants,pleat,sock,trim]=kit[K],[light,skin,tan,dark]=skins[S]
    const turn=(x,y,r,s=1)=>'transform="translate('+x+' '+y+') rotate('+r+') scale('+s+' 1)"'
    const between=([x,y],[a,b])=>turn(x,y,Math.atan2(x-a,b-y)*180/Math.PI)
    const gap=([x,y],[a,b])=>+Math.hypot(a-x,b-y).toFixed(2)
    let silhouette='',prints=''
    // Model each ankle on its own patch of turf, including a lifted heel.
    function footShadow(A,B,C,side,r){
      let a=r*Math.PI/180
      function sole(x){return [C[0]+Math.cos(a)*side*x-8*Math.sin(a),C[1]+8*Math.cos(a)+Math.sin(a)*x*side]}
      let heel=sole(-4),toe=sole(K===4&&r===-36?18:13),raised=C[1]<-17
      let floor=raised?0:Math.max(heel[1],toe[1])
      let ankle=sun(...C,floor)
      let root=sun(...A,2),knee=sun(...B,floor*.48+side*2)
      silhouette+=taper(root,knee,10,5.4)+taper(knee,ankle,5.6,3.1)+
        line('M'+pts([sun(...heel,floor),ankle,sun(...toe,floor)]),shadeInk,6.3,'stroke-linecap="round"')
      if(!raised){
        if(Math.abs(r)>14){
          if(heel[1]>toe[1])toe=[heel[0]+side*5,floor]
          else heel=[toe[0]-side*5,floor]
        }
        prints+=line('M'+pts([heel,toe]),'#0b2326',4.8,'stroke-linecap="round"')+
          oval((heel[0]+toe[0])*.5+1,floor+.4,11,3.7,'#092724','opacity=".5"')
      }
    }
    function armShadow(A,B,C){
      let depth=A[0]<0?-7:7
      let shoulder=sun(...A,depth*.65),elbow=sun(...B,depth),wrist=sun(...C,depth*1.22)
      silhouette+=taper(shoulder,elbow,7.6,4.7)+taper(elbow,wrist,4.9,3)+oval(...wrist,6,4.2,shadeInk)
    }

    function leg(A,B,C,side,shoe='#211e2a',tilt=0){
      let m=gap(A,B),n=gap(B,C),l=Math.min(m*.8,24)
      footShadow(A,B,C,side,tilt)
      let thigh=g(between(A,B),path('M-9 -3H9L6 '+m+'q-5 9 -12 1Z',tan)+path('M-7 1H5L3 '+(m-4)+'l-7 6Z',skin)+
        path('M-12 -7L11 -6L12 '+l+'l-23 1L-13 '+(l-4)+'Z',pants)+path('M-10 -5L0 -4L-5 5L0 '+(l-3)+'l-11 2Z',pleat)+
        path('M-9 0L-8 '+(l-2)+'h2L-7 0Z',K<2?shirt:fold))
      let calf=g(between(B,C),path('M-6 -3Q1 -5 6 -2L4 10L-5 12Z',tan)+path('M-6 -1L0 2L-1 12L-5 9Z',skin)+
        path('M-6 6L6 5Q8 13 4 '+(n-6)+'L4 '+(n+1)+'h-8l1 -6Q-8 14 -6 6',fold)+path('M-6 6H3L1 '+n+'H-4Q-3 22 -6 16Z',sock)+path('M-6 8h12v1.8h-12Z M-5 11h10v1h-10Z',trim)+line('M-5 13L-3 '+(n-2),lit,1.4))
      let boot=g(turn(...C,tilt,side),path('M-5 -2L3 -2L7 1Q15 2 15 6Q12 9 3 7H-5Z',shoe)+
        path('M-4 -2L2 -2L6 1H-3Z',pleat)+
        path('M-4 6L14 5L14 7L11 7V9H9V7H4V8H2V7H-3V9H-5Z','#161624')+
        line('M2 1l-2 3M5 1L3 4M7 2L6 4',trim,.94))
      return calf+thigh+boot}

    function hand(X,Y,r,gesture,flip=1){
      let d='M-3 -2L3 -2L4 4L2 8L-3 7L-4 3Z'
      if(gesture==='wide')d='M-3 -3L3 -2L7 3L6 4L3 3L4 10L3 11L1 5L1 12L0 12L-1 6L-2 11L-3 10L-3 6L-5 8L-5 6L-4 2Z'
      if(gesture==='index')d='M-3 -2L2 -2L5 3L4 6L0 6L-2 13L-3 13L-4 4Z'
      if(gesture==='palm')d='M-4 -3H3L6 3L5 5L3 3L2 11L-2 11L-4 3Z'
      if(gesture==='glove')return g(turn(X,Y,r,flip),path('M-4 -4L5 -4L5 4L9 7L7 9L4 8L2 14L-5 14L-8 5Z',trim)+path('M-5 1H6L4 -4H-4ZM-6 8L-2 5L1 7V14H-4Z',lit))
      return g(turn(X,Y,r,flip),path(d,skin)+path('M-4 0L-1 4L2 6L-2 7Z',tan)+line('M2 -1L3 3',light,1.25))}

    function arm(A,B,C,r=0,gesture='',flip=1,watch=false){
      let m=gap(A,B),n=gap(B,C),l=K===3||K===4?m+1:Math.min(16,m*.65)
      armShadow(A,B,C)
      return g(between(A,B),path('M-6 0H6L4 '+m+'q-3 6 -8 0Z',tan)+path('M-5 0H3L-1 '+m+'h-3Z',skin)+
        path('M-9 0Q-7 -10 2 -8Q8 -7 8 2L8 '+l+'l-16 1Z',shirt)+path('M-9 0Q-7 -9 2 -8Q-4 -4 -4 7L-7 10Z',lit)+path('M8 0L8 '+l+'H-1L3 7L0 5Z',fold)+
        line('M-8 '+(l-2)+'l16 -1',trim,2))+
        g(between(B,C),path('M-4 -1Q0 -5 4 -2L3 '+(n+1)+'h-6L-5 6Z',K===3?shirt:tan)+path('M-4 -1L2 0L-1 '+n+'h-2L-5 6Z',K===3?lit:skin)+line('M-4 1L-3 '+(n-3),K===3?trim:light,1.1)+
        (watch?path('M-4 '+(n-7)+'h8v5h-8Z','#1d1c28')+oval(0,n-4,2,2,'#859798'):''))+hand(...C,r,gesture,flip)}
    // The local origin of a shirt is the centre of the collar.
    function torso(X,Y,r=0,num='',back=false,len=47,w=1){
      let hip=sun(X-Math.sin(r*Math.PI/180)*len,Y+Math.cos(r*Math.PI/180)*len,2)
      let neck=sun(X,Y,1)
      silhouette+=taper(hip,neck,13,15)+oval(...neck,8,14,shadeInk)
      let panel=path('M-9 -2L-21 4L-17 21L-14 36L-17 45Q-9 50 16 46L15 40L18 21L22 4L8 -2Z',shirt)+
        path('M-8 -2L-21 4L-17 18L-15 36L-10 30L-8 14L-4 13L-11 7L2 10Z',lit)+
        path('M18 6L12 15L14 24L5 33L13 30L0 41L10 39L-8 47L16 46L15 41Z M-17 21L-8 26L-14 26L-10 39L-15 42Z',fold)+
        path('M-17 44L-7 39L-11 44L3 42L-5 45Z',lit)+
        path(back?'M-9 -2Q0 4 9 -2L8 2Q0 7 -9 1Z':'M-10 -2L1 6L9 -2L8 3L2 10L-9 3Z',trim)
      if(K<2)panel+=line('M-10 -1L-20 4M9 -1L19 3',trim,1.65)
      if(K===2)panel+=path('M-13 17L-4 18L-5 26L-12 25ZM5 18H13L12 25L6 26Z','#353240')+line('M-13 17L-4 18M5 18H13','#c3c4b9',.9)
      if(num)panel+='<text text-anchor="middle" x="0" y="34" fill="'+trim+'" font-size="26" font-weight="900" font-family="Arial, sans-serif" transform="scale(.86 1)">'+num+'</text>'
      return g(turn(X,Y,r),g('transform="scale('+w+' '+len/47+')"',panel))}

    function head(X,Y,dir,r,style=0,back=false,beard=false){
      let h=sun(X,Y,1)
      silhouette+=g(trans(...h),path('M-20 -6L-10 -6Q-5 -15 6 -12Q16 -10 16 0Q17 9 8 12Q-4 14 -10 7L-20 6Z',shadeInk))
      let c=hair[style],hc=['#59403a','#7e493a','#b47746','#ffe590','#fff1cc','#72534b'][style]
      let cap=[
        'M-12 3Q-16 -4 -12 -11L-8 -10Q-5 -16 1 -13Q7 -15 11 -9L10 -6L3 -5L-2 0L-4 4L-9 4L-9 8Z',
        'M-12 6Q-19 2 -15 -3Q-19 -9 -12 -11Q-11 -18 -4 -15Q1 -20 6 -15Q14 -16 13 -8Q7 -3 2 -5L-4 -1L-6 6Z',
        'M-12 5L-14 -5L-11 -10L-14 -11L-5 -13L-1 -16L0 -14Q7 -15 13 -10L9 -5L2 -5L-4 3L-10 6Z',
        'M-11 7Q-16 -1 -12 -9Q-10 -14 0 -14L8 -13L7 -11L13 -11L10 -6L0 -4L-5 2L-5 6Z',
        'M-11 7Q-17 -2 -13 -7L-9 -9Q-4 -16 4 -14L12 -10L6 -6L-1 -4L-4 1L-7 4Z',
        'M-11 7Q-18 -5 -9 -11Q-2 -16 6 -12L9 -10Q0 -12 -2 -7L-6 0L-6 4Z'][style]
      let captain=back&&style===1&&S===3
      let official=K===2, puzzled=beard===true||captain
      let face=path('M-12 -1Q-12 -13 1 -13Q11 -12 11 -3L12 0L15 4Q16 6 12 6L11 12Q11 16 5 15L-2 13L-7 9Z',skin)+
        path('M-12 -2L-3 -8L1 -4L-3 1L0 7L10 13L7 15L-5 12L-11 6Z',tan)+
        path('M0 -10L7 -10L11 -4L10 -2L5 -3L2 -1L4 -5Z M11 1L15 5L11 4ZM3 4L9 5L6 7Z',light)+
        path('M-9 4Q-12 -2 -6 0L-4 6L-7 7Z',skin)+path('M-9 2Q-6 0 -6 5Z',tan)
      if(back){
        face+=path(captain?'M-13 -5Q-8 -17 6 -10L4 -4L1 -1L0 6L-4 10L-9 9L-13 4Z':'M-13 -5Q-8 -17 7 -10L9 1L5 5L4 10L-8 9L-13 5Z',c)
        face+=g(trans(captain?0:6,2),path('M-1 0Q5 -3 4 2L1 5L-1 4Z',skin)+path('M1 1L3 .2L2 3Z',tan))
      }
      if(!back||captain){
        let brow=official?'M3 -1.2Q6 -4 10 -2.8L10 -1.55Q6 -2.4 3 -.4Z':
          puzzled?'M3 -2Q5 -5.8 10 -4.8L10 -3.6Q6 -4 3 -1Z':'M3 -1.5Q6 -5 10 -3L9 -1.8Q6 -3.5 3 -.5Z'
        let irisY=official?2.37:1.72
        face+=path(brow,c)+path('M4 1.8Q6 -1 10 1Q10 4 6.8 3.7Z',dark)+
          path('M4.7 1.9Q6.8 -.3 9.9 1Q9.4 4.9 4.7 1.9Z','#fff1cd')+
          oval(8.6,irisY,1.32,1.55,'#261d24')+oval(8.2,irisY-.58,.42,.37,'#ffe6b8')+
          path('M11 5L14 5.7L11 6.6Z',tan)
        if(beard)face+=path(official?'M4 7Q8 4.7 12 6L13 8.8L9 8L3.6 9.1Z':'M-5 3L3 8L8 6L12 7L11 14L5 16L-2 13Z',c)
        if(official)face+=line('M7 9.1L11.5 9.1','#412431',1)
        else if(captain||K===3)face+=oval(10,9,1.9,2.25,'#351e2a')+line('M9 7.7L11 7.7',light,.8)
        else if(beard)face+=path('M6.4 9Q9 7 12 9L11 10L8 10Z','#efa27c')+line('M8 9.35L11 9.4',dark,.9)
        else face+=path('M7 9Q8 7 12 8.6L11 10L8 10Z',dark)
      }
      face+=path(cap,c)+path('M-12 -5Q-10 -12 -3 -12L-7 -10L-1 -11L-5 -8L-9 -8Z',hc)
      if(captain)face+=path('M-12 -9L-8 -13L-4 -12L-1 -15L4 -13L0 -11L-7 -10Z','#af6b46')
      return g(turn(X,Y,r,dir),g(trans(0,0,official||puzzled?1.075:1),face))}
    function neck(x,y,t=0){return g(turn(x,y,t),path('M-7 -15H6L7 1L1 5L-7 1Z',tan)+path('M-6 -10L6 -3L6 0L-6 -3Z',dark))}
    const figure=draw({leg,arm,torso,neck,head,skin,footShadow})

    return {figure,shadow:silhouette,contact:prints}
}
