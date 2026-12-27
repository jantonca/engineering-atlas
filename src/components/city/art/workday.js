// Offline. Load houses.js, workday.js and studies.js together, then call
// background('studio' | 'daylight', phone) or study(part) for an SVG plate.
// The same hillside seen in cooler morning light, before the lamps come on.
const morning = {
  '#272953': '#475f85', '#191f46': '#294468', '#141d44': '#1d3556',
  '#49406e': '#d8a394', '#48416d': '#9a6a70', '#775a80': '#e27a6b',
  '#303262': '#8d4851', '#795577': '#ffad92', '#52416a': '#d46257',
  '#e29586': '#ffdec7', '#866181': '#e4c2b5', '#6d5680': '#ffb296',
  '#885e7a': '#e47160', '#50446c': '#c38a7b', '#886385': '#ffe2c5',
  '#9b5964': '#7784a4', '#ba685b': '#a39198', '#f5b473': '#f2d8c7',
  '#663e52': '#5d7194', '#ffe195': '#fff2e7', '#714459': '#57688b',
  '#a7564e': '#ac7979', '#ed9561': '#efb29c', '#4e3851': '#3a547b',
  '#ffce7a': '#ffddd0', '#493655': '#35537b', '#844255': '#ab625f',
  '#d77a52': '#e08471', '#322846': '#243f67', '#ffa45c': '#ffcebb',
  '#30203d': '#233e61', '#583249': '#7d4854', '#b75847': '#d45a50',
  '#211f35': '#172d4e', '#fc8e4e': '#ffe0cc',
}
function plate(w,h,draw){
  defs=body=''
  seed=492
  draw()
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><defs>'+defs+'</defs>'+body+'</svg>'
}

function background(name,phone){
  const w=phone?390:1600,h=phone?680:755
  return plate(w,h,()=>{
    symbol('coast',()=>waterfront(name==='studio'))
    seed=492
    if(name==='studio'){
      studio(w,h,phone)
      desk(w,h,phone)
    }else panorama(w,h,phone)
  })
}

