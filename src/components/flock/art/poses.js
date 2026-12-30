import {figure} from './figure.js'
import {g,oval,path,line,trans,pts} from './brush.js'
import {mix,ease} from '../math.ts'
import {reactions} from '../story.ts'
import {frames,phases} from '../cast.ts'

const {sin,cos,PI}=Math
// Kit, complexion, hair, shirt, collar, head, hands (elbow, wrist, angle), boots.
const poses={
  nine:[1,2,2,9,[6,-110,8],[11,-124,1,25],[-40,-98,-60,-106,97],[42,-82,57,-83,-77],[-30,-12,21,-4]],
  captain:[0,3,1,4,[0,-115,1],[2,-133,1,3],[-40,-86,-16,-73,-60],[39,-88,17,-72,62],[-23,-4,27,-6]],
  seven:[1,0,3,7,[-4,-112,-4],[-4,-128,1,6],[-36,-129,-13,-142,-94],[27,-124,6,-142,92],[-13,-6,14,-2]],
  eleven:[0,2,0,11,[6,-106,7],[8,-123,1,12],[-24,-81,-11,-69,-50],[32,-77,40,-62,-32],[-24,-4,25,-8]],
  push:[1,1,0,8,[41,-87,50],[56,-96,1,19],[49,-56,74,-52,-149],[60,-75,77,-68,-165],[-60,-6,20,-6]],
  keeper:[3,0,3,0,[-19,-89,-22],[-27,-101,-1,-15],[-49,-64,-56,-41,65],[18,-66,11,-48,21],[-42,-9,37,-4]],
  appeal:[0,1,1,0,[-6,-114,-7],[-9,-129,-1,9],[-44,-106,-65,-119,120],[39,-100,63,-109,-114],[-11,-4,33,-10]],
  rest:[0,2,0,0,[-20,-93,-24],[-28,-104,-1,-29],[-42,-61,-31,-37,-18],[6,-65,4,-37,-6],[-24,-6,21,-3]],
  wait:[0,0,2,0,[-5,-112,-5],[-8,-128,-1,-18],[-32,-74,-24,-55,-16],[27,-85,15,-68,29],[-18,-3,9,-6]],
  watch:[1,3,0,0,[1,-111,4],[0,-126,-1,-9],[-21,-79,6,-93,-102],[18,-79,-6,-85,103],[-19,-2,16,-7]],
  fan0:[6,2,4,0,[-6,-111,-8],[-12,-126,-1,-9],[-28,-84,-32,-67,5],[23,-76,-3,-61,42],[-22,-4,14,-8]],
  fan1:[5,1,1,0,[1,-107,0],[-1,-122,-1,-12],[-33,-114,-25,-143,-169],[40,-108,52,-139,-151],[-12,-6,16,-3]],
  fan2:[4,0,2,0,[-12,-108,-13],[-18,-121,-1,-14],[-38,-75,-46,-57,20],[0,-76,-12,-56,25],[-24,-5,15,-2]],
  fan3:[5,3,1,0,[0,-111,-2],[-3,-129,-1,-7],[-30,-89,-22,-111,-160],[12,-77,-10,-89,105],[-16,-4,18,-2]]
}

// The foot moves back at the same speed as the runner while on the ground.
function stride(q,span=105){
  q=(q+1)%1
  if(q<.43)return [(q-.215)*span,0,0]
  const f=(q-.43)/.57,h=sin(PI*f)
  return [span*(.215-.43*ease(0,1,f)+.085*sin(2*PI*f)),h*(21+11*cos(f*PI)),h*37]
}

// Each boot holds a mark for half the shuffle, then catches up.
function keepStep(d,q){
  const s=sin(PI*q)
  return 32*(d<0?Math.max(0,s):Math.min(0,s))-32*s
}

