function junction(lit, portrait) {
  const brush=foreground(lit?'ready':'early',portrait)
  const { W, left, right, rand, r, pick, f, end, place, path, poly, line, rect, oval, cut, ink, iron, air, wash, paving, endIfPortrait, standard } = brush
  const { arch, cypress, row } = houses(brush)
  const { smallLamp } = waterfront(brush)
  // Close houses frame the climb. Shutters and balconies stand proud of the walls.
  function house(x,y,w,h,side,tone){
    place(x,y,side*w/100,h/180)
    const face='M0 0V-180L104 -155V-14Z'
    path(face,tone)
    path('M0 0V-180L-32 -169V-16Z','#0b0f29')
    path('M0 -127L101 -119 102 -88 0 -37Z','#b74e3d',.19)
    path('M0 -61L79 -52 96 -13 0 -1Z','#d35c39',.25)
    path('M-37 -169L-1 -184 108 -158 106 -152 -1 -174 -37 -164Z',ink)
    line('M-10 -181L0 -184 108 -158','#6a5377',1.6)
    path('M18 -180V-193L27 -191V-178Z',ink)
    path('M0 -175L105 -153V-144L-3 -155Z','#100f2a',.59)
    path('M0 -145V-174L4 -173V-10H0Z','#aa6366',.38)
    for(let j=0;j<2;j++)for(let k=0;k<3;k++){
      const u=12+k*31,v=-150+u*.20+j*49,pane=rand()<.25?'#c8d2f2':ink
      rect(u,v,13,29,pane)
      rect(u+6,v,1,29,ink)
      rect(u-1,v+10,15,1.4,ink)
      rect(u-6,v,5,29,'#14132d')
      line('M'+(u-6)+' '+v+'v28','#b4685e',.65)
      line('M'+(u-3)+' '+(v-2)+'h21','#916074',1.6)
      rect(u+14,v,5,29,'#14132d')
      rect(u-2,v+29,17,1.7,'#8e6371')
      if(j===1){
        rect(u-6,v+24,27,2.5,ink)
        rect(u-7,v+32,29,3.5,ink)
        for(let z=-5;z<21;z+=4)rect(u+z,v+25,.97,9,ink)
      }
    }
    path('M0 -52L104 -50V-13L0 0Z','#65334a')
    for(const u of [9,43,77]){
      path(arch(u,-44,20,44-u*.134),ink)
      path(arch(u+2,-41,17,14),'#372241')
      rect(u+1,-31,18,2,ink)
    }
    line('M0 -51L97 -49','#ff9961',1.6,.65)
    line('M0 -3V-55','#cf7769',2.4)
    end()
  }
  function climb(){
    if(portrait)place(0,259,.281,.665)
    path('M0 443L242 386 314 423 423 571 574 634 531 908H0Z','#0f122a')
    // Sample both kerbs at the same depth. Each successive course of stone gets wider.
    const stations=[[383,210,250],[423,153,211],[473,128,219],[527,143,282],[587,138,355],[653,94,392],[739,-52,410],[879,-412,393]]
    function point(y,side){
      let n=0
      while(n<stations.length-2&&stations[n+1][0]<y)n++
      const a=stations[n],b=stations[n+1],pre=stations[Math.max(0,n-1)],post=stations[Math.min(stations.length-1,n+2)]
      const t=(y-a[0])/(b[0]-a[0])
      const edge=i=>a[i]+(b[i]-pre[i])*t*(1-t)**2*.5+(b[i]-a[i])*t*t*(3-2*t)+(b[i]-post[i])*(1-t)*t*t*.5
      return edge(1)*(1-side)+edge(2)*side
    }
    const side=k=>Array.from({length:100},(_,i)=>[f(point(383+i*5,k)),383+i*5])
    const road='M'+side(0).join(' ')+' '+side(1).reverse().join(' ')+'Z'
    const lamps=[[407,1,32],[442,0,48],[482,1,67],[526,0,96],[558,1,133],[649,0,213]].map(([y,s,h])=>[point(y,s?1.04:-.035),y,h,s])
    row(2,[5,445,110,452,194,397],36,60)
    for(let p of [[244,445,60,59,1],[254,490,68,86,1],[295,538,94,139,1],[340,590,122,169,1],[419,674,143,203,1]]){
      house(...p,'#372946')
    }
    for(let p of [[148,524,72,96,-1],[137,604,86,183,-1],[99,690,125,267,-1],[36,758,137,405,-1]]){
      house(...p,'#3d2d50')
    }
    for(let p of [[537,652,174],[559,642,110],[601,605,118],[591,640,87],[391,565,167],[367,556,111],[122,516,111]]){
      cypress(...p,ink,.16)
    }
    // Shadowed walls at the foot of the near houses, with windows set deep into the stone.
    path('M-4 409L49 431V733L0 759Z','#30223c')
    path('M-4 427L56 435V441L-4 436Z M-4 557H56V566H-4Z',ink)
    for(let y of [455,578]){
      rect(6,y,27,62,ink)
      rect(9,y+3,20,54,y<500?'#b6b3d8':'#543149')
      line('M19 '+y+'v61M7 '+(y+22)+'h25M1 '+(y+58)+'h41',ink,3)
      for(let j=0;j<7;j++)rect(j*6,y+59,2,14,ink)
      rect(0,y+70,45,6,ink)
    }
    path(arch(0,676,37,77),ink)
    line('M0 415L48 431 51 442 51 570','#9d5961',2.1)
    for(let y of [446,563]){
      line('M0 '+y+'L61 '+(y+6)+' 57 '+(y+12)+' 0 '+(y+9),ink,4)
      line('M0 '+y+'L61 '+(y+6),'#c66a56',2)
    }
    path('M0 637H49V718H0Z',ink)
    rect(5,661,21,49,'#794047')
    line('M15 658V711M6 675H31',ink,3)
    path('M-8 651L43 650 73 621 51 614H-8Z','#752337')
    path('M-8 642L50 637 73 621 48 651H-8Z','#ac3540')
    line('M-8 643L51 637 73 621','#d26852',2)
    for(let j=0;j<6;j++){
      const y=520+j*15
      line('M8 '+y+'h'+(j%2?11:21),'#ac6c69',1,.7)
    }
    path('M430 622L574 654 592 736 496 809 400 810Z','#11132b')
    path('M498 717L579 658 597 655 568 684 529 791 462 838Z',ink)
    for(let k of [-.116,1.13]){
      let strip='M'+side(k).join(' ')+' '+side(k<0?0:1).reverse().join(' ')+'Z'
      path(strip,'#45223a')
      line('M'+side(k).join(' '),ink,3)
    }
    path(road,'#28182c')
    cut('climb',road)
    oval(328,758,553,240,wash,.83)
    for(let [x,y,h,s] of lamps){
      oval(x,y,h*2.09,h*.9,air,.85)
      oval(x+(s?-1:1)*h*.42,y,h*1.41,h*.47,wash,.9)
    }
    for(let j=0;j<42;j++){
      const y=386+j*3+.216*j*j,dy=2.6+.432*j
      const width=point(y,1)-point(y,0)
      let u=-(j%2)*.05
      while(u<1){
        let v=u+r(.074,.157)
        const b=y+dy,a=point(y,u),d=point(y,v),g=point(b,u),l=point(b,v)
        poly([a,y,d-1,y,l-2,b-.6,g+1,b-.6],pick(['#401d32','#381832','#fec275','#ffddb1','#ff9054']),r(.035,.18))
        line('M'+a+' '+y+'L'+g+' '+b+'H'+l,'#42192a',.8+width/700,r(.12,.38))
        if(rand()>.4)line('M'+(a+1)+' '+(y+1)+'L'+(d-2)+' '+(y+1),'#ffe2aa',.6,.36)
        u=v
      }
    }
    end()
    for(let k of [0,1]){
      const curb='M'+side(k).join(' ')
      line(curb,'#25142b',7)
      line(curb,'#d06a45',3.6)
      line(curb,'#ffd18f',1.4)
    }
    for(let [x,y,h,s] of lamps){
      const dx=s?1:-1
      oval(x,y-h*.42,h*.84,h*.83,air,.51)
      oval(x,y,h*.72,h*.18,wash,.84)
      poly([x-4,y,x+4,y,x+dx*h*.54,y+14,x+dx*h*.46,y+18],ink,.53)
      smallLamp(x,y,h*(portrait?.8:1),true,2.12)
    }
    // A low wall turns from the hill towards the waterfront.
    path('M420 660L547 617 575 625 460 692Z','#41304a')
    path('M435 679L575 625 577 690 483 790Z','#141329')
    line('M420 660L546 619 571 625','#ac6b62',3)
    for(let i=0;i<8;i++){
      const u=452+i*15,v=675-6*i
      line('M'+u+' '+v+'v46','#312037',2.2)
    }
    oval(383,655,227,203,air,.45)
    endIfPortrait()
  }

  function turn(){
    if(portrait)place(-12,75,.286,.895)
    const outer='M1288 853C1677 754 1821 659 1475 597L1808 619 1880 868 1285 923Z'
    path(outer,'#171e3e')
    cut('road',outer)
    path('M1474 595C1733 650 1745 690 1403 863L1461 898C1860 680 1780 637 1581 601Z','#282f52')
    if(lit){
      oval(1662,670,250,113,air)
      oval(1698,673,186,48,wash,.89)
      oval(1807,827,411,169,air,.97)
      oval(1487,608,138,34,wash,.79)
    }
    for(let j=0;j<20;j++){
      const y=604+j*5+j*j*.37
      const slope=.055-.00072*(y-604)
      line('M1410 '+y+'l440 '+(slope*440),ink,1.2,.48)
      for(let i=0;i<11;i++){
        let x=1440+37*i+19*(j%2),v=y+(x-1410)*slope
        line('M'+x+' '+v+'l'+(22-j*2)+' '+(5+j*.57),ink,1,.54)
      }
    }
    end()
    path('M1475 597L1840 606V650Z','#0d1431')
    line('M1475 597L1810 630',lit?'#c37144':'#454d76',3)
    for(let x=1490;x<1810;x+=16){
      const t=(x-1475)/335
      rect(x,576+24*t,3,22+11*t,ink)
    }
    line('M1475 576L1810 600',ink,5)
    if(lit)line('M1475 574L1810 598','#ffb44c',2)
    function bend(t){
      const s=1-t
      return [1475*s**3+3*1821*t*s*s+3*1677*t*t*s+1288*t**3,597*s**3+3*659*t*s*s+3*754*t*t*s+853*t**3]
    }
    function rail(t,k){
      const [x,y]=bend(t)
      return [f(x),f(y-k*(34+101*t**1.4))]
    }
    const run=k=>'M'+Array.from({length:81},(_,i)=>rail(i/80,k)).join(' ')
    line(run(.01),ink,16)
    line(run(.064),lit?'#ffc571':'#57628a',3.25)
    line(run(.21),ink,5)
    for(let j=0;j<32;j++){
      const t=(1.55-Math.sqrt(1.55**2-2.20*j/32))/1.10
      const [x,y]=rail(t,.03),[u,v]=rail(t,.99)
      line('M'+x+' '+y+'V'+v,ink,2.1+6*t)
      line('M'+(x+2.9*t)+' '+y+'V'+v,lit?'#ffaf63':'#495373',.8+1.3*t,.73)
      if(t>.54)oval(u,v+15,3.7,4.1,iron)
    }
    line(run(1),iron,8)
    line(run(1.03),lit?'#ffbe68':'#6e739c',2.8)
    const [x,y]=bend(.419)
    if(lit){
      oval(x,y,124,43,air,.95)
      poly([x-11,y-4,x+18,y-5,x+111,y+39,x+76,y+37],ink,.48)
    }
    place(x,y)
    path('M-22 4V-7L-17 -10V-57L-22 -60V-68H20V-60L16 -57V-11L22 -9V0Z',ink)
    path('M-16 -53L4 -56V-11L-16 -9Z',lit?'#ae5444':'#283452')
    path('M-16 -53L4 -56V-41L-16 -28Z',lit?'#ed9954':'#364066')
    line('M-22 -67H20M-22 -6L20 -10',lit?'#ffd67f':'#61648b',2.7)
    end()
    smallLamp(x,y-67,portrait?205:298,lit,2.85)
    endIfPortrait()
  }

  function plaza(){
    const streetEnd=portrait?749:722
    const d='M-1 '+streetEnd+'Q'+left+' 832 '+(left+48)+' 832H'+(right-10)+'L'+W+' '+(streetEnd+8)+'V1020H-1Z'
    path(d,paving)
    cut('paving-stones',d)
    const rx=portrait?184:504
    for(const x of lit?[left,right]:[left]){
      const s=x===left?-1:1
      oval(x+s*rx*.29,846,rx*1.54,283,air,.92)
      oval(x+s*rx*.33,854,rx,184,wash,.86)
      oval(x+s*rx*.1,845,rx*.61,84,wash,.65)
    }
    for(let i=0;i<16;i++){
      const y=699+i*10+.94*i*i,dy=11+i*1.88,w=25+dy*1.75
      for(let x=-w-r(0,w);x<W;x+=w){
        const u=x+(x-W/2)*dy/650
        const p=[x,y,x+w-1,y,u+w+1,y+dy-2,u+2,y+dy-1]
        poly(p,pick(['#0a0c22','#221127','#ffb691','#929bc7','#05071d']),r(.02,.103))
        const saved=brush.seed
        if(rand()<.74){
          const q=u+w*r(.1,.71)
          poly([u+2,y+dy-2,u+3,y+dy-6,q-4,y+dy-4,q+1,y+dy-6,q+w*.12,y+dy-3],ink,.18)
        }
        if(rand()<.53){
          const t=x+r(2,w*.53)
          line('M'+t+' '+(y+2)+'l'+r(7,w*.42)+' -1','#ffd7aa',1.4,.23)
        }
        brush.seed=saved
        line('M'+x+' '+y+'L'+u+' '+(y+dy)+'H'+(u+w+1),ink,r(.7,2.3),r(.17,.6))
        line('M'+(u+3)+' '+(y+dy-2)+'h'+(w*r(.17,.89)),'#fce0c6',1,r(.08,.28))
      }
    }
    end()
    for(let s of [-1,1]){
      const x=s<0?left:right,k=portrait?.43:1
      place(x,844,s*k,1)
      path('M-51 -11L172 -64 373 -114 430 -109 222 -46 0 21 -127 166H-254Z','#10132e',.42)
      line('M422 -111L-16 8 -223 163',ink,5,.65)
      line('M422 -115L-16 4 -223 159',s<0||lit?'#ffbd76':'#727797',2.6,.79)
      end()
    }
  }
  function railing(){
    const width=right-left,post=portrait?33:69, height=portrait?129:149
    const count=portrait?2:4,top=844-height
    rect(left,822,width,25,ink)
    rect(left,821,width,5,'#434663')
    rect(left,top,width,11,iron)
    rect(left,top,width,2.8,'#6f6990')
    rect(left,top+29,width,5,ink)
    for(let i=0;i<18;i++){
      let u=left+width*i/18
      line('M'+u+' 825l3 16','#363553',1.5,.65)
    }
    rect(left,806,width,6,iron)
    for(let i=0;i<count;i++){
      const x=left+width*i/count,dx=width/count
      for(let j=1;j<9;j++){
        const u=x+j*dx/9
        rect(u-2,top+7,4,811-top,iron)
        line('M'+(u-1.5)+' '+(top+35)+'V804','#52516c',1)
        oval(u,top+29,4,5,iron)
      }
      for(let j=1;j<8;j++){
        const u=x+(j+.5)*dx/9
        line('M'+u+' '+(top+8)+'a'+(dx/18)+' 11 0 1 1 -.2 0',iron,3)
      }
    }
    for(let i=0;i<=count;i++){
      const x=left+width*i/count,w=i===0||i===count?post:post*.64
      const on=i===0||(lit&&i===count)
      place(x,844,w/64,height/149)
      path('M-24 0V-139L-31 -141V-151L-21 -157H22L30 -151V-140L25 -138V0Z',ink)
      rect(-21,-136,35,131,on?'#784054':'#282c4c')
      path('M-20 -137H13V-101L-20 -67Z',on?'#c36448':'#353857')
      path('M-32 -152H31L23 -158H-21Z',on?'#ffa65c':'#737398')
      for(let y of [-96,-49])line('M-22 '+y+'h44',ink,2,.71)
      rect(-28,-19,54,17,'#12162c')
      line('M-28 -19H26',on?'#c0664a':'#4d4c66',3)
      end()
    }
    for(const x of lit?[left,right]:[left]){
      const sign=x===left?1:-1
      place(x,top,sign*(portrait?.57:1),1)
      line('M20 1H292','#f6984b',3.5,.9)
      line('M26 29H143','#fdb862',1.5,.71)
      for(let j=1;j<7;j++)line('M'+(j*width/count/9/(portrait?.57:1))+' 35v'+(21+(7-j)*8),'#f79849',1.55,(7-j)*.105)
      oval(38,4,315,136,air,.4)
      end()
    }
  }


  climb()
  turn()
  plaza()
  railing()
  standard(left,true)
  standard(right,lit)
  return brush.svg()
}
