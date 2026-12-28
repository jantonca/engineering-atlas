import { source, use, paint } from './brush.js'

const layers={forests:'',woods:''}
// The distant woods, snow and tracks use fixed placements in every rendering.
let seed = 931
function rand(){seed = (1664525 * seed + 1013904223) >>> 0; return seed/4294967296}
const round = n => Math.round(n*10)/10
function stamp(name,x,y,size=1,angle=0,wide=size){
  return '<use href="#'+name+'" transform="translate('+round(x)+' '+round(y)+') rotate('+round(angle)+') scale('+wide.toFixed(3)+' '+size.toFixed(3)+')"/>'
}
function woods(from,to,base,spread,height,step,opacity,back=false) {
  let strip = ''
  for(let x=from;x<to;x+=step*(.4+rand())) {
    let scale = height*(.28+.65*rand()+Math.sin(.094*x)*.12)/86
    strip += stamp('spruce',x,base(x)+rand()*spread,scale,rand()*5-2,scale*(.56+rand()*.5))
  }
  layers[back?'forests':'woods']+=('<g opacity="'+opacity+'">'+strip+'</g>')
}
woods(-15,535,x=>182+x*.385+Math.sin(x/56)*10,31,15,1.7,.26,true)
woods(836,1610,x=>411-(x-800)*.27-72+28*Math.sin(x/141),27,21,2.1,.29,true)
woods(-5,477,x=>298+x*.16-12*Math.sin(x/65),34,20,2.4,.44,true)
woods(640,1620,x=>361-(x-640)*.086+5*Math.cos(x/42),25,22,2.4,.54,true)
woods(-15,137,x=>337+x*.08,20,39,3,.81)
woods(164,381,x=>355+(x-160)*.07,11,24,3,.62)
woods(322,683,x=>374+9*Math.cos(x/43),15,26,4,.57)
woods(799,1610,x=>477-(x-700)*.14+9*Math.cos(x/53)+12*Math.cos(x/21),19,33,2.8,.56)
woods(1081,1620,x=>465-(x-1100)*.16+9*Math.cos(x/39),20,80,6,.85)
woods(310,411,x=>404,15,37,5,.8)
woods(0,64,x=>397,7,49,5,.9)
function pine(x,y,h,slant) {
  let branches = '<path fill="url(#fir)" d="M0 41L75 315L20 302L12 357H-4L-8 304L-64 312Z"/>'
  for(let row=8;row>0;row--) {
    let y = row*32+12, w=.2+row*.092
    for(const side of [-1,1]) {
      branches += stamp('bough',0,y+rand()*12,w*(.82+rand()*.3),side*(rand()*13-7),-side*w*(.75+rand()*.33))
    }
    branches += stamp('bough',0,y+11,w*.94,-14,w*(.32+rand()*.26))
  }
  return '<g transform="translate('+x+' '+y+') rotate('+slant+') scale('+h/354+') translate(0 -354)">'+branches+stamp('pine-top',0,5)+'</g>'
}
layers.grove = [[1225,458,119,0],[1272,456,163,2],[1382,420,250,-1],[1469,406,225,-3],[1551,427,375,2],[1337,444,161,-2],[1501,447,279,-3],[1435,430,169,0],[1610,462,340,1]].map(a=>pine(...a)).join('')
// Boot prints get smaller down the pass. Offset alternating heels on each bend.
let prints = ''
function trail(points, rows) {
  for(let j=0; j<rows;j++) {
    let foot=j
    for(let i=1; i<points.length;i++){
      const [ax,ay,s]=points[i-1], [x,y,end] = points[i]
      const angle = Math.atan2(y-ay,x-ax)
      const n = Math.max(1,Math.round(Math.hypot(x-ax,y-ay)/(29*(s+end))))
      for(let m=0;m<n;m++){
        const t=(m+rand()*.7)/n, scale = s+(end-s)*t
        const lane = ((j-(rows-1)*.5)*25+(foot++%2-.5)*22+(rand()-.5)*18)*scale
        prints+=stamp('track',ax+(x-ax)*t-Math.sin(angle)*lane,ay+(y-ay)*t+Math.cos(angle)*lane,scale*(.8+.4*rand()),angle*57.296+rand()*26-12)
      }
    }
  }
}
trail([[202,403,.055],[248,410,.075],[265,420,.09],[236,438,.14],[114,458,.2],[43,474,.27],[-20,513,.37]],2)
layers.tracks='<g opacity=".75">'+prints+'</g>'

// Slivers of light and kicked powder only along the travelled side.
let flecks=''
function fleck(x,y,r,colour) {
  flecks+='<path fill="#'+colour+'" d="M'+round(x)+' '+round(y)+'l'+round(r*1.7)+' -'+round(r)+' '+round(1.6*r)+' '+round(r*.6)+' -'+round(2.5*r)+' '+round(r*.85)+'Z"/>'
}
for(let i=0;i<1100;i++){
  const x=rand()*910, y=520+rand()*419
  if(y<570+65*Math.sin(x*.013) || y>760+x*.42 || x>850-Math.max(0,y-717)*.45)continue
  fleck(x,y,rand()**2*3.3+.7, ['fff9e9','e7e9f9','9eabd1','fff9e9','afb8dc'][i%5])
}
for(let i=0;i<230;i++){
  const x=rand()*244, y=429+rand()*75
  if(y>450+Math.cos(x/80)*35+rand()*23)continue
  fleck(x,y,.7+rand(),['ffffff','fff8eb','c0c3db'][i%3])
}
layers.tracks+=('<g opacity=".63">'+flecks+'</g>')

flecks=''
for(let i=0;i<960;i++){
  let x=rand()*1600,y=777+rand()*230
  if(y<965-175*((x-750)/750)**2 + 17*Math.cos(.033*x))continue
  fleck(x,y,.5+rand()**2*3.5,['ced0e4','596599','777da1','fff3db','605e8b'][i%5])
}
layers.powder='<g opacity=".52">'+flecks+'</g>'
// Short strokes follow the curve of the hollow.
flecks=''
for(let i=0;i<1170;i++) {
  const x=935+rand()*676, y=465+rand()*385
  const run=1+rand()**3*7, rise=(x-1375)*.001*run-rand()*2
  flecks+='<path fill="#'+['747fa9','fdf4e4','fffcf5','878bbc'][i%4]+'" d="M'+round(x)+' '+round(y)+'q1 -1.6 '+round(run)+' '+round(rise)+'q-'+round(run*.52)+' '+round(1-rise*.5)+' -'+round(run)+' '+round(-rise)+'"/>'
}
layers['wind-dust']='<g opacity=".31">'+flecks+'</g>'
let defs = source('fabric')+source('snow')+source('mountains')+source('portrait')
for(const [id, shapes] of Object.entries(layers)){
  defs=defs.replace('<g id="'+id+'"></g>', '<g id="'+id+'">'+shapes+'</g>')
}
export function landscape(small){
  // Raise the far lip in the wide shot. Keep the crossing fixed under the testing toe.
  const shelf=id=>use(id,0,-370,0,1,1.54)
  const scene=small ? use('portrait') :
    ['sky','ridges','valley','village','slope','path'].map(id=>use(id)).join('')+
    ['hollow','rim','rim-stems','dip'].map(shelf).join('')+
    use('foreground')+use('lighting')+use('near-bank',0,946)
  return paint(defs,scene,0,-80,small?1090:1600,small?2040:1080,small?1:1.32)
}
