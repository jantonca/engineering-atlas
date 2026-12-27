// The same 24 streets in both views. Each cubic runs from one junction to
// the next. The last number places the flag between the ends of the street.
export function plan(phone){
  const nodes=phone ? {
    a:[-10,265],b:[103,232],c:[211,243],d:[312,359],
    e:[-10,398],f:[60,366],g:[157,338],h:[231,375],
    i:[-10,554],j:[102,518],k:[155,470],l:[234,507],m:[301,494],n:[401,526],
    o:[39,700],p:[152,648],q:[243,665],s:[352,682]
  }:{
    a:[-30,282],b:[289,219],c:[597,242],d:[953,407],
    e:[-30,440],f:[199,378],g:[501,332],h:[749,412],
    i:[-30,605],j:[318,540],k:[549,500],l:[850,533],m:[1121,522],n:[1630,597],
    o:[146,774],p:[515,711],q:[879,703],s:[1262,749]
  }
  const width=phone?390:1600, height=phone?844:840
  const routes=[]
  function street(id,ends,w,n,desk,tall){
    const [a,b,c,d,t=.5]=phone?tall:desk, [u,v]=[...ends].map(e=>nodes[e])
    const point=t=>u.map((x,i)=>x*(1-t)**3+3*[a,b][i]*t*(1-t)**2+3*[c,d][i]*t*t*(1-t)+v[i]*t**3)
    const shape='M'+u+'C'+[a,b,c,d]+' '+v
    const width=phone?Math.max(7,w*.45):w*.82
    const [x,y]=point(t)
    const pin=[x+(phone?10:15),y-(phone?21:30)]
    routes.push({id,shape,point,width,n:phone?Math.ceil(n*.63):n,pin})
  }
  street('pass','ab',18,8,[81,282,162,229,.48],[43,268,62,234,.58])
  street('crown','bc',14,7,[383,199,524,211,.40],[141,222,168,223,.36])
  street('terrace','cd',15,10,[773,263,835,382,.43],[269,246,268,334])
  street('steps','bf',15,4,[304,286,180,310,.68],[91,301,47,308,.62])
  street('abbey','cg',15,4,[596,284,519,276,.81],[197,292,156,282])
  street('west','ef',20,5,[29,410,114,405,.54],[17,387,39,382,.38])
  street('garden','fg',19,6,[302,391,370,311],[102,362,114,326,.64])
  street('upper','gh',16,6,[577,382,707,352,.53],[185,371,208,343,.36])
  street('east','hd',16,5,[811,479,857,378,.26],[266,394,283,343,.23])
  street('bend','fj',23,5,[222,465,308,446,.58],[58,429,117,454])
  street('spine','gk',20,5,[446,419,586,427,.72],[121,395,178,420,.54])
  street('market','hl',20,4,[796,453,733,507,.77],[264,427,196,443,.44])
  street('shore','dm',15,6,[1023,419,1099,459],[333,418,286,443])
  street('cross','ij',23,7,[100,611,161,523,.46],[25,539,68,559,.37])
  street('arc','jk',20,5,[400,551,461,494],[126,512,145,505,.30])
  street('square','kl',22,6,[633,459,758,566,.36],[181,451,202,502,.34])
  street('gate','lm',22,6,[931,460,1015,507,.28],[253,520,278,477,.40])
  street('bridge','mn',20,12,[1254,539,1430,567,.5],[335,505,369,516,.44])
  street('climb','jo',28,6,[302,641,140,662,.51],[117,599,31,605,.53])
  street('cut','pl',41,7,[637,668,784,645,.35],[162,573,233,594,.48])
  street('quay','ms',25,6,[1115,639,1257,622,.59],[279,553,362,595,.56])
  street('lower','op',33,6,[241,729,359,680],[76,688,92,642])
  street('park','pq',27,7,[592,743,781,755,.69],[179,678,207,638])
  street('fountain','qs',29,7,[1004,727,1084,823],[283,708,323,697])
  // Pack four streets per row. The bridge needs extra room for its reflection.
  let x=0,y=0,bottom=0,right=0
  for(const [i,road] of routes.entries()){
    if(i%4===0){ x=0; y=bottom }
    const samples=Array.from({length:33},(_,j)=>road.point(j/32))
    const pad=road.width*2.2
    const xs=samples.map(p=>p[0]),ys=samples.map(p=>p[1])
    const left=Math.floor(Math.min(...xs)-pad)
    const top=Math.floor(Math.min(...ys)-pad*1.7)
    const w=Math.ceil(Math.max(...xs)+pad)-left
    const h=(road.id==='bridge'?height:Math.ceil(Math.max(...ys)+pad*1.25))-top
    road.tile={x,y,left,top,w,h}
    x+=w+2
    right=Math.max(x,right)
    bottom=Math.max(bottom,y+h+2)
  }
  return {routes,nodes,width,height,sheetWidth:right,sheetHeight:bottom}
}
