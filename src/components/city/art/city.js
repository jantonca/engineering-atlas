// Illustration source for the stills. Coordinates are in a 2000 x 1000 viewBox.
// Streets, houses and their reflected light are drawn in depth order.
function paint(day = false) {
  const state = 'city'
  // Save and restore the seed around local details to keep distant blocks unchanged.
  const random={seed:7743}
  const rand=()=>((random.seed=Math.imul(random.seed,1664525)+1013904223>>>0)/4294967296)
  const r=(a,b)=>a+rand()*(b-a), pick=a=>a[Math.floor(rand()*a.length)]
  const f=n=>+n.toFixed(2)
  let body='', defs=''
  const add=s=>body+=s
  const start=(attrs='')=>add('<g '+attrs+'>'), end=()=>add('</g>')
  const light=id=>start('data-light="'+id+'"')
  const url=id=>'url(#'+state+'-'+id+')'
  function grad(id,colors,radial=false,attrs=''){
    const tag=radial?'radialGradient':'linearGradient'
    defs+='<'+tag+' id="'+state+'-'+id+'" '+(attrs||(!radial?'x2="0" y2="1"':''))+ '>'+
      colors.map(([offset,c,a=1])=>'<stop offset="'+offset+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</'+tag+'>'
    return url(id)
  }
  const path=(d,c,a=1)=>add('<path fill="'+c+'" opacity="'+a+'" d="'+d+'"/>')
  const poly=(p,c,a)=>path('M'+p.join(' ')+'Z',c,a)
  const line=(d,c,w=1,a=1)=>add('<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'"/>')
  const rect=(x,y,w,h,c,a=1)=>add('<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+c+'" opacity="'+a+'"/>')
  const oval=(x,y,w,h,c,a=1)=>add('<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(w)+'" ry="'+f(h)+'" fill="'+c+'" opacity="'+a+'"/>')

  const ink='#080d24', edge='#131838'
  const inside=grad('inside',[[0,'#dbe6ff',.42],[.32,'#93a9e6',.18],[1,'#7f97dc',0]],true)
  const ember=grad('ember',[[0,'#ffffcd'],[.27,'#ffbf4d',.94],[.62,'#ff9236',.45],[1,'#ff7639',0]],true)
  const air=grad('air',[[0,'#ffcc74',.86],[.16,'#ff9835',.51],[.45,'#ff7026',.22],[1,'#ffa650',0]],true)
  const wash=grad('wash',[[0,'#ffde8a'],[.33,'#ffb444',.91],[.72,'#fb752e',.5],[1,'#ff6b30',0]],true)
  const cut=(name,d)=>{
    defs+='<clipPath id="'+state+'-'+name+'"><path d="'+d+'"/></clipPath>'
    start('clip-path="'+url(name)+'"')
  }
  const brush = { day, random, rand, r, pick, f, start, end, light, grad, path, poly, line, rect, oval, ink, edge, inside, ember, air, wash, cut }
  const { arch, cypress, row } = hillside(brush)
  // Streets, from the summit down
  function pine(x,y,h,c,side=null){
    start('transform="translate('+x+' '+y+') scale('+(h/100)+')"')
    path('M-2 0Q2 -27 -4 -56L-22 -77 -2 -60 -1 -83 3 -58 20 -74 3 -51 3 0Z',c)
    let clumps=[[-23,-72,21,11],[4,-80,32,14],[26,-70,18,10],[2,-73,26,11]]
    if(side){
      light(side)
      oval(0,-60,60,40,air,.55)
      end()
    }
    for(let [x,y,w,h] of clumps){
      let canopy=[]
      for(let a=0;a<6.283;a+=.18){
        const k=r(.88,1.14)
        canopy.push([f(x+w*k*Math.cos(a)),f(y+h*k*Math.sin(a))])
      }
      poly(canopy,c)
      if(side){
        light(side)
        for(let a=.4;a<2.9;a+=.13){
          const k=r(.89,1.08)
          oval(x+w*k*Math.cos(a),y+h*k*Math.sin(a),r(1,4),r(.8,2.8),'#ffa548',r(.07,.37))
        }
        end()
      }
    }
    end()
  }
  const streets=[]
  function street(id,d,w,pitch){
    const guide=document.createElementNS('http://www.w3.org/2000/svg','path')
    guide.setAttribute('d',d)
    const len=guide.getTotalLength()
    const point=t=>guide.getPointAtLength(t)
    const pts=[]
    for(let i=0;i<len+7;i+=7){
      const t=Math.min(i,len), {x,y}=point(t), a=point(t-1),b=point(t+1)
      const angle=Math.atan2((b.y-a.y)*1.65,b.x-a.x)
      const width=w*(1+(y-point(0).y)*(id==='cut'?.00245:.0015))
      pts.push([x,y,-Math.sin(angle)*width*.88,Math.cos(angle)*width*.5])
    }
    const edge=(k)=>pts.map(([x,y,dx,dy])=>[f(x+dx*k),f(y+dy*k)])
    const side=k=>'M'+edge(k).join(' ')
    const shape=k=>side(k)+' '+edge(-k).reverse().join(' ')+'Z'
    const lamps=[]
    const n=Math.max(1,Math.round(len/pitch))
    for(let i=0;i<n;i++){
      const t=(i+.5)/n*len,{x,y}=point(t)
      lamps.push({x,y,size:w*(1+(y-point(0).y)*(id==='cut'?.00245:.0015))})
    }
    streets.push({id,shape,side,lamps,w,d})
  }
  street('crown','M-20 371Q120 369 299 325T560 321Q674 332 799 406',5,16)
  street('steps','M362 317C330 333 375 375 462 396',7,16)
  street('garden','M-20 438Q53 409 221 401T462 359Q525 333 591 331',8,20)
  street('abbey','M390 311Q415 341 530 357Q626 374 630 402',8,17)
  street('pass','M133 356C160 423 283 403 418 477',26,31)
  street('terrace','M620 338Q736 422 1030 439L1195 476',6,19)
  street('upper','M-20 467Q211 429 418 483C448 448 652 440 630 401Q627 388 576 370',12,24)
  street('east','M700 382Q709 424 904 469L1070 499',8,22)
  street('market','M537 446Q770 424 830 483T1073 550',11,27)
  street('shore','M1240 483Q992 471 1063 547',9,22)
  street('bridge','M1064 545L2016 656',14,50)
  street('gate','M790 622Q899 532 1070 547',18,38)
  street('spine','M421 479C369 531 729 543 818 639',22,42)
  street('bend','M-20 587Q135 509 440 513',13,30)
  street('cross','M-20 627C259 554 427 652 543 622Q613 605 678 566',17,36)
  street('arc','M104 540Q159 641 511 743',21,49)
  street('west','M-20 693C175 705 334 640 501 532',24,50)
  street('square','M-20 720Q223 750 346 869',46,83)
  street('fountain','M811 631Q977 583 1135 729',22,45)
  street('quay','M1063 547C1224 664 1023 665 1155 750S1349 839 1408 1020',27,56)
  street('cut','M330 879C501 762 722 744 816 619',111,98)
  street('park','M1267 819Q992 852 757 726',32,63)
  function lantern(id,x,y,h,large=false){
    start('transform="translate('+f(x)+' '+f(y)+') scale('+f(h/100)+')"')
    let black='#070b1b'
    light(id)
    oval(0,-85,85,90,air,.97)
    oval(0,-84,29,33,ember,.72)
    end()
    path('M-5 1V-3L-3.7 -5 -3 -21 -2 -24 -1.3 -70 -5 -74H5L1.3 -70 2 -24 3 -21 3.7 -5 5 -3V1Z',black)
    path('M-5 -73L-9 -90 -10 -91 -4 -94 -1 -97 -1.4 -100H1.4L1 -97 4 -94 10 -91 9 -90 5 -73Z',black)
    path('M-7 -89H7L4 -75H-4Z','#394363')
    if(large){
      path('M-7 -89H5L2 -86H-5L-4 -77H-5Z','#7775a0')
      line('M-10 -90L-6 -74H6L10 -90M-12 -63H12',black,1.2)
      line('M-5 -95L-2 -96M-8 -91L5 -91M-1 -69L-2 -26M-3 -21L-4 -6','#505176',.8)
      line('M-4 -23H4M-5 -4H5M-7 -74H7',black,2.2)
      for(let k of [-1,1]){
        oval(k*12,-63,1.45,1.45,black)
        line('M0 -54Q'+9*k+' -58 '+10*k+' -63',black,1)
      }
    }
    light(id)
    line('M2 -68L2 -27 4 -21V-7','#ffac44',1.2)
    path('M-8 -90H8L4 -74H-4Z','#ffdf81')
    path('M-4 -90H5L3 -74H-2Z','#fffeda')
    oval(0,-81,28,28,air,.81)
    oval(0,-82,5,7,'#fffef0')
    if(large){
      line('M-4 -72H5M-12 -64H12M-3 -24H3M-5 -5H4','#ffd17a',1.1,.96)
      line('M-8 -91H8','#ffaf42',.9)
      line('M-3 -89L-2 -75M5 -89L3 -75','#ffd579',.8)
    }
    end()
    end()
  }
  function road(name){
    const {id,shape,side,lamps,w,d}=streets.find(a=>a.id===name)
    start('data-road="'+id+'"')
    path(shape(1.13),w<10?'#29274e':w<21?'#181839':ink)
    path(shape(1),w<13?'#171830':w<30?'#0a0d23':'#060918')
    if(!day&&id==='pass'){
      path(shape(1.12),'#38406a')
      path(shape(.88),'#080c1e')
      for(let k of [-.82,.82,-.35,.35]) line(side(k),'#7374a4',1.3,Math.abs(k)*.8)
    }
    if(day){
      path(shape(1.04),'#7d4651')
      path(shape(.9),'#c87a57')
      path(shape(.69),'#ea9960')
      for (let {x,y,size:s} of lamps){
        poly([x+s,y+s*.62,x-2*s,y-s*.12,x-1.6*s,y+s*.38,x,y+.6*s],'#312443',.52)
      }
    }
    if(id==='cut'){
      path(shape(1.04),'#273052')
      path(shape(1),'#1c2649')
      path(shape(.86),'#080e24')
      path(shape(.8),'#0c1127')
      path(shape(.7),'#030715')
      if(day){
        path(shape(1),'#965661')
        path(shape(.79),'#cc795a')
        path('M369 820Q523 730 643 705L717 682 729 664 813 620 704 672 641 695 410 778Z','#ffbd6d')
        path('M460 824L594 737 677 701 695 712 745 661 811 638 778 678 586 788Z','#3f2a47',.68)
      }
      for(let k of [.92,.81,.32,-.32,-.81,-.92]){
        line(side(k),'#5b5e87',1.2,.41)
      }
    }
    light(id)
    path(shape(1),'#f79436',.25)
    for(const {x,y,size:s} of lamps){
      if(id==='cut'){
        // The broad road used to be unlit. Keep the pools distinct on its paving.
        oval(x,y-s*.18,s*.94,s*.73,air,.53)
        oval(x,y,s*.63,s*.38,wash,.69)
        oval(x,y,s*.41,s*.16,wash,.48)
      }else{
        oval(x,y-s*.23,s*2.6,s*1.98,air,.89)
        oval(x,y,s*1.35,s*.65,wash,.83)
        oval(x,y,s*.91,s*.29,wash,.78)
      }
    }
    end()
    // Break the edge of the light on the larger, stone-paved streets
    if(w>=16&&w<55&&id!=='pass'){
      const old=random.seed
      light(id)
      cut(id+'-stones',shape(.98))
      for(const {x,y,size} of lamps){
        for(let i=0;i<22;i++){
          let left=x+r(-1.1,1.1)*size,top=y+r(-.6,.6)*size
          line('M'+left+' '+top+'l'+r(1,size*.38)+' '+r(-.75,.75),pick(['#ffe4a3','#ffd669','#702e37']),r(.55,1.5),r(.1,.54))
        }
      }
      end()
      end()
      random.seed=old
    }
    if(id==='bridge'){
      line('M1070 554L2010 664','#10122a',5)
      line('M1070 553L2010 663','#444672',1)
      for(let x=1120;x<2010;x+=6)rect(x,552+(x-1070)*.117-5,1.42,6,ink)
      line('M1120 553L2010 657',ink,1.45)
      light(id)
      line('M1070 553L2010 663','#ffe792',1.4,.92)
      end()
    }
    for(const {x,y,size:s} of lamps){
      if(id==='cut')continue
      if(w>11){
        const foot=y+s*(id==='bridge'?.53:.28),h=id==='bridge'?29:s*1.08
        lantern(id,x,foot,h,w>55)
        light(id)
        oval(x,foot-h*.82,2.1,2.4,'#fff9bc')
        end()
      }else{
        light(id)
        oval(x,y-s*.62,s*1.9,s*1.65,air)
        oval(x,y-s*.62,1.48,1.46,'#ffef9c')
        end()
      }
    }
    if(id==='cut'){
      const oldSeed=random.seed
      stones('hill-lane',shape(.96),303,624,539,211,541,16,'cut')
      random.seed=oldSeed
      for(let [x,y,h] of [[416,780,83],[530,739,68],[635,697,54],[710,661,46],[771,624,37],[588,783,77],[708,736,61],[797,683,46]]) lantern(id,x,y,h,true)
    }
    end()
  }
  for(let [x,y,h] of [[55,351,35],[103,343,55],[127,340,39],[243,309,33],[376,308,49],[533,312,47],[579,321,35],[713,372,22],[853,414,33],[961,432,16],[1010,442,23]]) pine(x,y,h,'#272954')
  road('crown')
  light('crown')
  oval(413,302,190,88,air,.71)
  oval(390,301,60,66,air,.45)
  line('M348 266L365 255H457','#ffc08a',1,.86)
  end()
  row(1,[-20,400,100,382,210,365,371,334],14,15)
  row(1,[632,399,783,424,919,451,1043,473],16,19)
  row(1,[-20,423,90,402,188,397,219,394],25,32)
  row(1,[223,391,313,380,430,362,477,346],21,25)
  row(1,[495,340,550,330,612,344,670,370,770,419,964,472,1054,499,1114,477,1228,479],20,24)
  road('garden')
  road('abbey')
  road('steps')
  const gardenSeed=random.seed
  path('M429 315Q487 303 527 312L488 327 450 325Z','#2a2b53')
  for(let x of [446,457,467,481,499,508])cypress(x,317,r(12,22),'#23234a')
  for(let [x,y,h] of [[608,358,19],[615,355,21],[638,366,24],[676,387,21],[693,394,23],[719,406,27]])pine(x,y,h,'#272950','terrace')
  random.seed=gardenSeed
  road('terrace')
  road('east')
  row(1,[-20,457,95,445,209,453,339,466,412,477],28,32)
  row(1,[300,420,382,403,504,384,568,375],30,29)
  row(1,[380,460,536,424,605,407],25,30)
  row(1,[643,434,758,446,829,478,947,517,1051,530],27,27)
  for(let [x,y,h] of [[33,445,55],[61,444,33],[160,442,33],[234,440,60],[306,453,45],[363,444,24],[392,449,65],[521,414,38],[582,406,40],[670,432,45],[709,437,56],[759,446,27],[883,492,26],[987,516,46],[1097,482,25]])pine(x,y,h,'#191e47','upper')
  for(let x of [209,217,257,270,352,364,381,492,504,541,553]) cypress(x,x<360?394:410,r(25,72),'#141f43')
  const summitSeed=random.seed
  row(1,[247,403,260,405,313,427],15,18)
  row(1,[399,377,455,367,500,378],17,18)
  row(0,[589,347,626,352,694,385],14,12)
  row(1,[663,407,699,415,761,424],15,14)
  row(1,[286,368,315,357,333,349],16,21)
  random.seed=summitSeed
  const upperSeed=random.seed
  row(1,[83,409,139,415,181,409],17,21)
  row(1,[197,450,235,449,262,451],16,16)
  for(let [x,y,h] of [[173,396,27],[194,401,15],[202,422,24],[224,436,25],[306,452,20],[270,445,25]]) cypress(x,y,h,'#111a40')
  random.seed=upperSeed
  const treeSeed=random.seed
  for(let [x,y,h] of [[403,459,33],[427,451,44],[449,442,26],[477,437,26],[510,431,16],[455,412,22],[438,418,23],[532,404,20]])pine(x,y,h,'#191f48','upper')
  random.seed=treeSeed
  road('pass')
  road('upper')
  // The two junctions above and below the unlit incline
  light('crown')
  oval(141,358,48,24,air)
  oval(138,361,24,8,ember,.8)
  oval(186,350,61,32,air)
  oval(185,352,24,9,ember,.91)
  line('M128 363L214 344','#ffc556',2,.9)
  for(let x of [149,166,189,208]){
    const y=351-(x-170)*.17
    oval(x,y,10,9,ember,.89)
    oval(x,y,2,2,'#fffacc')
  }
  end()
  light('upper')
  oval(375,465,61,38,air)
  oval(373,465,26,9,ember,.81)
  line('M312 451L397 470','#ffb03d',2,.91)
  for(let x of [325,343,362,388]){
    const y=450+(x-330)*.22
    oval(x,y,12,13,ember,.72)
    oval(x,y,2,2,'#fff9ae')
  }
  end()
  road('market')
  road('shore')
  path('M1056 520Q1083 490 1239 485L1167 486Q1048 492 1056 520Z','#171937')
  light('shore')
  line('M1065 511Q1107 481 1235 487','#de884c',1.7,.8)
  end()
  road('bridge')
  light('bridge')
  oval(1310,564,474,63,air,.44)
  end()
  // A veil of violet across the distant quarter
  path('M0 335L178 304 353 281 544 293 692 333 869 389 1041 430 1178 469 1073 521 0 558Z',grad('distance',[[0,'#9779a4',.14],[.74,'#3f54a0',.08],[1,'#203580',0]]))
  row(1,[-30,521,150,477,374,488],21,22)
  row(1,[527,497,671,460,756,464,833,514,982,537],24,27)
  row(2,[0,558,142,524,237,515,419,502],32,33)
  row(2,[468,486,553,512,673,544,786,601,881,547,1047,539],34,42)
  // Municipal square
  path('M619 520L641 506 717 525 754 513 788 546V580L770 587Z','#1a2145')
  path('M617 477L670 442 747 455 784 483 679 496Z','#151a38')
  path('M623 479L686 486 678 544 623 532Z','#252b55')
  path('M681 484L774 476V574L681 549Z','#35355b')
  path('M681 484L701 451 758 458 783 479Z','#4f4568')
  path('M622 480L680 488 778 479V483L679 494 623 484Z','#0f1a3a')
  line('M624 478L679 487 776 478','#836581',1.4)
  for(let x=630;x<676;x+=11){
    for(let a=0;a<2;a++){
      const y=492+(x-630)*.2+a*23
      path(arch(x,y,7,16),ink)
      if((x===641||x===652)&&a===0){
        start('data-layer="windows"')
        oval(x+4,y+8,16,24,inside)
        path(arch(x+2,y+2,4,12),'#dde5f7')
        line('M'+x+' '+(y+6)+'h6',ink,1)
        end()
      }
    }
  }
  for(let x=692;x<770;x+=12){
    path(arch(x,491,7,20),edge)
    path(arch(x,519+(x-690)*.22,7,21),edge)
  }
  path('M725 558V431L734 413 738 401 741 375 745 401 749 414 757 430V566Z','#111a39')
  path('M741 375L745 401 749 414 757 430 745 431Z','#815a72')
  path('M743 432L757 430V565L743 560Z','#383457')
  for(let x of [727,735,745,751])path(arch(x,436,4,14),ink)
  rect(723,453,36,4,edge)
  rect(723,453,36,1,'#846688')
  rect(722,430,38,3,edge)
  oval(734,469,6.5,7,'#c58e7b')
  line('M734 464v5l4 1',ink,1.3)
  path('M723 486L744 491 760 487V494L744 499 723 494Z M725 531L744 536 758 532V535L744 540 725 534Z',ink)
  line('M723 486L744 491 760 487M725 531L744 536 758 532','#816180',1.4)
  for(let x of [731,736,749])path(arch(x,503,3,17),ink)
  line('M741 377v-13',ink,1.4)
  oval(741,373,2,2,'#ecae7e')
  light('spine')
  oval(692,550,149,92,air,.81)
  path('M681 544L681 511 724 502V557Z',grad('late',[[0,'#ff9738',0],[1,'#ff9039',.59]]))
  end()
  for(let [x,y,h] of [[30,546,57],[90,528,47],[196,514,49],[306,507,48],[365,502,35],[402,495,33],[505,494,62],[558,517,37],[593,520,61],[797,578,82],[849,554,51],[938,543,44],[1036,534,55]])pine(x,y,h,'#121938','spine')
  road('spine')
  road('gate')
  road('bend')
  row(2,[207,566,324,546,444,549,580,582],33,35)
  row(2,[-20,617,114,592,263,595,450,621,594,603],39,42)
  road('cross')
  row(2,[-20,678,127,672,244,644,335,612],47,44)
  row(2,[866,605,952,616,1031,645,1117,688],47,58)
  road('west')
  road('fountain')
  road('quay')
  for(let [x,y,s] of [[1094,574,25],[1113,621,24],[1108,653,29],[1104,674,23],[1129,723,39]])pine(x,y,s,ink,'quay')
  row(2,[280,645,417,635,541,653,660,616],46,49)
  row(3,[327,657,467,703,570,690,688,640,723,607],52,72)
  for(let [x,y,h] of [[267,626,57],[349,646,61],[366,655,86],[541,663,54],[618,651,66],[682,634,60],[705,620,91]])pine(x,y,h,'#0a122e','arc')
  road('arc')
  row(3,[0,702,168,737,260,774,336,782,420,754],60,83)
  for(let x of [303,323,428,443,452,628,642,658])cypress(x,790-(x-290)*.4,r(66,124),ink)
  pine(382,761,97,'#080f28','square')
  pine(251,766,103,ink,'square')
  road('square')
  // Old retaining wall and houses facing onto the dark climb
  path('M356 777L431 734 506 709 612 681 706 638 770 603V632Q689 718 347 829Z','#0b112d')
  path('M462 731V650L517 640 539 654V715Z','#212748')
  path('M462 731V650L436 638V736Z',ink)
  path('M428 639L448 615 508 608 541 644 462 651Z','#111534')
  line('M428 639L462 652 541 643','#45446b',2.8)
  path('M462 650L447 615 508 608 541 644Z','#333961')
  path('M460 650L540 643 530 649 459 658Z',ink)
  for(let x of [469,482,497,514]){
    for(let y of [661,683,705]){
      const top=y-(x-469)*.19
      path(arch(x,top,7,14),ink)
      if(y===683&&x<490){
        start('data-layer="windows"')
        oval(x+3,top+7,18,26,inside)
        path(arch(x+.6,top+1,5,12),'#d5dff5')
        line('M'+(x+3)+' '+top+'v13m-3 -8h6','#482c46',1.2)
        end()
      }
      line('M'+(x-2)+' '+(top+15)+'l11 -2','#424266',1.6)
    }
  }
  path('M357 782Q605 712 726 632L727 639Q561 734 357 787Z','#353456')
  road('cut')
  for(let [x,y] of [[423,761],[563,709],[613,692],[688,658]]){
    path('M'+x+' '+y+'l-8 -4 1 -10 13 -3 2 11Z','#161e42')
    let old=random.seed
    for(let i=0;i<12;i++)oval(x+r(-9,8),y+r(-19,-10),r(1,5.8),r(2,6.3),ink)
    random.seed=old
  }
  // The open piazza at the far end of the climb
  path('M742 606L796 583 853 602 884 618 838 646 785 635Z','#1c2244')
  light('gate')
  oval(809,615,120,65,air,.89)
  oval(811,616,74,28,wash,.91)
  line('M744 606L804 635 864 615','#ffdc86',1.3,.9)
  end()
  for(let [x,y] of [[760,609],[820,599],[866,622]])lantern('gate',x,y,29)
  oval(806,615,24,8,ink)
  oval(806,612,24,8,'#3f3e6c')
  oval(806,612,19,5,ink)
  path('M796 615H816L809 609 808 600 815 594H797L804 600 803 609Z','#14152d')
  oval(806,594,10,2.7,'#403858')
  line('M796 594Q804 564 806 589Q812 571 816 594M806 593Q805 562 798 594','#8794c9',1.1,.85)
  light('gate')
  path('M806 600L814 595 808 601 809 610 815 614H806Z','#ffbf59')
  line('M782 612Q786 623 819 619M797 594Q805 599 815 594','#ffd078',1.5)
  oval(808,603,30,27,air,.58)
  end()
  const gardensSeed=random.seed
  path('M849 671Q963 643 1100 727L949 740Z','#161734')
  for(let [x,y,h] of [[861,686,44],[890,677,42],[912,679,49],[951,684,47],[1020,692,37],[1088,728,38]])pine(x,y,h,'#101732','fountain')
  random.seed=gardensSeed
  row(3,[855,734,946,778,1089,796,1207,801],64,77)
  pine(841,737,74,'#080e23','park')
  pine(1042,779,114,'#080e23','park')
  road('park')
  light('quay')
  oval(1258,817,65,42,air)
  oval(1260,815,27,14,wash,.63)
  end()
  const baySeed=random.seed
  for(let [x,y,h] of [[1160,810,35],[1184,824,36],[1219,844,55],[1242,849,38],[1259,860,32],[1306,868,44]])cypress(x,y,h,'#0a112d')
  pine(1270,853,39,'#0d1535','quay')
  random.seed=baySeed
  row(3,[740,839,863,881,1017,945,1180,929],83,92)
  pine(731,841,82,ink,'lower')
  pine(1027,895,104,ink,'lower')
  // Small, broken bands of reflected sky between the paving stones
  function stones(name,d,x,y,w,h,n,size,id){
    cut(name,d)
    for(let i=0;i<n;i++){
      let a=x+w*rand(),b=y+rand()*h,dx=r(.14,1.22)*size,dy=r(.04,.2)*size
      let slant=dx*(a-460)*.00068
      poly([a,b,a+dx,b+slant,a+dx*.83,b+dy+slant,a-dx*.21,b+dy],pick(['#050a21','#484d77','#060b20','#9190ad']),r(.05,.18))
    }
    if(id){
      light(id)
      for(let i=0;i<n*.36;i++){
        let a=x+w*rand(),b=y+rand()*h,dx=r(.12,1.05)*size,dy=r(.028,.16)*size
        let slant=dx*(a-460)*.00068
        poly([a,b,a+dx,b+slant,a+dx*.82,b+dy+slant,a-dx*.18,b+dy],'#ffdf88',r(.08,.52))
      }
      end()
    }
    end()
  }
  corner(brush, { arch, cypress, pine, lantern, stones })
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1000"><defs>'+defs+'</defs>'+body+'</svg>'
  return day ? daylight(svg) : svg
}

// Corresponding stone, plaster, tile and tree colours in the last direct sun.
function daylight(svg){
  const sunlit = {
    '#282956':'#985451','#272953':'#8d4750','#191f46':'#523047','#141d44':'#46263d',
    '#48416d':'#e58454','#775a80':'#ffda87','#49406e':'#ffc16e','#303262':'#99504b',
    '#795577':'#fff1a8','#52416a':'#ffac56','#885e7a':'#ffbc64','#50446c':'#ffd584',
    '#926787':'#ea895e','#534e82':'#bb6261','#353964':'#90465a','#343866':'#814253',
    '#5c5487':'#c66c51','#3f4376':'#9a5454','#252e58':'#824351','#141a3c':'#36213c',
    '#171b3d':'#8e4448','#262344':'#e3814d','#544060':'#ffbd72','#141936':'#693646',
    '#222c4b':'#ffcf77','#222947':'#c5623f','#252b55':'#8e434a','#35355b':'#fca459',
    '#4f4568':'#c5603f','#383457':'#ffe087','#151a38':'#603346','#111a39':'#673447',
    '#212748':'#bf6049','#333961':'#e9814a','#1c2244':'#d6744b','#10172f':'#995661',
    '#424369':'#ffc477','#56547a':'#f59557','#24294a':'#ce734b','#363759':'#fa994e',
    '#161e40':'#603249','#525782':'#fd9047','#67638c':'#ffc771','#565272':'#ffc572',
    '#272954':'#623848','#191e47':'#432940','#121938':'#332141','#0a122e':'#2c2035',
    '#080d24':'#1f172e','#080e23':'#1d1628','#080d21':'#1c1526','#090f29':'#3a263f'
  }
  return svg.replace(/#[a-f0-9]{6}/gi, color => sunlit[color] || color)
}
