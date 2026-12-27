// The waterfront from the foot of the climb. Only the bridge light changes.
function waterfront(brush) {
  const { W, horizon, portrait, lit, rand, r, pick, end, place, path, poly, line, rect, oval, cut, grad, ink, iron, air, wash, core, ripple, sky, water, endIfPortrait } = brush
  const { arch, cypress, basilica, row } = houses(brush)
  function evening(){
    rect(0,0,W,horizon+1,sky)
    rect(0,horizon,W,1000-horizon,water)
    const dusk=grad('dusk',[[0,'#ffbc98',.8],[.4,'#ff988f',.37],[1,'#ba637e',0]],true)
    oval(W*.52,horizon,W*.44,portrait?166:210,dusk)
    for(let i=0;i<145;i++){
      const x=r(0,W),y=r(0,horizon*.71)
      const s=r(.38,1.22)
      const opacity=r(.12,.8)*(1-y/horizon)
      // Leave the lettering in clear sky in either composition.
      if(portrait ? y>192 : y>330 || x<.32*W || x>.68*W)
        oval(x,y,s,s,'#ffebed',opacity)
    }
    const skyScale=portrait?.55:1
    place(0,horizon-536*skyScale,W/1800,skyScale)
    path('M-10 180L91 206 129 223 335 259 202 245 263 262 488 307 257 274 73 236 -10 234Z M1800 199L1604 252 1568 272 1401 310 1484 302 1254 362 1579 306 1520 326 1810 281Z','#172757',.57)
    path('M0 243L174 269 138 271 384 316 284 307 465 344 0 294Z M1801 265L1640 310 1521 331 1379 374 1495 352 1446 372 1799 323Z M1810 349L1500 388 1601 367 1267 420 1578 385 1510 400 1810 369Z','#343567',.52)
    path('M-5 297L121 303 379 357 198 330 346 366 0 318Z M1755 366L1524 406 1394 416 1262 448 1461 422 1412 438 1820 388Z M1810 440L1640 466 1368 471 1800 457Z M655 394L854 423 768 417 948 445 703 415Z','#634f84',.6)
    path('M1810 277L1650 307 1517 339 1661 313 1610 331 1748 302Z M1800 369L1494 418 1584 407 1483 430 1801 381Z M1281 416L1091 451 1349 411Z M926 464L1122 455 1028 464Z M691 425L873 453 829 442Z M1618 455L1408 478 1316 476Z M498 372L604 392 551 378Z','#f0a599',.49)
    path('M647 532L760 496 862 509 915 503 955 511 1071 492 1105 491 1182 460 1280 481 1370 464 1426 475 1468 463 1512 442 1560 450 1717 402 1810 419V537H654Z','#925f88')
    path('M787 537L854 516 960 527 998 516 1058 524 1130 509 1176 512 1242 495 1272 502 1351 484 1451 505 1581 464 1653 480 1735 453 1800 443V538Z','#534c80')
    path('M890 536L1000 529 1060 530 1170 516 1261 521 1422 500 1531 515 1584 498 1680 484 1727 486 1800 468V536Z','#303969')
    for(let i=0;i<126;i++){
      const x=r(1007,1804),y=535-(x-1007)*.036-r(2,11)
      rect(x,y,r(3,15),536-y,'#343762')
      if(rand()<.32)rect(x+1,y+3,r(1.3,3),1.5,'#d9dafa',.79)
    }
    end()
    for(let i=0;i<750;i++){
      let x=r(.29,1)*W,y=horizon+r(0,1)**1.8*320,w=r(.006,.066)*W,t=.4+(y-horizon)/133
      poly([x,y,x+w*.78,y-t*.36,x+w,y+t*.51,x+w*.19,y+t],pick(['#b2bad8','#0b1c43','#667595','#bea8c5']),r(.06,.36))
    }
  }
  // The bright repeat of the same lantern is visible all the way to the dome.
  function smallLamp(x,y,h,on,aspect=1.61){
    place(x,y,h/100*(portrait?aspect:1),h/100)
    if(on){
      oval(0,-83,69,71,air,.94)
      oval(0,-83,28,34,air)
    }
    path('M-5 0V-3L-3 -5 -2 -25 -1.35 -67 -6 -71H6L1.35 -67 2 -25 3 -5 5 -3V0Z',iron)
    path('M-5 -70L-10 -89 -11 -91 -4 -94 -1 -97 -1 -100H1L1 -97 4 -94 11 -91 10 -89 5 -70Z',ink)
    line('M-10 -90H9M-1 -65V-32M-6 -60H6',on?'#fa973f':'#64729a',.92,.8)
    path('M-8 -88H8L4 -73H-4Z',on?'#ffe783':'#424c79')
    path('M-8 -88H-5L-3 -73H-4Z',on?'#ffa126':'#9587af')
    line('M-5 -88L-3 -73M5 -88L3 -73',ink,.84,.85)
    if(on){
      oval(0,-80,13,15,core,.77)
      oval(0,-80,3.3,5.6,'#fffde7')
      line('M1 -66V-24M-4 -71H4','#ffb451',.8,.95)
    }
    end()
  }
  function reflection(x,y,w,h){
    oval(x,y+h*.36,w*.95,h*.8,ripple,.55)
    for(let i=0;i<31;i++){
      const t=rand(),u=x+w*r(-.49,.47),v=y+t*h,d=w*r(.2,.91)*(1-t*.66)
      poly([u-d/2,v,u+d/2,v-1.2,u+d*.25,v+1.1,u-d*.65,v+1.6],pick(['#ffaf59','#ffe293','#ff8049']),r(.14,.95)*(1-.71*t))
    }
  }
  function coast(){
    if(portrait) place(0,371,.282,.399)
    path('M0 395L161 337 295 308 403 327 516 390 667 463 828 526 891 568 290 655 0 652Z',grad('hill',[[0,'#594279'],[.54,'#262e5a'],[1,'#0d1731']]))
    row(0,[305,371,411,399,564,453,667,489,781,535,864,552],29,29)
    if(portrait)place(-500,-99,1.66,1.68)
    else place(-335,7,1.38)
    basilica()
    end()
    row(1,[0,391,166,372,273,368,441,400,556,467,691,510,827,550],45,42)
    row(2,[0,483,184,409,293,429,423,457,525,507,729,541,835,568],55,57)
    path('M145 497L323 402 585 510 871 557 890 568 704 578 535 634 408 694 0 778Z','#172445')
    row(1,[405,505,547,528,695,552,819,566],36,38)
    for(const [x,y,h] of [[112,360,60],[342,363,77],[358,386,54],[372,369,45],[474,449,65],[508,457,48],[587,496,59],[636,509,33],[759,546,46]])cypress(x,y,h,'#20264b')
    line('M324 387Q524 486 724 531L870 565','#be714c',4)
    for(let j=0;j<24;j++){
      let t=j/24,x=334+t*532,y=390+t*224-t*t*49
      oval(x,y,35,9,wash,.51)
      smallLamp(x,y,20-8*t,true)
    }
    row(2,[286,530,411,534,569,554,742,581],54,62)
    row(3,[415,609,509,617,587,608,716,582],63,66)
    path('M387 563L576 613 740 578 827 568 881 566 775 582 628 617 472 704 204 799Z','#090e27')
    line('M557 614L741 580 841 569','#606182',3)
    for(let j=0;j<10;j++){
      const t=j/10,x=585+245*t,y=608-65*t+26*t*t
      const save=brush.seed
      reflection(x+36,y+10,30-t*20,135-89*t)
      brush.seed=save
      oval(x,y,31,15,wash,.72)
      smallLamp(x,y,42-24*t,true)
    }
    endIfPortrait()
  }

  // A stone viaduct with a long turn into the head of the bridge.
  function viaduct(){
    if(portrait)place(-9,317,.285,.488)
    const pier=[839,883,941,1013,1105,1210,1475,1684,2004]
    const deck=x=>523+(x-839)*.117
    const foot=x=>545+(x-839)*.286
    const masonry=grad('ashlar',[[0,'#363965'],[.36,'#1a2346'],[1,'#090d22']])
    for(let i=0;i<pier.length-1;i++){
      const x=pier[i],z=pier[i+1],y=deck(x),b=deck(z),w=z-x,d=foot(x),e=foot(z)
      const a=x+w*.1,k=z-w*.1
      const arc='M'+a+' '+d+'C'+a+' '+(y+3)+' '+k+' '+(b-1)+' '+k+' '+e
      path('M'+(x-w*.09)+' '+(d-7)+'l'+w*.18+' 3 -'+w*.045+' '+w*.35+' -'+w*.084+' '+w*.09+'Z','#080c28',.55)
      for(let j=0;j<19;j++){
        let u=x+r(-.11,.11)*w,v=d+r(.01,.31)*w
        rect(u-w*.11,v,r(.066,.29)*w,r(.65,2.2),'#0a1533',.65)
      }
      const save=brush.seed
      if(lit&&i<pier.length-2)reflection(x-.01*w,d+1,w*.24,w*.67)
      brush.seed=save
      path(arc+'L'+(k-.17*w)+' '+(e-2)+'C'+(k-.13*w)+' '+(b+.11*w)+' '+(a+.08*w)+' '+(y+.06*w)+' '+a+' '+d+'Z','#080c22')
      line(arc,'#11142e',w*.09)
      line(arc,lit?'#c3614a':'#353158',w*.027)
      const stone=arc+'L'+(z+1)+' '+e+'V'+b+'L'+x+' '+y+'V'+d+'Z'
      path(stone,masonry)
      cut('pier'+i,stone)
      if(lit){
        oval(x,y,w*.55,w*.83,air,.94)
        oval(z,b,w*.5,w*.91,air,.81)
      }
      line(arc,lit?'#e68751':'#42436a',w*.058,.69)
      for(let j=0;j<7;j++)line('M'+x+' '+(y+w*.08*j)+'l'+w+' '+(b-y),ink,.9,.45)
      end()
      poly([x-w*.066,y,x+w*.07,y+2,x+w*.085,d,x-w*.065,d-2],ink)
      poly([x-w*.05,y-2,x+w*.034,y,x+w*.032,d,x-w*.048,d-2],lit?'#763a46':'#232546')
      if(lit)poly([x-w*.05,y,x+w*.034,y,x+w*.034,y+w*.25,x-w*.05,y+w*.36],'#e18547')
      for(let j=1;j<=6;j++){
        const v=y+j*(d-y)/7
        line('M'+(x-w*.05)+' '+v+'l'+(w*.086)+' '+w*.01,ink,.74,.44)
      }
      line('M'+(x-w*.05)+' '+y+'V'+d,lit?'#ffc275':'#494f71',1.4,.81)
      oval(x-.007*w,y+.09*w,.022*w,.024*w,ink)
    }
    const deckLine='M834 523L1999 659'
    line(deckLine,ink,11)
    line(deckLine,lit?'#f4a45b':'#657096',3)
    for(let i=0;i<pier.length-1;i++){
      if(i>=pier.length-2) break
      const x=pier[i],z=pier[i+1],w=z-x,y=deck(x),h=33+(x-839)*.297
      const bar=u=>deck(u)-5-(u-839)*.046
      for(let j=0;j<14;j++){
        const u=x+j*w/14
        line('M'+u+' '+deck(u)+'V'+bar(u),ink,1.1+w*.006)
      }
      line('M'+x+' '+bar(x)+'L'+z+' '+bar(z),ink,2+w*.007)
      if(lit){
        line('M'+x+' '+(bar(x)-1)+'L'+z+' '+(bar(z)-1),'#ffba66',1.6)
        oval(x,y,w*.58,w*.09,wash,.77)
      }
      smallLamp(x,y,h,lit)
    }
    smallLamp(1475,deck(1475),245,lit)
    endIfPortrait()
  }


  evening()
  coast()
  viaduct()
  return { smallLamp }
}
