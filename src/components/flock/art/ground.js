import {pt,pts,g,layer,path,line,oval,trans,shadeInk,f} from './brush.js'
export function landscape({phone,W,H,margin,P,world,L,edge,fence,hinge,latch}){
  let seed=37
  function rand(){return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}
  const at=(x,y,z)=>P(x,y,z).slice(0,2), poly=(...args)=>'M'+pts(args.map(i=>at(...i))), rect=(x,y,b,d)=>poly([x,y],[b,y],[b,d],[x,d])+'Z'
  function arc(x,y,r,start=0,end=2*Math.PI){
    return 'M'+pts(Array.from({length:97},(_,i)=>at(x+r*Math.cos(start+(end-start)*i/96),y+r*Math.sin(start+(end-start)*i/96))))}
  let defs='',land='',field='',pitch='',lines='',cloud='',gate='',goal='',shadows=''
  // Long mower passes, with the darker green of the uncut verge beyond.
  function gradient(id,xy,stops,radial=false){
    let tag=radial?'radialGradient':'linearGradient'
    defs+='<'+tag+' id="'+id+'" gradientUnits="userSpaceOnUse" '+(radial?['cx','cy','r']:['x1','y1','x2','y2']).map((a,i)=>a+'="'+xy[i]+'"').join(' ')+'>'+
      stops.map(([i,c,o=1])=>'<stop offset="'+i+'" stop-color="'+c+'" stop-opacity="'+o+'"/>').join('')+'</'+tag+'>'
    return 'url(#'+id+')'}
  const extent='M-1300 -500H2900V2500H-1300Z'
  land=path(extent,gradient('meadow',[430,170,1350,620],[[0,'#98b052'],[.37,'#73a947'],[.75,'#478347'],[1,'#254f40']]))
  let straw=gradient('stubble',[203,0,330,phone?540:330],[[0,'#f4efbb'],[.42,'#dbe09c'],[.74,'#bec874'],[1,'#9ba84e']])
  field=path(rect(-22,-68,56,fence),straw)
  let turf=gradient('turf',[350,230,580,H],[[0,'#7faa46'],[.19,'#52a352'],[.51,'#2c9158'],[.72,'#177851'],[1,'#0d4b40']])
  pitch=path(rect(-14,edge,L,13),turf)
  let cuts=phone?3:6
  for(let i=-6;i<cuts;i++){
    let x=i*L/cuts,b=(i+1)*L/cuts
    pitch+=path(rect(x,edge,b,13),i%2?'#dce953':'#005144','opacity="'+(i%2 ? .135:.24)+'"')
    pitch+=path(rect(x,edge,x+.037,13),'#e8ef87','opacity=".08"')
    pitch+=path(rect(b-.038,edge,b,13),'#0e4d38','opacity=".09"')
  }
  pitch+=path(extent,gradient('sun',[W*.45,H*.37,W*.49],[[0,'#ffffb2',.16],[.38,'#eff465',.045],[1,'#004639',.0]],true))
  let side=gradient('pitch-edge',[W*.55,H*.48,W*.60],[[0,'#003f34',0],[.55,'#003f34',0],[1,'#002d39',.46]],true)
  defs+='<clipPath id="green">'+path(rect(-14,edge,L,13),'white')+'</clipPath>'
  pitch+=path(extent,side,'clip-path="url(#green)"')
  const chalk='#f3f6d8'
  function mark(d,w=5){return line(d,chalk,w,'opacity=".93" stroke-linejoin="round"')}
  for(let d of [rect(-14,edge,L,13),poly([0,edge],[0,13]),arc(0,0,phone?2.75:3.65),...phone?[rect(L,-4,L-2.1,4)]:[rect(L,-5,L-4.9,5),rect(L,-3.42,L-1.9,3.42),arc(L-3.4,0,2.36,2.26,4.02)]]){
    lines+=mark(d,phone?4:5)}
  lines+=path(arc(0,0,.145)+arc(L-3.4,0,.11),chalk)
  defs+='<filter id="mist" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="49"/></filter>'+
    '<filter id="penumbra" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation="1.25"/></filter>'
  // Close the banks of cloud outside the full bleed, including the extra
  // turf revealed by shallow windows. Only the soft lower edges cross the field.
  cloud=g('filter="url(#mist)"',
    path(phone?'M-460 498Q32 456 77 690T-460 1110Z':
      'M-960 364C-640 293 -579 492 -355 389S-170 277 -5 370Q246 306 264 472C420 572 243 719 115 720Q-39 873 -273 697Q-519 666 -730 916L-960 944Z',
      '#073e62','opacity=".36"')+
    path('M965 -302Q991 -14 1223 36Q1311 159 1437 143Q1528 302 1778 245Q1963 404 2145 286L2582 380V-302Z',
      '#233f50','opacity=".31"')+
    path('M1290 1340Q1270 972 1572 895Q1713 721 1974 835T2577 671V1340Z','#052b48','opacity=".39"'))
  // Fine, irregular blade tips. Short strokes run along the cut, tufts across it.
  function grass(){
    let rows=Array.from({length:16},()=>''),swaths=['','','','']
    for(let i=0;i<1350;i++){
      let x=rand()*(W+2*margin)-margin,y=rand()*H,[p,q]=world(x,y),len=rand()*.78+.07
      if(p>=L-.2||q>fence&&q<edge)continue
      let t=q<fence?2:0
      swaths[t+(i%2)]+=poly([p,q],[p+.012+rand()*.08,q+.03],[p+rand()*.16,q-len])+'Z'}
    pitch+=swaths.map((d,i)=>path(d,i%2?'#ffffbb':'#103d39','opacity="'+[.045,.045,.045,.16][i]+'"')).join('')
    for(let i=0;i<51000;i++){
      let x=rand()*(W+2*margin)-margin,y=rand()*H,[p,q]=world(x,y),k=P(p,q)[2]/82
      let dry=q<fence
      if(dry&&x<625&&y<210&&rand()<.88)continue
      let j=(dry?8:0)+Math.floor(rand()*8)
      let w=(.38+rand()*1.25)*k, h=w*(1.1+1.45*rand())
      if(j%4===1){w*=4;h*=.29}
      rows[j]+='M'+pt([x,y])+'l'+pt([w*.5-h*.28,-h])+'l'+pt([w*.5+h*.28,h*.84])+'Z'
      if(j%4===3&&rand()>.72)rows[j]+='m0 0l'+pt([w*.9,-h*1.5])+'v'+f(h*1.4)+'Z'
    }
    let ink=['#123828','#164234','#eff485','#fcffb2','#113e3f','#ffef9c','#fbffb8','#113d3c','#74663e','#9a905a','#fff9db','#fffae9','#fffce4','#ffffe5','#645336','#9d945b']
    return g('id="cut-grass"',rows.map((d,j)=>path(d,ink[j],'opacity="'+[.18,.14,.28,.44,.3,.22,.38,.24][j%8]+'"')).join(''))}
  let grain=grass()
  seed=37

  const F=(x,z=0)=>[x,fence,z]
  function rail(a,b,c,w){return line(poly(a,b),c,w,'stroke-linecap="square"')}

  function timber(a,b){
    let p=P(...a),q=P(...b),w=(p[2]+q[2])*.05
    return rail(a,b,'#352b33',w+1)+rail([...a.slice(0,2),a[2]+.03],[...b.slice(0,2),b[2]+.03],'#846548',w*.69)+rail([...a.slice(0,2),a[2]+.08],[...b.slice(0,2),b[2]+.08],'#f9db90',w*.21)}

  function post(x,y,h=1.18){
    let [a,b,k]=P(x,y)
    return g(trans(a,b,k/62),path('M-5 0V-'+f(50*h)+'l7 -1l4 2V-1L2 1Z','#362f32')+
      path('M-5 0V-'+f(50*h)+'l6 -1V1Z','#725139')+line('M-4 -2V-'+f(50*h),'#c69e60',1.2)+
      path('M-5 -'+f(50*h)+'l7 -2l4 3l-6 1Z','#fee8a3')+oval(-1,-41,1.3,1.4,'#332834')+oval(-1,-19,1.3,1.4,'#332834'))}

  function tuft(x,y,k,bright=false){
    let d='',e=''
    for(let i=0;i<9;i++){
      let x=rand()*18-9,h=2+rand()*11
      let blade='M'+pt([x,1])+'l'+pt([x*.65+rand()*6-3,-h])+'l'+pt([-x*.5,h*.87])+'Z'
      if(i%3===0)e+=blade;else d+=blade}
    return g(trans(x,y,k),path(d,bright?'#928d40':'#37633d')+path(e,bright?'#eddb72':'#87ad44'))}
  for(let [a,b] of [[-26,latch],[hinge,58]]){
    let fenceShade=''
    for(let z of [.39,.86]){
      gate+=timber(F(a,z),F(b,z))
      let t=at(a,fence),q=at(b,fence),m=P(a,fence)[2],n=P(b,fence)[2]
      fenceShade+=line('M'+pts([[t[0]+m*z,t[1]+m*z*.28],[q[0]+n*z,q[1]+n*z*.28]]),'#122b30',4)}
    for(let x=b==latch?b:a;x>=a&&x<=b;x+=b==latch?-1.97:1.97){
      let [X,Y,k]=P(x,fence)
      gate+=post(x,fence)
      fenceShade+=line('M'+pt([X,Y])+'l'+pt([k*1.14,k*.33]),'#122b30',7)
      gate+=tuft(X-6,Y,k/74)+tuft(X+7,Y+3,k/120)}
    shadows+=g('opacity=".78"',fenceShade)
    for(let i=0;i<130;i++){
      let x=a+rand()*(b-a),[X,Y,k]=P(x,fence+rand()*.13)
      gate+=tuft(X,Y,k/104,rand()<.47)}
  }
  // Galvanised hinges, the dark motor housing and a silver ram on the field side.
  let [X,Y,k]=P(...F(hinge))
  for(let dx of [hinge,latch]){
    let [x,y,m]=P(dx,fence)
    gate+=g(trans(x,y,m/60),path('M-7 1V-79L8 -80V0Z','#ab3214')+
      path('M-7 1V-79H2V0Z','#ff5a0e')+
      path('M-7 -79L3 -83L9 -80L2 -77Z','#ffba5b')+
      path('M-8 -8H8V0H-8ZM-7 -66H8V-60H-7ZM-7 -25H8V-19H-7Z','#42333a')+
      oval(-2,-64,1.8,1.8,'#fff2bd'))}

  const motorScale=k/56
  const housing=path('M-14 -82L14 -88L28 -80L28 -37L-3 -32L-14 -39Z','#162330')+
      path('M-14 -82L-3 -75L-3 -32L-14 -39Z','#53636b')+
      path('M-3 -75L28 -80V-37L-3 -32Z','#283747')+
      path('M-15 -84L15 -90L29 -82L-4 -76Z','#ffefc3')+
      path('M-15 -84L-4 -76V-72L-15 -79Z','#d6caaa')+
      path('M-4 -76L29 -82V-78L-4 -72Z','#97a095')+
      path('M1 -68L23 -72V-50L1 -47Z','#1b2937')+
      line('M4 -60L17 -62M4 -56L17 -58M4 -52L17 -54','#697785',1.6)+
      path('M15 -48L24 -50V-41L15 -39Z','#ff5905')+line('M16 -46L22 -47','#ffd06d',2)+
      oval(6,-41,2.2,2.2,'#a4afa7')+
      path('M-5 -87V-94Q0 -102 9 -95L11 -87Z','#e94700')+
      path('M-3 -88V-94Q0 -98 6 -95V-89Z','#ff9712')+
      path('M-1 -90V-94H2V-90Z','#fff79a')+
      path('M-8 -87L12 -90L13 -85L-6 -81Z','#293543')

  gate+=g(trans(X,Y,motorScale),housing)
  seed=37

  // Short-cropped pasture. The scrapes widen towards the worn threshold.
  function pasture(){
    const centre=(hinge+latch)/2
    let weeds='',stubble=['','','','']
    for(let j=0;j<470;j++){
      let x=rand()*(W+2*margin)-margin,y=rand()*(phone?510:425)
      let [a,b]=world(x,y)
      if(b>fence-.4||x<(phone?780:619)&&y<(phone?228:196))continue
      let w=rand()*1.2+.2,h=rand()*.27+.05
      field+=path(poly([a-w,b],[a-w*.58,b-h*.38],[a-w*.53,b-h],[a+w*.4,b-h*.6],[a+w,b],[a+w*.35,b+h*.48],[a+.08,b+h],[a-w*.19,b+h*.45])+'Z',j%3?'#769142':'#fff3a6','opacity=".09"')
    }
    for(let j=0;j<3100;j++){
      let x=rand()*(W+2*margin)-margin,y=rand()*(phone?510:445)
      const [,q]=world(x,y)
      if(q>fence||x<620&&y<210&&rand()<.98||phone&&y<220&&x<760)continue
      let h=rand()*2.7+1.4
      stubble[j%4]+='M'+pt([x,y])+'l'+pt([-2,-h*.8])+'l1.9 1.3l.3 -1.9l.6 2.1l1.8 -1.9l-1.1 '+f(h)+'Z'
    }
    field+=stubble.map((d,i)=>path(d,['#6a7939','#94a344','#fff7ae','#fff9bf'][i],'opacity=".44"')).join('')
    // The gate gets more traffic than the trail. Keep some scuffed earth
    // visible outside the animals and across the threshold.
    let scuffs=['','','']
    let breadth=phone?2.76:2.31
    for(let i=0;i<350;i++){
      let t=rand()*4.8-.70,r=(rand()*2-1)*breadth*(1-t*.065)
      let a=centre+r+t*t*.074,b=fence-t
      let size=.34+rand()*.29,depth=.09+rand()*.2
      scuffs[i%3]+=poly([a-size,b],[a-.16,b-depth],[a+size,b-.08],[a+.12,b+depth],[a-.18,b+depth*.54])+'Z'
    }
    field+=path(scuffs[0],'#a58358','opacity=".68"')+path(scuffs[1],'#bf8962','opacity=".52"')+
      path(scuffs[2],'#dec287','opacity=".64"')
    // Small bare patches merge into a single trodden lane.
    for(let i=0;i<490;i++){
      let t=rand()*8-.52,spread=1.94+Math.max(0,t)*.21
      let a=centre+(rand()+rand()-1)*spread+.043*t*t,b=fence-t
      let [x,y]=at(a,b)
      let w=rand()*(.2+.39*(1-t/8)),r=.24*w
      field+=path(poly([a-w,b],[a+w*.5,b-r],[a+w,b],[a+w*.3,b+r],[a-w*.7,b+r*.9])+'Z',i%4?'#ae805d':'#f8d698','opacity="'+(.14+(8-t)*.034)+'"')
      if(i%4===0)field+=line('M'+pt([x,y])+'l2 -2m0 2l2 -2','#896744',1.3,'opacity=".58"')
    }
    for(let i=0;i<240;i++){
      let a=centre+(i%2?1:-1)*(1.2+rand()*.91),b=fence-.56+rand()*1.05
      let [x,y]=P(a,b)
      field+=oval(x,y,rand()*11,.8+rand()*2.4,i%3?'#b28563':'#f6d69d','opacity=".53"')
    }
    for(let j=0;j<720;j++){
      let [x,y,k]=P(-6+rand()*35,fence+rand()*1.4-.7)
      if(Math.abs(x-X)<173||x>W)continue
      field+=tuft(x,y,k*.008,true)
    }
    // The flock has left the prickly stems alone.
    function thistle(x,y,s){
      let [p,q]=world(x,y),t=P(p,q)[2]*s/52,d=''
      for(let i=0;i<12;i++){
        let len=6+rand()*18
        let leaf='M-1 1L-3 -4L-2 -6L-5 -9L-3 -8L-2 -13L0 -12L1 -18L3 -9L5 -9L2 -5L4 -5L1 1Z'
        d+=g('transform="rotate('+(rand()*154-77)+') scale(1 '+len/18+')"',path(leaf,['#546734','#828b33','#b0ae42','#536d40'][i%4])+line('M0 0V-11','#d1d86f',.65))
      }
      for(let [dx,dy] of [[-6,-25],[5,-34],[11,-20]]){
        d+=line('M0 0L'+pt([dx*.4,dy*.67])+'L'+pt([dx,dy]),'#506543',1.6)+
          g(trans(dx,dy),path('M-4 -2L4 -2L3 2L0 4L-3 2Z','#495d3a')+path('M-3 0L-5 -6L-2 -4L-1 -8L1 -6L3 -7L3 -4L5 -5L3 -1Z','#8d5479')+path('M-4 -6L-2 -3L1 -6L-1 -7Z','#e9b0c3'))
      }
      weeds+=g(trans(x,y,t),tuft(-14,0,1,true)+tuft(6,2,1.2)+d)
      shadows+=g(trans(x,y,t),path('M-9 1L2 -2L12 -1L20 3L17 4L23 7L14 6L11 8Z',shadeInk)+line('M0 0L37 10L43 13M0 0L26 10',shadeInk,1.8)+oval(42,12,4,2,shadeInk))
    }
    for(let [x,y,s] of phone?[[45,354,.98],[516,397,.74],[740,280,.84],[471,196,.58]]:[[483,166,.82],[554,182,.58],[828,42,.55],[1177,99,.89],[1457,54,.77],[1524,34,.61]])thistle(x,y,s)
    field+=weeds
  }
  pasture()

  // Dry galvanised trough. The bare floor is visible below the rolled lip.
  function trough(X,Y){
    let [p,q]=world(X,Y),r=phone?1.57:1.35,w=.69
    function corners(d,z){
      return [[p-r+d,q-w+d,z],[p+r-d,q-w+d,z],[p+r-d,q+w-d,z],[p-r+d,q+w-d,z]]
    }
    let [a,b,c,d]=corners(0,.58),[e,f0,h0,i]=corners(.08,0)
    let floor=corners(.12,.235)
    let wall=path(poly(a,b,c,d)+'Z','#253d42')+
      path(poly(a,b,floor[1],floor[0])+'Z','#425455')+
      path(poly(a,d,floor[3],floor[0])+'Z','#667370')+
      path(poly(...floor)+'Z','#998866')+
      path(poly(floor[0],[p+.36,q-w+.12,.235],[p+r-.12,q+.15,.235],floor[2],floor[3])+'Z','#645b49')+
      rail([p-.42,q-.29,.235],[p-.18,q-.4,.235],'#ddd29c',1.3)+
      rail([p-.32,q-.42,.235],[p-.23,q-.18,.235],'#dcce94',1.1)+
      path(poly(d,c,h0,i)+'Z','#60767a')+
      path(poly(c,b,f0,h0)+'Z','#394651')+
      line(poly(a,b,c,d)+'Z','#f0e8bc',3.1,'stroke-linejoin="round"')+
      line(poly([p-r+.08,q+w,.13],[p+r-.08,q+w,.13]),'#344950',2)
    for(let a of [-r+.16,-.52,.52,r-.16])wall+=rail([p+a,q+w,.46],[p+a,q+w-.05,.06],'#96a9a2',2)
    shadows+=path(poly(e,i,h0,f0)+'Z',shadeInk)+g(trans(25,8),path(poly(...corners(0,0))+'Z',shadeInk))
    // A dry tap just over the rim.
    let [x,y]=at(p-r+.12,q+.22,.58)
    wall+=g(trans(x,y,phone ? .84:1),
      line('M0 6V-11Q0 -15 4 -15H13Q17 -15 17 -11V-5','#263638',5)+
      line('M-1 3V-11Q-1 -16 4 -16H12Q16 -16 16 -12','#d6d7c2',1.8)+
      line('M0 -16V-20M-4 -20H5','#334747',3))
    return wall+tuft(...at(...i),.76)+tuft(...at(...h0),.56)
  }
  field+=layer('empty-trough',phone?trough(620,210):trough(1340,87))
  seed=37
  let D=2.44,h=2.02
  function mesh(surface,n,m,alpha){
    let d=''
    for(let j=0;j<=m;j++)d+='M'+pts(Array.from({length:n+1},(_,i)=>surface(i/n,j/m)))
    for(let i=0;i<=n;i++)d+='M'+pts(Array.from({length:m+1},(_,j)=>surface(i/n,j/m)))
    return line(d,'#fffdee',1.24,'opacity="'+alpha+'" stroke-linejoin="round"')}

  function depth(t){return 1.74-1.06*t*t}

  function sideNet(t,q,near){
    let [x,y]=at(L+depth(q)*t,D*near,h*q)
    return [x,y]
  }
  let frame=poly([L,-D],[L,-D,h],[L,D,h],[L,D])
  goal=path(poly([L,-D],[L+1.74,-D],[L+1.74,D],[L,D])+'Z','#163445','opacity=".26"')
  goal+=mesh((t,q)=>sideNet(t,q,-1),7,13,.48)
  goal+=mesh((t,q)=>at(L+depth(q),D*(2*t-1),h*q-.083*Math.sin(t*Math.PI)*q),27,14,.72)
  goal+=mesh((t,q)=>at(L+depth(1)*q,D*(2*t-1),h-.083*Math.sin(t*Math.PI)*q),27,5,.85)
  for(let i of [-1,1]){
    goal+=rail([L,D*i],[L+depth(0),D*i],'#90a3a1',4)
    goal+=line(poly([L,D*i,h],[L+.68,D*i,h],[L+depth(0),D*i]),'#c7d5c6',2.7)}
  goal+=mesh((t,q)=>sideNet(t,q,1),8,14,.88)
  goal+=line(frame,'#9babb1',9,'stroke-linejoin="round"')+line(frame,'#fffefa',6,'transform="translate(-1 -1)"')
  let [px,py,pk]=P(L,-D),[qx,qy,qk]=P(L,D)
  shadows+=line('M'+pts([[px,py],[px+pk*2,py+pk*.54],[qx+qk*2,qy+qk*.54],[qx,qy]]),'#122b30',7)
  // Four different reactions on the bank behind the goal.
  function bank(){
    let x=L+(phone?4.22:4.65)
    let railBody='',shade=''
    for(let z of [.41,.96]){
      railBody+=timber([x,phone?-13:-8.6,z],[x,phone?-5:1,z])
      let [a,b,k]=P(x,phone?-13:-8.6),[c,d,m]=P(x,phone?-5:1)
      shade+=line('M'+pts([[a+z*k,b+.29*z*k],[c+z*m,d+.29*z*m]]),'#122b30',4)}
    for(let i=phone?-13:-8.6;i<(phone?-5:1.1);i+=1.92){
      railBody+=post(x,i,1.1)
      let [a,b,k]=P(x,i)
      railBody+=tuft(a-3,b,k/74)
      shade+=line('M'+pt([a,b])+'l'+pt([k,.28*k]),'#122b30',7)}
    shadows+=shade

    return railBody
  }
  const railArt=bank()
  // Tiny clippings and bent grass, strongest in the foreground.
  let green='',butter=''
  for(let i=0;i<520;i++){
    let x=rand()*(W+2*margin)-margin,y=H*(.36+.64*Math.sqrt(rand())),[p,q]=world(x,y)
    if(p>L||q<edge)continue
    let w=rand()*2.2+.4
    green+='M'+pt([x,y])+'l'+pt([w*.3,-w*1.9])+'l'+pt([w*.3,w*1.7])+'l'+pt([w*1.48,-w*1.44])+'l'+pt([-w*.95,w*1.64])+'Z'
    butter+='M'+pt([x-.6,y])+'l'+pt([-.86*w,-1.4*w])+'l'+pt([1.2*w,w*1.2])+'Z'}
  grain+=path(green,'#042e31','opacity=".37"')+path(butter,'#f1f492','opacity=".55"')
  let sheen=gradient('afternoon',[151,441,1430,834],[[0,'#063d69',.08],[.28,'#ffe583',.055],[.5,'#f5da77',0],[.83,'#ffeda2',.05],[1,'#102d54',.1]])
  let glaze=path(extent,sheen,'pointer-events="none"')

  return {defs,gate:gate+railArt,land:land+field+pitch+lines+grain+cloud+
    g('opacity=".58" filter="url(#penumbra)"',shadows)+goal+glaze}
}
