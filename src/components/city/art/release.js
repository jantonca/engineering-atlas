// Offline drawings for Your evening. Load houses.js as a classic script,
// then import this module. Render 'day', 'night' and 'lamps' to WebP
// at 1.5× for game*.webp and 2× for gamePhone*.webp.
import { plan } from './roads.js'

export function release(view,phone){
  const day=view==='day'
  const {routes,nodes,sheetWidth,sheetHeight}=plan(phone)
  const W=phone?390:1600,H=phone?844:840,scale=phone?.5:1
  let seed=14601, body='', defs=''
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const r=(a,b)=>a+(b-a)*rand(),pick=arr=>arr[Math.floor(rand()*arr.length)],f=x=>+x.toFixed(2)
  const start=(attrs='')=>body+='<g '+attrs+'>',end=()=>body+='</g>'
  const place=(x,y,s=1,sy=s,angle=0)=>start('transform="translate('+f(x)+' '+f(y)+') rotate('+angle+') scale('+s+' '+sy+')"')
  function grad(id,list,axis='y'){
    const tag=axis==='o'?'radialGradient':'linearGradient'
    defs+='<'+tag+' id="'+id+'" '+(axis==='y'?'x2="0" y2="1"':'')+'>'+list.map(([t,c,a=1])=>'<stop offset="'+t+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</'+tag+'>'
    return 'url(#'+id+')'
  }
  const rect=(x,y,w,h,c,a=1)=>body+='<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+c+'" opacity="'+a+'"/>'
  const oval=(x,y,rx,ry,c,a=1)=>body+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="'+c+'" opacity="'+a+'"/>'
  const path=(d,c,a=1)=>body+='<path d="'+d+'" fill="'+c+'" opacity="'+a+'"/>'
  const poly=(points,c,a)=>path('M'+points.flat().map(f).join(' ')+'Z',c,a)
  const line=(d,c,w=1,a=1,other='')=>body+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'" '+other+'/>'
  const ink=day?'#152b48':'#050922'
  const glow=(id,list)=>grad(id,list,'o')
  const inside=glow('pane',[[0,'#eff7ff',.52],[1,'#d3e0fe',0]])
  const {arch,basilica,cypress,row}=houses({day,rand,r,pick,f,start,end,path,poly,line,rect,oval,ink,inside})
  const air=glow('air',[[0,'#ffebb3',.95],[.16,'#ffce62',.75],[.5,'#ffb54e',.31],[1,'#ff9350',0]])
  const shine=glow('shine',[[0,'#fffcdc'],[.36,'#ffdf86',.95],[.62,'#ffc753',.64],[1,'#ff9a31',0]])
  const wash=glow('wash',[[0,'#ffe09b',.9],[.35,'#ffbc61',.66],[.63,'#ffb459',.32],[1,'#ff9946',0]])
  function mask(id,d){
    defs+='<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>'
    start('clip-path="url(#'+id+')"')
  }

  function horizon(){
    const y=phone?400:443
    const sky=grad('sky',day?[[0,'#84c8f2'],[.6,'#c1e6f9'],[.85,'#d4ebef'],[1,'#fff1e7']]:[[0,'#07163c'],[.52,'#293c80'],[.73,'#605696'],[.91,'#ea8294'],[1,'#ffc0aa']])
    rect(0,0,W,y+1,sky)
    const mist=glow('mist',day?[[0,'#fffcf0',.85],[1,'#fff9ed',0]]:[[0,'#ffada9',.55],[1,'#e685b7',0]])
    oval(W*.76,y,W*.44,y*(day?.93:.32),mist)
    for(let j=0;j<184;j++){
      let x=r(0,W),v=r(0,y*.9),a=r(.18,.84)
      if(!day && (v>y*(phone?.30:.72)||x<.6*W&&!phone))oval(x,v,a,a,'#fffbfb',r(.22,.76))
      else rand()
    }
    place(0,0,W/1600,y/440)
    const cloud=day?'#fffefd':'#202d63',edge=day?'#d2e6f5':'#ab668d'
    path('M-17 61L98 88 80 84 191 117 152 114 344 155 262 149 285 158 54 120 98 130 -22 113ZM-10 142L175 167 132 155 249 191 -10 173Z',cloud,.71)
    path('M-10 111L46 123 36 119 162 143 78 135 86 140 -10 126Z M118 183L222 199 208 194 243 201 70 185Z',edge,.66)
    path('M1622 247L1480 304 1515 282 1314 344 1416 325 1326 350 1543 323 1511 334 1620 324ZM1428 263L1283 313 1364 293 1308 307Z',cloud,.38)
    path('M1622 318L1452 356 1507 339 1370 369 1408 365 1331 385 1553 349 1548 353 1622 345Z M937 373L1193 398 1107 382 1247 401 1019 392Z',edge,.81)
    path('M1603 350L1496 372 1550 365 1352 406 1474 387 1530 381 1630 363ZM1204 419L1299 402 1255 406 1370 379Z',day?'#fffaf6':'#ffb6ad',.83)
    path('M0 364L700 381 970 325 1042 345 1136 361 1201 399 1249 384 1323 405 1402 389 1510 364 1549 356 1604 328V443H0Z',day?'#a4c1d1':'#916094')
    path('M800 413L944 361 975 359 1091 393 1127 396 1210 422 1266 412 1350 426 1433 409 1518 391 1550 391 1610 375V443H800Z',day?'#769ab8':'#583f7b')
    path('M780 416L1113 417 1240 438 1405 430 1510 414 1577 412 1611 401V442H780Z',day?'#587ba6':'#343666')
    for(let j=0;j<156;j++){
      let x=r(1212,1604),h=r(1,8)+(x-1212)**2/6037
      rect(x,440-h,r(1,7),h,day?'#6c89ab':'#2b3362')
      if(j%3===0)rect(x,442-h,1.7,1.3,day?'#ffddce':'#dfe2ff')
    }
    end()
    const water=grad('water',day?[[0,'#bde2ec'],[.13,'#63bad2'],[.58,'#387dab'],[1,'#244271']]:[[0,'#a876a2'],[.12,'#5466ab'],[.33,'#203675'],[1,'#07122e']])
    rect(0,y,W,H-y,water)
    for(let i=0;i<1100;i++){
      let z=rand()**1.3, u=r(.6,1.01)*W, v=y+z*(H-y), w=r(3,27+z*48)*scale
      poly([u,v,u+.89*w,v-.49-z,u+w,v,u+.4*w,v+.26+z*2],pick(day?['#d6f6ff','#f6feff','#21558c','#75caca']:['#a398c6','#0b2154','#6f84bb','#162660']),r(.11,.58))
    }
    for(let i=0;i<220;i++){
      let t=rand(),u=(phone?.88:.795)*W+r(-88,85)*scale*(1-t*.34),v=y+t*t*113
      rect(u,v,r(1,24)*scale,r(.42,2),day?'#ffffff':'#d594b4',r(.18,.8))
    }
    function sail(x,v,k){
      place(x,v,k)
      path('M-18 -4L17 -6 11 0 -11 0Z',ink)
      line('M0 -42V-1',ink,1)
      path('M2 -39V-8L16 -9ZM-2 -33V-8L-12 -7Z',day?'#fffefa':'#b7bcdf')
      path('M-14 2H14L0 6 8 8 -6 10 -1 14 -7 12Z',ink,.6)
      end()
    }
    sail(phone?370:1514,y+46,phone?.35:.65)
    sail(phone?343:1460,y+27,phone?.24:.36)
    for(let [x,v,k] of (phone?[[250,168,.61],[271,162,.45],[284,147,.38]]:[[692,116,1],[727,139,.8],[759,119,.7],[805,94,.55]])){
      place(x,v,k)
      path('M-14 -6Q-5 -5 0 0Q6 -8 15 -10Q3 -4 1 4H-1Q-5 -2 -14 -6',ink,.94)
      end()
    }
  }

  function viaduct(lit=false){
    const [x,y]=nodes.m, length=W-x, n=phone?3:5
    const tilt=phone?.32:.147
    const depth=phone?52:108
    const foot=v=>y+v*tilt+depth*(.76+.35*v/length)
    const w=length/n
    for(let j=0;j<n;j++){
      let v=j*w, u=x+v, b=foot(v)
      if(lit){
        oval(u,b+depth*.42,w*.63,depth*1.18,wash,.24)
        for(let i=0;i<34;i++){
          let z=rand()
          const a=u+(rand()-.6)*w*(.21+.34*z)
          rect(a,b+z*depth*1.29,r(.022,.21)*w,r(.58,2.4),i%2?'#fff29a':'#ffc23b',.86*(1-.76*z))
        }
      }else for(let i=0;i<136;i++)rand()
      oval(u,b,w*.23,depth*.83,glow('pier'+j,[[0,'#071736',.82],[1,'#071736',0]]))
      for(let i=0;i<64;i++){
        let t=rand(),a=u+r(-.22,.19)*w
        rect(a,b+t*depth*.93,r(1,.24*w),r(.5,2.5),day?'#193861':'#050c29',.59-.36*t)
        if(lit)rect(a,b+t*depth*.93,r(1,.18*w),r(.5,2),'#ffd486',.62-.51*t)
        else{rand();rand()}
      }
      place(u,y+v*tilt,w/100,(b-y-v*tilt)/100)
      path('M-2 0L102 15V113L94 113Q89 45 52 41Q15 38 8 100H-2Z',day?'#ae6c68':'#282143')
      path('M9 98C14 24 90 11 94 112L79 107C80 32 15 36 15 101Z',day?'#383455':'#080e2a')
      path('M-8 23L7 23 9 90 15 101 -1 105 -12 97Z',day?'#413553':'#0e1235')
      path('M0 22L7 23 8 88 13 100 0 104Z',day?'#ca7866':lit?'#48304d':'#252c53')
      line('M8 98C14 20 91 16 94 112',day?'#ffd1b8':lit?'#b27b6d':'#424573',3)
      line('M3 98C12 15 92 10 99 110',day?'#774655':'#443559',3,1,'stroke-dasharray="1.5 6"')
      line('M0 20L100 35',ink,4)
      line('M0 17L100 32',day?'#efb69c':lit?'#daad77':'#464c70',2)
      if(lit)oval(56,14,63,36,wash,.26)
      end()
    }
  }

  // Save the random stream on each terrace, so windows line up at dusk.
  function city(){
    const shore=phone?'M-30 268L88 223 185 200 257 228 308 328 330 388 334 415 322 477 318 514 366 635 389 730 414 870H-30Z':
      'M-30 245L178 207 399 157 618 206 760 275 941 383 1100 461 1156 525 1191 596 1249 638 1334 723 1450 880H-30Z'
    path(shore,day?'#384e65':'#101b3c')
    const blocks=body
    body=''
    const ground=(depth,points,width,height,s=scale)=>{
      place(0,0,s)
      row(depth,points.map(a=>a/s),width/s,height/s)
      end()
    }
    // Small rear courts are visible through the gaps between houses.
    mask('yards',phone?'M-15 308L211 246 303 371 312 475 303 540 375 745H-15Z':'M-20 309L499 244 1062 486 1228 703 1356 865H-20Z')
    start('opacity="'+(day?.6:.42)+'"')
    for(let y=phone?237:208;y<H;y+=phone?22:31){
      let k=phone?.57:.95
      ground(1,[-10,y+7,W*.27,y,W*.5,y+15,W*.72,y+8,W,y-3],k*26,k*39,k)
    }
    end();end()
    seed=7529
    if(phone){
      ground(0,[-10,275,68,236,148,220,198,218,255,279,311,373],9,13)
      place(173-416*.49,221-307*.49,.49)
    }else{
      ground(0,[-10,271,122,247,329,197,462,183,640,232,787,313,980,439],16,20)
      place(452-416*.94,194-307*.94,.94)
    }
    basilica([[567,332,39],[590,359,43],[602,368,30]])
    end()
    if(phone){
      ground(0,[124,229,204,226,245,237,282,302,296,325],11,13)
      ground(1,[-22,261,51,252,143,228,213,249,262,283,310,365],13,16)
      ground(1,[-11,307,59,299,115,264,190,275,231,269,279,344,317,379],16,24)
      ground(2,[-18,357,59,335,136,299,189,306,243,348,293,361],23,28)
      ground(1,[-12,388,59,385,103,347,167,345,251,398,306,378],16,19)
      ground(2,[-32,446,83,422,147,393,220,414,329,445],25,29)
      ground(1,[-12,485,82,450,194,444,241,459,322,486],22,26)
      ground(2,[-17,534,66,517,149,481,238,510,313,515],29,33)
      ground(2,[-20,571,41,541,109,540,187,519,287,567,323,555],29,36)
      ground(2,[-9,626,66,598,162,564,208,591,265,569,341,605],28,34)
      ground(3,[-18,691,81,646,205,622,346,666],40,43)
      ground(3,[-14,727,140,686,206,689,364,714],45,43)
      ground(3,[-36,775,85,741,237,722,318,777,412,754],46,55)
    }else{
      ground(1,[-14,296,138,263,317,235,469,216,609,244,734,297,970,425],23,25)
      ground(1,[-12,348,195,288,327,301,468,264,595,282,761,328,969,451],22,29)
      ground(2,[-24,386,188,344,346,331,452,299,624,333,862,383,1009,460],34,39)
      ground(1,[-24,423,174,396,321,374,524,364,672,397,803,397,958,434,1130,509],26,30)
      ground(2,[-42,485,213,427,348,427,459,401,629,426,746,456,912,442,1147,524],37,46)
      ground(2,[-52,535,184,506,399,465,530,439,692,480,898,496,1012,482,1150,542],38,46)
      ground(2,[-11,582,179,518,306,560,509,493,735,523,968,555,1153,552],33,38)
      ground(3,[-39,636,255,609,422,558,536,553,671,591,846,556,1034,593,1192,633],54,52)
      ground(2,[-21,689,141,661,315,636,501,606,753,647,876,615,1010,620,1225,680],41,49)
      ground(3,[-50,752,165,715,437,671,603,662,742,706,911,673,1152,720,1269,749],57,59)
      ground(3,[-60,804,318,797,542,749,713,756,916,761,1164,809,1368,834],61,65)
      ground(3,[-40,874,324,846,509,825,767,839,1125,859,1450,880],72,78)
    }
    const trees=phone?[[12,303,49],[23,314,41],[42,322,42],[119,256,47],[251,296,61],[78,474,45],[216,402,49],[220,407,38],[125,587,44],[36,661,67],[266,594,43],[289,622,66],[361,702,49]]:
     [[38,270,76],[58,276,57],[143,370,62],[260,251,61],[530,205,56],[758,287,62],[930,415,77],[956,408,51],[324,349,46],[402,371,75],[721,491,72],[742,493,52],[383,588,78],[370,586,50],[591,602,77],[355,701,71],[372,694,85],[577,739,63],[792,786,96],[921,655,83],[941,657,73],[1142,704,67],[1171,735,105],[1293,785,87]]
    for(let [x,y,h] of trees)cypress(x,y,h,day?pick(['#194153','#243d52','#1c4850']):pick(['#0e1834','#101439','#111b38']),.205)
    const paint={
      '#272953':'#3d5071','#191f46':'#233959','#141d44':'#192c49','#49406e':'#d09587','#48416d':'#ba716a','#775a80':'#d78f81',
      '#303262':'#984952','#795577':'#ffaa8e','#52416a':'#d65d50','#e29586':'#ffe0c8','#866181':'#f2bb9d','#6d5680':'#ffc4ab',
      '#885e7a':'#c15e4a','#50446c':'#ce8980','#886385':'#ffe3cc',
      '#9b5964':'#b68b94','#ba685b':'#c87d72','#f5b473':'#ffe0cb','#663e52':'#7381a0','#ffe195':'#fff8eb',
      '#714459':'#7e7793','#a7564e':'#cd8072','#ed9561':'#ffb699','#4e3851':'#545d7f','#ffce7a':'#ffead7',
      '#493655':'#5c5774','#844255':'#b95c56','#d77a52':'#f28a75','#322846':'#354668','#ffa45c':'#ffd7ba',
      '#30203d':'#253d5d','#583249':'#95434a','#b75847':'#db6155','#211f35':'#182846','#fc8e4e':'#ffc3a7'
    }
    if(day)body=body.replace(/<g data-layer="windows">.*?<\/g>/g,'').replace(/#[0-9a-f]{6}/g,c=>paint[c]??c)
    body=blocks+body
    // The old town clock, above the quay.
    if(phone)place(275,469,.462)
    else place(898,491,.55)
    path('M-23 0V-78H23V0Z',day?'#84434a':'#18183c')
    path('M1 -74H23V-4L1 0Z',day?'#ffb597':'#52527c')
    path('M-26 -78L-10 -96 0 -151 11 -99 28 -78Z',ink)
    path('M0 -151L4 -92 25 -78 12 -98Z',day?'#e16f5d':'#69618e')
    line('M-29 -79H29M-26 -53H26',ink,5)
    for(let x of [-19,-10,6,14])path(arch(x,-73,5,14),ink)
    // Recessed dial and stone bezel on the shaded face of the tower.
    oval(-11,-38,12.6,13.1,ink)
    oval(-11,-39,11.5,12.2,day?'#e4a48a':'#8496bf')
    oval(-11,-39,10,10.8,ink)
    oval(-11,-39,8.8,9.4,day?'#fff1df':'#dae4ff')
    for(let angle=0;angle<360;angle+=30){
      place(-11,-39,1,1,angle)
      line('M0 -9V-7',ink,angle%90?1:2.5)
      end()
    }
    line(day?'M-11 -46V-39L-6 -42':'M-11 -32V-39L-14 -34',ink,2.3)
    oval(-11,-39,1.8,1.8,ink)
    path('M-28 -25L1 -20 27 -27V-19L2 -13 -28 -18Z',ink)
    end()
  }

  function pine(x,y,h){
    place(x,y,h/100)
    const green=day?'#153049':'#07132e'
    path('M-3 3L-3 -38 -23 -76 0 -53 22 -79 5 -41 3 3Z',green)
    for(let [x,y,w,h] of [[-17,-74,24,12],[12,-75,29,15],[-5,-86,26,13],[-26,-63,14,9]]){
      let pts=[]
      for(let a=0;a<6.29;a+=.22)pts.push([x+w*Math.cos(a)*r(.89,1.1),y+h*Math.sin(a)*r(.87,1.16)])
      poly(pts,green)
      for(let i=0;i<23;i++){
        const a=r(-1.6,1.4)
        oval(x+w*Math.cos(a)*.89,y+h*Math.sin(a)*.9,r(1,5),r(.6,2.2),day?'#53877c':'#25335a',.5)
      }
    }
    end()
  }
  // Walk the kerb in the same direction as the paving. The houses sit
  // above the retaining walls, and the rail follows the outside edge.
  function paving(road){
    const {width:w,point,n,id}=road
    const stair=['steps','climb','spine'].includes(id)
    const roadEdge=(from,to,side,offset=0)=>{
      const segments=[]
      for(let i=0;i<=26;i++){
        const t=from+(to-from)*i/26, [x,y]=point(t),[u,v]=point(t+.002)
        const angle=Math.atan2(v-y,u-x)
        segments.push([f(x-side*w*Math.sin(angle)),f(y+side*w*Math.cos(angle)+offset)])
      }
      return 'M'+segments.join(' ')
    }
    if(!stair){
      for(const side of [-1,1]){
        line(roadEdge(.038,.964,side*.34),day?'#956768':'#4a5074',w*.034,.91)
        line(roadEdge(.038,.964,side*.29),day?'#fff6e8':'#313253',w*.035,.66)
      }
    }
    if(id==='bridge'||id==='quay'||id==='pass'||id==='terrace'||id==='climb'||id==='lower'||id==='fountain'){
      const side=id==='quay'?-.51:.51
      const start=.09,stop=.91
      for(let i=0;i<=n*4;i++){
        const t=start+(stop-start)*i/(n*4), [x,y]=point(t),[u,v]=point(t+.002)
        const theta=Math.atan2(v-y,u-x)
        rect(x-side*w*Math.sin(theta),y+side*w*Math.cos(theta)-w*.39,scale*1.4,w*.44,ink)
      }
      line(roadEdge(start,stop,side,-w*.38),ink,scale*1.83)
      line(roadEdge(start,stop,side,-w*.42),day?'#fff1e3':'#889abe',.85*scale)
    }
  }
  function kerbs(roads){
    // The two approaches continue out of sight behind the foreground roofs.
    for(const [id,d] of [['climb',phone?'M39 700Q25 715 9 760':'M146 774Q130 811 -18 877'],['quay',phone?'M352 682Q355 718 329 755':'M1262 749Q1280 789 1179 870']]){
      const {width:w}=roads.find(p=>p.id===id)
      line(d,ink,w*1.4)
      line(d,day?'#fff2dd':'#222943',w*1.15)
      line(d,day?'#cba896':'#070b20',w)
    }
    for(const {id,shape,width:w,point,n} of roads){
      if(id==='bridge')continue
      const layer=w*.57
      place(0,layer)
      const base=day?'#534054':'#141c3f'
      line(shape,base,w*1.15,1,'stroke-linecap="round"')
      end()
      for(let j=0;j<n*3;j++){
        const t=(j+.35)/(3*n)
        const [x,y]=point(t),[a,b]=point(t+.01)
        const theta=Math.atan2(b-y,a-x)
        if(Math.abs(theta)>1)continue
        const m=x-w*.48*Math.sin(theta),o=y+w*.52*Math.cos(theta)
        line('M'+m+' '+o+'v'+layer,ink,w*.054,.76)
        line('M'+(m+1)+' '+o+'v'+(layer*.79),day?'#efa98b':'#7682b3',w*.03,.61)
        if(j%2===0){
          rect(m-w*.13,o+layer*.19,w*.21,w*.39,ink,.9)
          oval(m-w*.024,o+layer*.2,w*.107,w*.129,ink,.96)
        }
      }
    }
  }
  function gardens(){
    seed=24863
    const copses=phone?[[26,320,38],[122,424,33],[16,565,52],[176,513,28],[268,573,39,1],[60,741,58],[220,712,48,1]]:
     [[51,375,62],[386,396,59],[534,297,29,1],[709,437,39,1],[59,654,89],[425,628,69],[1024,502,50,1],[1024,627,67,1],[1148,682,74,1],[296,812,91],[624,835,94],[1502,829,170]]
    for(const [x,y,h,lit] of copses){
      if(!lit&&y<(phone?630:750)){
        place(x,y,h/100)
        // Low garden wall and shrubs at the foot of a pine.
        for(let i=0;i<16;i++){
          const u=r(-35,36)
          oval(u,2-u*.08,r(4,13),r(5,16),pick(day?['#2e4851','#1c3e48','#2a5d59']:['#101831','#141932','#171e43']))
        }
        path('M-38 4L45 -2V11L-38 19Z',day?'#744557':'#161734')
        line('M-38 4L45 -2',day?'#ffd5bc':'#454570',3)
        end()
      }
      pine(x,y,h)
    }
  }
  function lamp(u,v,h,on){
    place(u,v,h/100)
    if(on){
      oval(0,-77,89,85,air,.81)
      oval(0,-80,35,35,shine,.72)
    }
    path('M-6 2V-4L-3 -8 -2 -25 -1.6 -67 -8 -72H8L1.6 -67 2 -25 3 -8 6 -4V2Z',ink)
    path('M-7 -70L-12 -88 -14 -91 -5 -95 -2 -98 0 -104 2 -98 5 -95 14 -91 12 -88 7 -70Z',ink)
    line('M-13 -61H13M-6 -25H6M-8 -5H8',ink,2.7)
    line('M2 -60L2 -25 4 -7M-5 -68H6',on?'#ffc153':'#675f7a',1.4)
    path('M-9 -88H9L5 -73H-5Z',on?'#fff59b':day?'#cde5ef':'#445381')
    if(!day&&!on)line('M-12 -90L0 -100 12 -90M-7 -69H7M-2 -59L-3 -25','#a3b7db',3.2,.8)
    if(!on)line('M-3 -88L-2 -73M3 -88L2 -73',ink,1.6)
    if(on){
      oval(0,-80,22,23,shine,.9)
      oval(0,-80,8.4,9.2,'#fffef4')
    }
    end()
  }
  function lanes(){
    const rounded='stroke-linecap="round" stroke-linejoin="round"'
    kerbs(routes)
    for(const {shape,width:w} of routes)line(shape,ink,w*1.16,.97,rounded)
    for(const {shape,width:w} of routes)line(shape,day?'#fff5e9':'#30385c',w*1.03,1,rounded)
    for(const {shape,width:w} of routes)line(shape,day?'#e7cdb7':'#050b21',w*.86,1,rounded)
    for(const street of routes){
      const {id,width:w,n,point}=street
      paving(street)
      for(let i=1;i<n*5;i++){
        const t=i/(5*n),[x,y]=point(t),[a,b]=point(t+.01)
        const angle=Math.atan2(b-y,a-x)*180/Math.PI
        place(x,y,w*.01,w*.01,angle)
        if(['steps','climb'].includes(id)){
          line('M0 -41V41',ink,3,.61)
          line('M2 -41V41','#ced1eb',3,.44)
        }else{
          for(let k=0;k<3;k++){
            let offset=r(-36,36)
            line('M-6 '+offset+'h'+r(7,23),pick([ink,'#fff4f4',ink]),r(1.8,4.5),r(.09,.31))
          }
        }
        end()
      }
      lamps(street,false)
    }
  }
  // Most of the street stays in shadow. Light falls on the stone under
  // each lantern and reaches a small patch of wall behind it.
  function lamps({id,width:w,n,point},on){
    for(let i=0;i<n;i++){
      // Keep lamps back from the crossroads so a dark lamp cannot sit on a lit street.
      const t=id==='cut'? .13+.73*i/(n-1) : (i+.51)/n
      const [x,y]=point(t),[a,b]=point(t+.02),v=Math.atan2(b-y,a-x)
      const l=(phone?1:1.08)*Math.min(w*1.8,(phone?11:14)+y*.025)
      const u=x+Math.sin(v)*w*.3,q=y-Math.cos(v)*w*.3
      if(on){
        place(x,y,1,1,v*180/Math.PI)
        oval(0,-w*.67,w*1.54,w*1.94,wash,.31)
        oval(0,0,w*1.14,w*.57,wash,.77)
        end()
      }else if(day){
        line('M'+u+' '+q+'l'+(-l*.53)+' '+l*.36,ink,l*.047,.46)
      }
      lamp(u,q,l,on)
    }
  }
  function foreground(){
    const lineOfRoofs=phone?'M-10 763L53 736 104 754 187 731 251 764 312 734 400 755V864H-10Z':
      'M-10 811L111 808 210 832 411 793 602 828 684 816 809 846 916 769 1122 837 1240 802 1333 811 1560 710 1611 739V866H-10Z'
    const shadow=day?'#112742':'#070c23', tile=day?'#893746':'#242346'
    path(lineOfRoofs,shadow)
    line(lineOfRoofs,tile,8)
    const roofs=phone?[[4,740,.44],[251,762,.6],[355,746,.55]]:[[0,756,1.15],[426,823,.74],[837,822,.81],[1440,750,1.24],[1592,744,1.1]]
    for(const [x,y,k] of roofs){
      place(x,y,k)
      path('M-126 46L-43 -17 37 -29 123 37V150H-126Z',shadow)
      path('M-126 46L-43 -17 37 -29 123 37 40 -19 -43 -6Z',tile)
      path('M-46 -24L-13 -15 8 33 -73 24Z',day?'#273854':'#131939')
      path('M-40 -21L-7 -6 20 36 5 36Z',day?'#b45246':'#343253')
      path('M-30 -10V-76L-44 -81V-92L-13 -100 9 -92V-80H0V0Z',shadow)
      path('M-10 -80L-10 0 0 5V-80Z',tile)
      line('M-40 -92L-18 -87 9 -92',day?'#ed987f':'#595580',2)
      for(let j=0;j<9;j++)line('M-77 '+(33+j*7)+'l'+(103+j*7)+' '+(-7+j*1.4),ink,3,.8)
      end()
    }
    for(let i=0;i<4;i++){
      cypress(r(-24,27),phone?799:867,r(128,197)*scale,shadow)
      cypress(W+r(-36,29),phone?785:850,r(147,237)*scale,shadow)
    }
    if(phone)rect(0,693,W,H-690,grad('near',[[0,'#09132c',0],[.48,'#09132c',.95],[1,'#070f23']]))
  }
  let width=W,height=H
  if(view==='lamps'){
    width=sheetWidth
    height=sheetHeight
    for(const road of routes){
      const {x,y,left,top,w,h}=road.tile
      mask(road.id,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z')
      place(x-left,y-top)
      if(road.id==='bridge')viaduct(true)
      lamps(road,true)
      end()
      end()
    }
  }else{
    horizon()
    viaduct()
    seed=7529
    city()
    seed=4112
    lanes()
    gardens()
    foreground()
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" preserveAspectRatio="none"><defs>'+defs+'</defs>'+body+'</svg>'
}
