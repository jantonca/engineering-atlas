// The close lamp is shared by the balcony and the two sides of the bridge.
function foreground(state, portrait) {
  const W=portrait?500:1800, lit=state!=='early'
  const left=portrait?120:456, right=W-left, horizon=portrait?578:536
  let defs='',body='',seed=91037
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const r=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)],f=x=>+x.toFixed(2)
  const uid=id=>state+'-'+id, url=id=>'url(#'+uid(id)+')'
  const put=s=>body+=s, end=()=>put('</g>'), start=(attrs='')=>put('<g '+attrs+'>')
  const place=(x,y,sx=1,sy=sx)=>start('transform="translate('+f(x)+' '+f(y)+') scale('+sx+' '+sy+')"')
  const path=(d,c,a=1)=>put('<path fill="'+c+'" opacity="'+a+'" d="'+d+'"/>')
  const poly=(p,c,a)=>path('M'+p.flat().map(f).join(' ')+'Z',c,a)
  const line=(d,c,w=1,a=1)=>put('<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'"/>')
  const rect=(x,y,w,h,c,a=1)=>put('<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+c+'" opacity="'+a+'"/>')
  const oval=(x,y,w,h,c,a=1)=>put('<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(w)+'" ry="'+f(h)+'" fill="'+c+'" opacity="'+a+'"/>')
  const cut=(id,d)=>{
    defs+='<clipPath id="'+uid(id)+'"><path d="'+d+'"/></clipPath>'
    start('clip-path="'+url(id)+'"')
  }
  function grad(id,stops,radial=false,direction='x2="0" y2="1"'){
    const tag=radial?'radialGradient':'linearGradient'
    defs+='<'+tag+' id="'+uid(id)+'" '+(radial?'':direction)+'>'+stops.map(([t,color,a=1])=>'<stop offset="'+t+'" stop-color="'+color+'" stop-opacity="'+a+'"/>').join('')+'</'+tag+'>'
    return url(id)
  }
  const ink='#070c20',iron='#060a18'
  const inside=grad('room',[[0,'#dbe6ff',.42],[.38,'#93a9e6',.16],[1,'#7f97dc',0]],true)
  const air=grad('air',[[0,'#ffdb8a',.91],[.14,'#ffab46',.56],[.4,'#ff7b28',.23],[.72,'#ff8026',.07],[1,'#ff983d',0]],true)
  const wash=grad('wash',[[0,'#ffe59d'],[.26,'#ffbc52',.93],[.59,'#ff8838',.66],[1,'#ed532e',0]],true)
  const core=grad('core',[[0,'#fffff2'],[.3,'#fffccd'],[.65,'#ffda6b',.93],[1,'#ff8727',0]],true)
  const ripple=grad('ripple',[[0,'#ffdab9',.9],[.42,'#ff894a',.48],[1,'#e46264',0]],true)
  const sky=grad('sky',[[0,'#06112d'],[.34,'#132b55'],[.54,'#31467b'],[.73,'#735d9b'],[.92,'#dc858e'],[1,'#ffb295']])
  const water=grad('water',[[0,'#936b98'],[.07,'#515b9a'],[.23,'#293f77'],[.54,'#13234c'],[1,'#070f2a']])
  const paving=grad('paving',[[0,'#515176'],[.32,'#303755'],[.75,'#161c38'],[1,'#090e21']])
  const glass=grad('glass',[[0,'#142042'],[.46,'#344477'],[.84,'#735780'],[1,'#393459']])
  const blaze=grad('lit',[[0,'#ff8823'],[.2,'#ffcb4b'],[.48,'#fff6a5'],[.79,'#ffcd4f'],[1,'#ff7820']])


  function endIfPortrait(){if(portrait)end()}
  function standard(x,on){
    const k=portrait?.65:.87, skyLight='#73779c', light=on?'#ffb360':skyLight
    place(x,866,k,portrait?1.06:1)
    const shadow='M-48 -2H48L33 17 22 38 19 45 29 50 24 57 13 61 7 151H-30L-14 61 -24 59 -30 54 -26 46 -18 40 -26 19Z'
    if(on)path(shadow,ink,.69)
    else path('M-43 -3H44L83 12 193 25 226 38 100 31 70 21 20 17Z',ink,.7)
    oval(0,0,60,9,'#03061a',.75)
    // Fluted shaft and cast foot.
    path('M-48 0V-15L-40 -23V-69L-35 -78V-91L-27 -100 -20 -129 -17 -148 -16 -191 -12 -207 -9 -411 -17 -423 -17 -436H17V-423L9 -411 12 -207 16 -191 17 -148 20 -129 27 -100 35 -91V-78L40 -69V-23L48 -15V0Z',iron)
    path('M-39 -21V-69L-34 -77 -32 -87 -25 -97 -16 -138 -14 -184 -11 -187 -10 -111 -17 -79 -20 -69V-25Z','#242541')
    path('M23 -24V-72L16 -86 28 -80 36 -68V-23Z','#141931')
    line('M40 -26V-64L33 -81M15 -155V-185L11 -203 9 -407',skyLight,1.7,.64)
    path('M-8 -412L-10 -203 -5 -194 -3 -415Z',on?'#633341':'#2a3051')
    line('M-9 -410L-12 -208M-16 -182L-19 -133 -26 -102M-39 -60V-28',light,1.9,.73)
    for(let j=-2;j<=2;j++){
      line('M'+j*12+' -60V-28','#070919',4)
      line('M'+(j*12-2)+' -60V-28',skyLight,1.3,.53)
    }
    for(let [y,w,h] of [[-16,48,7],[-25,41,5],[-76,41,8],[-96,32,7],[-148,24,7],[-195,21,10],[-411,15,7],[-430,24,9]]){
      rect(-w,y,w*2,h,iron)
      line('M-'+w+' '+y+'h'+w*1.8,light,2,.84)
      line('M-'+w+' '+(y+3)+'h'+w*.69,on?'#9c4e43':'#383b62',2)
    }
    path('M-82 -414V-426H82V-414ZM-73 -420Q-41 -418 -33 -391Q-29 -372 -8 -374V-384Q-28 -380 -30 -405Q-33 -419 -45 -420Z M73 -420Q41 -418 33 -391Q29 -372 8 -374V-384Q28 -380 30 -405Q33 -419 45 -420Z',iron)
    line('M-80 -426H80',light,2)
    for(let u of [-82,82]){
      oval(u,-420,8,10,iron)
      line('M'+(u-6)+' -425q5 -7 11 -2',light,1.5,.82)
    }
    if(portrait)start('transform="translate(0 -430) scale(1 .62) translate(0 430)"')
    if(on){
      oval(0,-574,374,361,air,.96)
      oval(0,-570,206,217,air,.89)
    }
    path('M-11 -427V-449L-25 -461 -30 -480 -56 -492 -93 -658H93L56 -492 30 -480 25 -461 11 -449V-427Z',iron)
    path('M-55 -490L-30 -483 -18 -459 -5 -454 -11 -448 -28 -461 -34 -479Z',on?'#b95b38':'#454a71')
    line('M-30 -471H30M-21 -454H21',light,2)
    path('M-16 -482L-12 -464 -5 -463 -6 -482Z',on?'#864444':'#313450')
    path('M-88 -650L-52 -501H52L88 -650Z',on?blaze:glass)
    path('M-86 -648L-48 -639 -28 -502H-50Z',on?'#ffac29':'#58628f')
    path('M87 -648L45 -639 28 -503 51 -505Z',on?'#f58024':'#1a2448')
    path('M-85 -648L-46 -635 43 -635 86 -647 81 -628 45 -617 -46 -617 -81 -627Z',ink,on?.13:.37)
    path('M-40 -631H37L-29 -565Z',on?'#fffbcc':'#9c9ccb',.23)
    path('M-77 -640L-59 -634 -56 -616 -65 -586Z',on?'#fff9bf':'#bcb9da',.55)
    if(on){
      oval(0,-570,78,98,core)
      oval(0,-563,21,37,'#ffffdd')
      rect(-4,-557,8,41,'#fffbd4')
    }else{
      path('M-6 -507V-541Q-39 -587 0 -590Q39 -587 6 -541V-507Z','#131939',.84)
      path('M-17 -569Q-14 -594 5 -585Q-12 -583 -13 -563Z','#b3b0cd',.66)
      path('M-41 -552L12 -562 44 -551 36 -523 -26 -511Z','#a77792',.25)
      path('M-27 -500V-514H-11V-536H11V-514H27V-500Z',ink)
    }
    line('M-49 -641L-29 -499M49 -641L29 -499M-91 -652L-48 -640H48L91 -652M-55 -498H55',iron,7)
    line('M-45 -637L-26 -505M45 -638L26 -505M-80 -651L-47 -644H47L80 -651',light,1.6,.94)
    path('M-101 -650V-662L-42 -685 -19 -700H19L42 -685 101 -662V-650L48 -638H-48Z',iron)
    path('M-92 -662L-39 -685 -17 -698 -9 -698 -47 -660Z','#272946')
    path('M-5 -696L-38 -662H37L5 -696Z','#12172e')
    line('M-102 -661L-42 -685 -19 -700H17L41 -685 99 -662M-96 -660H95',skyLight,2.7)
    line('M-100 -651L-48 -640H48L100 -651',light,2.8)
    path('M-21 -696V-705L-8 -713 -5 -723Q-15 -733 0 -751Q15 -733 5 -723L8 -713 21 -705V-696Z',iron)
    line('M-19 -705H19M-9 -716H9M-6 -725Q-9 -734 -2 -744',skyLight,2)
    if(on){
      oval(0,-573,147,170,air,.59)
      oval(0,-573,66,95,core,.98)
    }
    endIfPortrait()
    end()
  }

  const svg=()=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' 1000" width="'+W+'" height="1000"><defs>'+defs+'</defs>'+body+'</svg>'
  return { svg, get seed(){return seed}, set seed(value){seed=value},
    W, left, right, horizon, portrait, lit, rand, r, pick, f, start, end, place, path, poly, line, rect, oval, cut, grad, ink, iron, inside, air, wash, core, ripple, sky, water, paving, glass, blaze, endIfPortrait, standard }
}