// Two eyes are visible as the striker turns away from the ball.
function turning(x,y,q){
  const nose=9-18*q
  const eyes=[-6,6].map(d=>g(trans(d+nose*.47,0),
    path('M-3 -3Q0 -6 3 -3L2 -2Q0 -4 -3 -2','#74412d')+
    oval(0,0,2.6,1.6,'#fff3cc')+oval(-.85,0,1.36,1.55,'#302331'))).join('')
  return g(trans(x,y),path('M-12 -6Q-2 -19 12 -6L11 7L6 14L-3 15L-11 10Z','#9f4839')+
    path('M-10 -7L5 -12L11 -5L7 9L2 14L-6 11L-11 1Z','#d78350')+
    path('M-13 2L-15 -9L-9 -12L-10 -15L-4 -14L0 -17L9 -13L14 -8L10 3L7 -5L-3 -6L-7 -4L-11 -5Z','#865236')+
    eyes+g(trans(nose*.67,0),path('M-1 0L3 5L-2 5Z','#ffcf8f')+oval(0,9,2.5,1.6,'#543124')))
}

function footballer(id,p,run=false,shuffle=0){
  const [kit,skin,hair,number,shirt,face,left,right,feet]=poses[id]
  return figure(kit,skin,({leg,arm,neck,head,torso})=>{
    const q=run?0:p,raise=sin(q*PI),strideTime=run?p:0
    const bounce=run?4*cos(4*PI*p):0
    const keep=id==='keeper',nine=id==='nine',push=id==='push'
    const low=keep?12:0
    const x=mix(run?10:0,shirt[0],q),y=mix(-112+low,shirt[1],q)+bounce+Math.sin(shuffle*2*PI)**2*3
    const r=mix(run?12:0,shirt[2],q)
    const hip=x-51*sin(r*PI/180)
    function boot(d){
      const [u,h,a]=stride(strideTime+(d>0 ? .5:0))
      const i=d<0?0:2
      const stop=nine&&d>0?sin(PI*ease(0,.68,q)):0
      const move=nine?34*(1-ease(.38,.98,q)):0
      const step=nine?ease(d<0 ? .21:.56,d<0 ? .76:1,q):1
      const follow=shuffle?keepStep(d,shuffle):0
      const bx=run?u:feet[i]+34*(1-step)*(nine?1:0)-move+stop*21+follow
      const by=run?-7-h:feet[i+1]-stop*21-13*sin(PI*step)-(shuffle?Math.abs(follow)*.32:0)
      const root=[hip+9*d,y+50*cos(r*PI/180)]
      const knee=[(root[0]+bx)*.5+(run?14:keep?12*d:push?6:d*4)+stop*8,(root[1]+by)*.5-(run?h*.3:0)]
      return leg(root,knee,[bx,by],run||push||nine?1:d,nine||id==='captain'?'#fff0d8':'#211e2a',run?a:push&&d<0?-29:0)
    }
    function sleeve(d){
      const [ex,ey,wx,wy,a]=d<0?left:right
      const lift=id==='seven'||id==='fan1'
      const swing=run?d*27*sin(2*PI*p):0
      let elbow=[mix(x+d*24,ex,q)+d*raise*(lift?23:6)+swing*.76,mix(y+32,ey,q)]
      let hand=[mix(x+d*22,wx,q)+swing+d*raise*(lift?44:9),mix(y+(run?36:54),wy,q)-Math.abs(swing)*.7]
      const start=[x+d*17-6*sin(r*PI/180),y+7+d*16*sin(r*PI/180)]
      if(keep&&q<1)hand[0]+=d*10*(1-q)
      return arm(start,elbow,hand,a*q-swing*2,keep?'glove':lift||nine||id==='appeal'?'wide':'palm',-d)
    }
    const nod=ease(.02,.59,q)
    const hx=mix(x+face[2]*3,face[0],q)-(nine?10*nod:0),hy=y+mix(-16,face[1]-shirt[1],q)-raise*2
    const turn=mix(face[2]*(nine?24:14),face[3],q)-face[2]*nod*(nine?47:20)
    const back=id==='eleven'||id==='seven'||id==='captain'
    let body=boot(-1)+boot(1)
    if(push||run)body+=sleeve(1)
    body+=torso(x,y,r,number||'',!!number,51)+neck(x,y,r)+
      (nine&&q>.16&&q<.62?turning(hx,hy,(q-.16)/.46):
        head(hx,hy,nine&&q>=.62?-1:face[2],nine&&q>=.62?15:turn,hair,back,id==='appeal'||push||id==='fan0'))

    if(id==='fan2')body+=g(trans(hx,hy),path('M-19 -9L-11 -14Q4 -22 11 -11L9 -6L-13 -6Z','#263243'))
    return body+sleeve(-1)+(push||run?'':sleeve(1))+
      (id==='captain'?line('M-24 -96L-13 -93','#f5dd6b',5):'')
  })
}