const ink='#102743', ivory='#fffaf0'
let seed=3719, body='', defs=''
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const r=(a,b)=>a+(b-a)*rand(), pick=a=>a[Math.floor(rand()*a.length)], f=x=>+x.toFixed(2)
const start=(attributes='')=>body+='<g '+attributes+'>',end=()=>body+='</g>'
function place(x,y,sx=1,sy=sx,rot=0){start('transform="translate('+f(x)+' '+f(y)+') rotate('+rot+') scale('+sx+' '+sy+')"')}
function grad(name,stops,axis='y'){
  const tag=axis==='o'?'radialGradient':'linearGradient'
  const attrs=axis==='o'?'':axis==='y'?' x2="0" y2="1"':axis==='x'?' x2="1" y2="0"':' x2="1" y2="1"'
  defs+='<'+tag+' id="'+name+'"'+attrs+'>'+stops.map(([at,c,a=1])=>'<stop offset="'+at+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</'+tag+'>'
  return 'url(#'+name+')'
}
function clip(name,d){
  defs+='<clipPath id="'+name+'"><path d="'+d+'"/></clipPath>'
  start('clip-path="url(#'+name+')"')
}
const path=(d,col,alpha=1)=>body+='<path d="'+d+'" fill="'+col+'" opacity="'+alpha+'"/>'
const poly=(p,col,alpha)=>path('M'+p.flat().map(f).join(' ')+'Z',col,alpha)
const line=(d,c=ink,w=1,a=1,extra='')=>body+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'" '+extra+'/>'
const rect=(x,y,w,h,c,a=1,corner=0)=>body+='<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+corner+'" fill="'+c+'" opacity="'+a+'"/>'
const oval=(x,y,rx,ry,c,a=1)=>body+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="'+c+'" opacity="'+a+'"/>'
const dot=(x,y,r,c,a=1)=>oval(x,y,r,r,c,a)
function use(id,x=0,y=0,sx=1,sy=sx,opacity=1){body+='<use xlink:href="#'+id+'" transform="translate('+x+' '+y+') scale('+sx+' '+sy+')" opacity="'+opacity+'"/>'}
function symbol(name,fn){
  const outside=body
  body='';fn();defs+='<g id="'+name+'">'+body+'</g>';body=outside
}
function gull(x,y,size,c=ink){
  place(x,y,size/46)
  path('M-23 -6Q-8 -6 0 2Q8 -8 23 -7Q9 -5 1 6L-1 5Q-10 -3 -23 -6Z',c,.85)
  end()
}

// View from the waterfront. One drawing serves all the states of the day.
function waterfront(office){
  seed=87139
  const white='#fff8ed',deep='#152e50'
  const inside=grad('glass',[[0,'#e3f4ff',.55],[1,'#fffff5',0]],'o')
  const {row,basilica,cypress,arch}=houses({day:true,rand,r,pick,f,start,end,path,poly,line,rect,oval,ink,inside})
  function housesOnSlope(level,points,width,height){
    const xy=[]
    for(let i=2;i<points.length;i+=2){
      const x=points[i-2],y=points[i-1],n=Math.floor((points[i]-x)/width)
      for(let j=0;j<n;j++){
        const t=j/n
        xy.push(x+(points[i]-x)*t,y+(points[i+1]-y)*t+r(-height*.16,height*.16))
      }
    }
    xy.push(...points.slice(-2));row(level,xy,width,height)
  }
  function coast(){
    path('M0 167L122 192 251 180 412 202 690 172 755 212 820 208 900 226 994 214 1054 220 1121 253 1187 239 1250 266 1340 239 1381 241 1496 203 1520 207 1570 196 1644 221 1723 169 1800 143V358H0Z','#accece',.8)
    path('M0 230L394 261 683 225 875 252 1005 235 1078 263 1153 261 1232 282 1324 258 1410 272 1483 255 1541 232 1628 236 1743 198 1800 181V335H0Z','#82a4be')
    path('M0 287L732 267 1059 272 1130 282 1216 276 1353 300 1478 264 1521 273 1644 246 1735 234 1801 202V328H0Z','#668aae')
    for(let i=0;i<240;i++){
      const x=r(700,1800),y=309-(x-1280)**2/5000+r(-6,6)
      rect(x,y,r(2,8),10,pick(['#ede0d7','#d2c7ce','#a8a7b0']),.7)
    }
    path('M725 324L915 278 1072 292 1144 307 1270 313 1340 312 1499 304 1569 290 1642 282 1720 253 1800 248V340H0Z','#537899')
    rect(0,324,1800,329,grad('sea',[[0,'#b7dcd9'],[.12,'#68b6c4'],[.42,'#4387a7'],[.8,'#23517b'],[1,'#142d55']]))
    for(let i=0;i<870;i++){
      const z=rand(),x=r(-30,1810),y=325+z*303,w=r(3,28+64*z)
      poly([x,y,x+w*.3,y-1,x+w,y,x+w*.32,y+z*3],pick(['#e3f7f4','#1d4365','#133f6b','#77d6d2']),r(.06,.48))
    }
    const gleam=grad('gleam',[[0,'#fff6ef',.79],[1,'#fcf6f9',0]],'o')
    oval(1284,340,526,194,gleam,.47)
    for(let i=0;i<340;i++){
      const k=rand(), x=1275+r(-208,218)*(1+.46*k),y=324+k*k*211
      rect(x,y,r(2,23)*(1+k),r(.5,2),white,r(.16,.9)*(1-.64*k))
    }
  }
  function town(){
    // A ring of roofs around the old dome.
    path('M-40 209L161 194 301 166 454 136 606 177 713 200 863 260 1091 326 1135 385 0 457Z','#586689')
    housesOnSlope(0,[-50,216,160,196,319,163,462,152,627,181,759,224,911,286,1107,328],13,17)
    for(let x=50;x<830;x+=r(9,26))cypress(x,158+Math.abs(x-428)*(x>428?.32:.14),r(13,47),'#425c76')
    place(-3,-168,1.09)
    basilica()
    end()
    housesOnSlope(1,[-42,261,107,227,222,211,357,182,520,182,691,218,821,271,992,309,1102,338],20,23)
    path('M0 246L222 204 339 183 581 197 882 269 1000 329 0 387Z','#41547b')
    for(let x=14;x<787;x+=r(16,38)){
      let y=211+Math.abs(x-400)*.18
      cypress(x,y,r(22,49),pick(['#253e5c','#2e515f','#163b52']))
    }
    housesOnSlope(1,[-10,287,133,256,272,232,405,213,596,229,731,257,906,299,1073,346],21,33)
    housesOnSlope(2,[-26,329,234,271,353,261,491,252,649,266,797,306,1015,343],31,40)
    for(let x=48;x<927;x+=r(23,73))cypress(x,308+Math.sin(x/109)*17,r(45,83),'#183c53')
    // The square bell tower half way down the hill.
    // Leave room above the chimney for the dial. The wide waterfront view
    // foreshortens the vertical axis almost twice as much as the horizontal.
    place(697,office?304:284)
    path('M-23 0V-95H24V0Z',deep)
    path('M4 0V-96H25V0Z','#ec9a84')
    path('M-27 -92L-12 -106 0 -151 15 -110 28 -92Z',deep)
    path('M0 -151L14 -111 25 -93 11 -95Z','#bb645c')
    path('M-26 -95H29V-90H-26Z M-25 -63H28V-59H-25Z','#2c4161')
    for(let x of [-17,-7,8,17])path(arch(x,-86,5,16),x<0?'#94bbcc':deep)
    if(office){
      dot(-7,-47,10,white)
      line('M-12 -48L-7 -47 -1 -43',deep,1.6)
    }else{
      place(-9,-38,1,1.78)
      dot(0,0,10.5,white)
      line('M0 -8V0H-6',deep,2.4,1,'stroke-linecap="round"')
      end()
    }
    end()
    path('M0 325L182 295 417 282 630 290 819 312 914 342 1080 348 1105 379 0 471Z','#264066')
    housesOnSlope(2,[-35,354,186,321,392,306,576,320,750,333,930,354,1066,374],29,44)
    housesOnSlope(3,[-25,411,179,395,379,378,561,370,783,373,975,375],51,66)
    path('M-10 406Q502 351 1086 370L1096 387Q492 383 -10 439Z','#233e60')
    line('M-6 406Q515 351 1085 370','#f5c3ad',4)
    for(let j=0;j<180;j++){
      let x=r(-25,1081),y=380+52*((x-915)/955)**2
      rect(x,y,r(1.4,15),r(1,18),pick(['#243362','#264566','#2a4d63','#f3c0a9']),.54)
    }
    for(let j=0;j<370;j++){
      const x=r(-12,1066),y=394+52*((x-910)/955)**2+rand()**2*137
      rect(x,y,r(2,30),r(1,5),pick(['#132a53','#192442','#c79d96','#455078']),r(.18,.61)*Math.min(1,(591-y)/110))
    }
  }
  // Arches catch the blue reflected light under the stonework.
  function viaduct(){
    const spans=[966,1055,1159,1286,1440,1623,1845]
    const deck=x=>332+(x-966)*.076, foot=x=>388+(x-966)*.127
    // Keep the waterline, but let the first pier's reflection fade all the way out.
    clip('reflected','M920 374L1853 472V690H920Z')
    for(let x of spans){
      const w=(foot(x)-deck(x))*.26
      oval(x,foot(x),w*1.4,160,grad('pier'+x,[[0,ink,.9],[1,ink,0]],'o'))
      for(let j=0;j<65;j++){
        const z=rand()
        rect(x+r(-w*1.5,w*.8),foot(x)+r(0,138)*z,w*r(.15,1.6),r(.7,3),deep,.67-.46*z)
      }
    }
    end()
    for(let j=0;j<spans.length-1;j++){
      const x=spans[j],w=spans[j+1]-x,h=foot(x)-deck(x)
      place(x,deck(x),w/150,h/100)
      path('M0 0L151 18V119L139 119Q135 46 76 41Q17 39 11 101L0 101Z','#935956')
      path('M139 118Q134 48 75 43Q21 36 11 101L22 102C32 40 108 42 111 114Z','#212d4c')
      path('M20 102Q26 52 66 53Q31 57 26 103Z','#538299')
      path('M0 6L150 24V34L0 14Z','#543955')
      line('M10 100C21 4 133 27 141 118','#f3b49d',4.2)
      line('M13 31L137 45M29 30L29 34M57 33L57 38M84 37L84 42M113 42L113 47','#fdac91',1,.5)
      line('M10 100C21 4 133 27 141 118','#643f50',3,1,'stroke-dasharray="1 8"')
      path('M-10 100L-8 31 7 32 12 91 20 107 3 112 -17 108Z','#342f4e')
      path('M-1 33L7 33 13 94 19 106 3 112 1 91Z','#b66963')
      path('M-12 108L-3 84 16 105 7 111Z','#202942')
      rect(-3,32,3,38,'#ef937e')
      dot(0,24,3,deep)
      end()
    }
    line('M955 333L1812 398',ink,6)
    line('M955 329L1812 394','#ffe3d2',2)
    line('M955 319L1812 384',ink,1.8)
    for(let x=961;x<1810;x+=8)line('M'+x+' '+(deck(x)-13)+'v13',ink,1.3)
    for(let x=989;x<1800;x+=68){
      place(x,deck(x)-1,.61+(x-960)*.00063)
      path('M-3 0H3L1 -31H-1ZM-4 -32H4L7 -45H-7ZM-9 -46H9L1 -51 0 -55 -2 -51Z',ink)
      path('M-3 -34H3L4 -44H-4Z','#acc9ce')
      end()
    }
  }
  coast()
  const before=body
  body=''
  town()
  body=before+body.replace(/#[0-9a-f]{6}/g,c=>morning[c]??c)
  viaduct()
}

// The window, plaster, sill and drawing table.
function studio(w,h,phone){
  const edge=phone?w:w*.284, sill=phone?99:h*.80
  const wood='#533849', reveal='#324458'
  const plaster=grad('plaster',[[0,'#e4c6b8'],[.45,'#efdcce'],[1,'#cab9bb']],'diag')
  rect(0,0,w,h,plaster)
  if(!phone){
    poly([edge,0,1186,0,1600,392,1600,h,1126,h,edge,225],'#fff3db',.58)
    poly([edge,24,1178,h,1058,h,edge,165],'#f8ebd3',.86)
    poly([edge,0,edge+55,0,edge+101,h,edge,h],'#423654',.09)
    poly([edge,0,555,0,1581,h,1544,h],'#695777',.075)
    poly([edge,379,965,h,edge,h],'#6a6085',.12)
  }else{
    poly([0,sill,w,sill,w,h*.64],'#fff5dc',.7)
    poly([0,sill+45,w,h*.67,w,h*.74,0,sill+111],'#fff6dd',.48)
  }
  for(let j=0;j<(phone?480:1300);j++){
    let x=r(0,w),y=r(0,h)
    path('M'+x+' '+y+'l'+r(.6,4)+' 1 -3 .4Z',pick(['#ae6961','#fff6ed','#856d80']),.125)
  }
  clip('window','M0 0H'+edge+'V'+sill+'H0Z')
  rect(0,0,edge,sill,grad('morning',[[0,'#457caf'],[.22,'#90c9ea'],[.49,'#e1f4f2'],[.73,'#b6dddd'],[1,'#5687a9']]))
  const s=phone?.213:.358
  const horizon=phone?78:sill*.59
  const offset=phone?0:-32
  place(offset,horizon-324*s,s)
  path('M0 -232L131 -203 172 -192 309 -177 273 -174 371 -152 103 -179 0 -178ZM159 -150L324 -122 267 -140 491 -98 390 -110 315 -114 66 -151Z',ivory,.58)
  path('M1601 -316L1296 -257 1308 -275 1031 -201 1214 -227 1158 -209 1467 -265 1800 -280V-339Z M1719 -222L1396 -178 1535 -186 1321 -145 1574 -174 1790 -194Z',ivory,.68)
  path('M1067 -145L833 -110 916 -111 735 -75 1240 -152 1133 -147 1246 -196Z M60 -151L200 -129 197 -134 566 -75 335 -103Z',ivory,.38)
  gull(681,-12,62);gull(786,-68,47);gull(862,-27,37)
  rect(0,460,1801,1050,grad('undersea',[[0,'#30597c'],[.184,'#142d55'],[.49,'#25597a'],[1,'#142f58']]))
  for(let i=0;i<320;i++)rect(r(0,1690),r(638,1140),r(4,76),r(1,4),'#a3d1d8',r(.05,.24))
  use('coast')
  end()
  if(!phone){
    // Casement and a low iron balcony overlooking the water.
    for(let i=0;i<10;i++){
      const x=13+i*53,y=sill-88+i*2
      place(x,y)
      line('M0 0V146M4 6V149',ink,5)
      line('M4 8V136','#68748b',1.3)
      line('M0 28C-35 17 -25 56 -5 42M4 24C37 16 28 54 7 42',ink,3.4)
      end()
    }
    path('M0 '+(sill-89)+'l460 17v13l-460 -17Z',ink)
    line('M0 '+(sill-89)+'l460 17','#afbec4',3)
    rect(0,0,edge,19,wood)
    rect(0,19,edge,10,reveal)
    rect(0,29,edge,3,'#96aaba')
    for(const x of [30,edge-52]){
      rect(x-8,0,23,sill,reveal)
      rect(x,0,7,sill,'#151f38')
      rect(x+8,0,3,sill,'#ae8b81')
    }
    rect(0,111,edge,10,'#25405a');rect(0,115,edge,4,'#3c5266');rect(0,121,edge,2,'#fae2cc')
    path('M467 0L456 715H392L417 600 423 0Z','#1e2b48')
    rect(edge-24,0,24,sill,'#5c4753')
    rect(edge-18,0,3,sill,'#d7a69a')
    rect(edge-7,0,11,sill,'#815963')
    for(let y of [73,sill*.77]){
      rect(edge-34,y,27,55,'#24263d')
      rect(edge-37,y+1,10,54,'#926665',1,2)
      dot(edge-18,y+12,2,'#cd9a89');dot(edge-18,y+44,2,'#cd9a89')
    }
    // A curtain, folded back in the early light.
    path('M0 0H126Q118 101 70 207L32 294 57 548 0 580Z','#dfd6cc')
    path('M20 0H100L40 242 30 301 39 250 84 0 3 241Z','#928ba0')
    path('M122 0Q112 94 66 203L38 299 43 233 95 0Z','#fff5e3')
    path('M0 0H43L3 252 28 278 21 310 45 530 0 540Z','#697188')
    rect(-4,273,47,25,'#344260',1,4)
    line('M0 278H42','#526b7c',2)
  }
  end()
  if(phone){
    rect(0,0,9,sill,'#25364e');rect(w-10,0,10,sill,'#273551')
    rect(w-80,0,5,sill,'#364962')
    rect(w-75,0,2,sill,'#99736f')
    rect(0,sill-6,w,8,'#30374b')
    rect(0,sill,w,6,'#74545b');rect(0,sill+6,w,2,wood)
    rect(0,sill+8,w,9,'#594058',.21)
    return
  }
  path('M0 '+sill+'H453L483 '+(sill+47)+'H0Z',grad('sill',[[0,'#fff2e5'],[1,'#ce9892']]))
  rect(0,sill+46,483,17,wood)
  rect(0,sill+47,478,4,'#ecbba1')
  rect(0,sill+63,446,h-sill,'#5a5266')
}

function plant(){
  // A small olive tree on the sill.
  const leaf=['#163a45','#244c52','#346066','#416f68','#4e8272']
  function branch(x,y,angle,height,n){
    const X=x+height*Math.sin(angle),Y=y-height*Math.cos(angle)
    line('M'+x+' '+y+'Q'+(x+height*Math.sin(angle-.26))+' '+((y+Y)/2)+' '+X+' '+Y,'#263643',n*1.9+.5)
    if(n>0){
      branch(X,Y,angle+r(-.66,.23),height*.83,n-1)
      branch(x+.64*(X-x),y+.64*(Y-y),angle+r(.34,.8),height*.65,n-1)
    }
    if(n<2){
      for(let k=0;k<7;k++){
        const t=r(.12,1.14),a=angle+(k%2?1:-1)*r(.47,1.6)
        place(x+(X-x)*t,y+(Y-y)*t,r(.56,1.24),r(.65,1.4),a*57)
        path('M0 0Q-11 -17 1 -37Q12 -15 0 0',pick(leaf))
        line('M0 0Q-3 -17 1 -37','#9ab185',1.4,.67)
        end()
      }
    }
  }
  oval(20,0,119,13,ink,.4)
  branch(0,-85,-.33,96,3);branch(3,-85,.16,76,3);branch(13,-88,.61,57,3)
  path('M-68 -89L-53 -2Q-12 12 50 -2L67 -89Z','#9d514b')
  path('M-68 -89L-53 -2Q-23 9 -13 6L-22 -90Z','#4d3444')
  path('M29 -86L27 -5 50 -2 67 -89Z','#d67e66')
  rect(-74,-102,149,24,'#c07460',1,3)
  rect(-74,-102,58,24,'#693746')
  line('M-71 -102H70','#ffb69a',3)
  line('M-58 -61Q0 -53 60 -61M-58 -55Q0 -47 60 -55','#ffcdb4',2,.66)
}

function desk(w,h,phone){
  const top=phone?h-20:h*.924
  if(!phone){place(113,h*.80+32,.92);plant();end()}
  else {place(26,99,.22);plant();end()}
  place(0,top)
  rect(0,0,w,h-top,grad('table',[[0,'#85504f'],[.11,'#c27c6c'],[1,'#674051']]))
  line('M0 1H'+w,'#e5a994',4)
  for(let i=0;i<120;i++)rect(r(0,w),r(3,h-top),r(40,200),r(.5,1.6),pick(['#ffcdb8','#492d3f']),r(.08,.24))
  // Folded plans, drawn to the same blue as the working sheets.
  place(phone?210:1020,0,phone?.34:1)
  path('M-93 12L104 -6 380 23 267 73 -147 56Z','#ebe3dd')
  path('M-44 20L100 -2 357 26 222 68 -123 62Z','#315878')
  line('M-44 37L129 4 282 28 92 67ZM3 44L168 12M88 24L196 42','#85b3bd',2)
  place(90,0,1,1,6)
  rect(0,0,222,8,'#1b5167',1,1);path('M0 0L-23 4 0 8Z','#e9b99b');path('M-17 3L-25 4 -16 5Z',ink)
  end();end()
  end()
}

// The same morning, midday, and first warm light in each view.
function panorama(w,h,phone){
  // Keep the sky transparent. Feedback paints the long gradients at display
  // resolution so their colour steps don't turn into vertical WebP blocks.
  const y=h*(phone?.841:.538),sx=w/(phone?1360:1800),sy=h*(phone?.159:.462)/578
  const shine=grad('shine',[[0,'#fffbef',.94],[.27,'#fff2e9',.35],[1,'#ffdccc',0]],'o')
  const sxSun=w*(phone?.844:.867), sySun=h*(phone?.864:.633)
  oval(sxSun,sySun,w*.185,w*.17,shine)
  dot(sxSun,sySun,phone?19:44,'#fffcf2',.93)
  place(0,y,sx,sy)
  path('M1323 83L1590 53 1516 58 1801 26V42L1720 44 1750 48 1588 51 1484 72 1513 66Z M1394 107L1471 89 1458 97 1648 78 1601 87 1762 83 1503 108 1527 100Z','#fff9f1',.82)
  path('M-100 22L150 61 97 61 297 117 243 93 401 136 166 89 189 100 -80 63ZM-50 2L139 33 98 33 232 49 117 42Z','#effbff',.69)
  use('coast')
  for(let i=0;i<280;i++){
    const z=rand(),cx=(phone?1155:1560)+(r(-100,110)-43*z)*(1+z),cy=333+z*z*245
    if(cy<(phone?338:369)||cy>(phone?440:502))rect(cx,cy,r(2,22)*(1+z),r(.8,3.1),'#ffeddb',r(.15,.92))
  }
  end()
  gull(w*.655,h*(phone?.87:.645),phone?11:24,'#264063')
  gull(w*.693,h*(phone?.858:.624),phone?9:19,'#29496c')
  gull(w*.718,h*(phone?.872:.647),phone?7:16,'#274d72')
}