function official(blow,walk,card){
  return figure(2,0,({leg,arm,torso,head,neck})=>{
    function step(side){
      const advance=ease(0,.5,walk-(side>0 ? .5:0))
      const h=sin(advance*PI)
      const x=16*side+84*(walk-advance)
      return leg([side*9,-64],[x*.5+side*6-12*h,-33-9*h],[x,-6-h*17],-1)
    }
    const lift=sin(PI*card)
    const wrist=[-20-18*card-34*lift,-59-109*card]
    const whistle=mix(-65,-116,blow*(1-ease(0,.36,walk)))
    return step(-1)+step(1)+torso(-3,-115,-2,'',false,53,1.04)+
      neck(-4,-115,-10)+head(-7,-132,-1,-20*blow,5,false,2)+
      line('M-18 -116Q-11 -69 4 -111','#969297',1.05)+
      g(trans(-13,-87-32*blow),path('M0 0L-9 3L-11 7L-7 9L-4 4Z','#191a24'))+
      arm([14,-103],[24,-78],[-18+(whistle+116)*.64,whistle],30-174*blow*(1-walk),'',1,true)+
      arm([-20,-106],[-28-6*card-20*lift,-84-52*card],wrist,174*card,'',1,true)+
      (card?g('transform="translate('+pts([wrist])+') rotate('+(-65+56*card)+') scale('+ease(0,.25,card)+')"',
        path('M-10 -25H8V1H-10Z','#d09813')+path('M-10 -26H8V-1H-10Z','#ffeb13')+
        path('M-10 -26H8L-10 -20Z','#fff877')+path('M-4 2L-6 -4L-4 -7L1 0Z','#efb080')):'')
  })
}
function farmer(p,run,halt=0){
  const plant=ease(0,.36,halt),sag=sin(PI*ease(0,.55,halt))
  const hatHand=ease(.22,.92,halt),drop=ease(.04,.67,halt)
  const lean=run?1-.82*ease(.18,.82,halt):ease(4,9,p)
  const tap=run?0:Math.min(1,p/4)
  return figure(4,0,({arm,head,neck,torso,footShadow})=>{
    const workBoot=path('M-8 -13L6 -13L7 5L3 7H-18Q-23 2 -17 -1L-9 -5Z','#33242b')+
      path('M-17 0L-6 -5L-3 -2L-8 2L-18 2Z','#80513b')+
      path('M-9 -12H6V-9H-9Z','#704936')+path('M-19 5H8V9H0V7H-18Z','#211d27')
    function boot(d){
      const [u,h,angle]=stride(p+(d>0 ? .5:0),123)
      const a=run?angle*(1-plant):0
      const hip=[8*d,-61+6*sag],knee=[run?mix(-u*.52-13,d*17,plant)-9*sag:d*14,-34-h*(run ? .4:0)*(1-plant)+4*sag]
      const ankle=[run?mix(-u,d<0?-19.68:18,plant):13*d,run?-7-h*(1-plant):-8]
      footShadow(hip,knee,ankle,-1,-a)
      const bone='M'+pts([hip,knee,ankle])
      return line(bone,'#263547',20,'stroke-linejoin="round"')+line(bone,'#465a67',14)+
        line(bone,'#768381',3,'transform="translate(-6 0)"')+g('transform="translate('+pts([ankle])+') rotate('+(-a)+')"',workBoot)
    }
    const x=-20*lean-6*sag,y=-113+(run?4*cos(p*4*PI)*(1-plant)+8*sag+3*hatHand:0),nod=1-lean
    const hx=x-6-4*lean
    const reach=run?sin(p*2*PI)*27*(1-drop):0
    const hat=g('transform="translate('+hx+' '+(y-23+nod*4)+') rotate('+(-6-16*nod)+')"',
          oval(0,1,30,8,'#684535')+
          oval(0,-2,30,7,'#e3b875')+path('M-28 -2Q-19 -10 8 -8L-7 -4L-13 2Z','#ffe6a1')+
          path('M-16 -3L-12 -16Q-9 -19 10 -16L15 -3Q3 1 -16 -3Z','#c49957')+
          oval(-1,-16,11,2.8,'#f8dc95')+line('M-15 -6Q0 -2 14 -5','#513339',4))
    const holding=[mix(-39-lean*9-reach*.62,-35,drop),mix(-96+14*lean,-43,drop)]
    const phone=g('transform="translate('+pts([holding])+') rotate('+(-149*drop)+')"',path('M-12 -17L3 -19L7 3L-8 6Z','#142537')+
      path('M-10 -15L2 -16L5 1L-7 3Z','#b2eaf2')+
      line('M-7 -11L1 -12M-6 -7L2 -8','#214345',2)+oval(-1,-3,2.6,2,'#148477'))
    return boot(-1)+boot(1)+torso(x,y,-21*lean,'',false,53,1.07)+neck(x,y)+
      head(hx,y-13,-1,-11-20*nod,4,false,true)+hat+
      g(trans(x*.5,0),path('M-24 -98L-20 -106L-8 -85L1 -87L2 -110L7 -111L10 -87L17 -68L-9 -56L-15 -74Z','#334958')+
      line('M-15 -83L6 -88','#dfcb83',2))+
      arm([x-15,y+10],[x-27-reach*.48,-76],holding,152*(1-drop))+phone+
      arm([x+15,y+9],[mix(16+lean*12+reach*.58,42,hatHand),-76-48*hatHand],
        [mix(-27+lean*63+reach,hx+9,hatHand)+15*sin(PI*hatHand),mix(-92+lean*5,y-39,hatHand)],mix(90-165*lean,69,hatHand),'wide')+
      (!run&&p<=4?line('M-26 -92L'+(-28-12*tap)+' '+(-107+8*tap),'#ffcc9c',5,'stroke-linecap="round"'):'')
  })
}

export function drawings(){
  const tiles={}
  function series(name,n,draw){
    for(let i=0;i<=n;i++)tiles[name+i]=draw(i/n,i)
  }
  for(const id of Object.keys(reactions))series(id,phases(id),q=>footballer(id,q))
  for(const id of ['nine','appeal','eleven'])series(id+'Run',frames.stride,q=>footballer(id,q,true))
  series('save',16,q=>footballer('keeper',0,false,q))
  series('tap',frames.tap,(_,i)=>farmer(i,false))
  series('dash',frames.dash,q=>farmer(q,true))
  series('halt',frames.halt,q=>farmer(.375,true,q))
  series('blow',frames.blow,q=>official(q,0,0))
  series('walk',frames.walk,q=>official(1,q,0))
  series('card',frames.card,q=>official(1,1,q))
    let design=oval(0,-14,14,14,'#a8a6b0')+
      oval(-1,-16,12.8,11.9,'#fff6d8')+
      path('M-6 -17L0 -20L5 -16L3 -10L-4 -10ZM-14 -15L-12 -20L-10 -15L-12 -10ZM-5 -27L2 -28L1 -25L-4 -24ZM9 -23L13 -18L10 -17L7 -20ZM10 -9L14 -13L11 -6L7 -3ZM-8 -6L-3 -4L2 -5L1 -1L-5 -2Z','#211f2c')+
      line('M-5 -10L-8 -6M3 -10L10 -9M5 -16L9 -18M-6 -17L-10 -16M0 -20L-2 -26','#484049',.85)
  tiles.ball={figure:design,shadow:oval(11,2,22,8,'#132737'),contact:''}
  return tiles
}
