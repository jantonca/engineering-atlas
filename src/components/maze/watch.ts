import type {Stage} from './stage.ts'
import {board,box,dot,line,path} from './timber.ts'
import {glow} from './rope.ts'

// The left shoulder and the reaching hand frame the result. Anchor both
// figures to the cloth so their fingers land on the same fold at any width.
export function watch(s:Stage){
  const {m,c,spot,prop,beat,left,right,top,bottom}=s
  s.field('dusk',m?254:272)
  const dusk=beat(.65,.98)
  c.save();c.globalAlpha=.53*dusk
  box(c,'#211146',left,top,right-left,bottom-top);c.restore()
  const towerX=m?79:244,towerY=m?183:229,z=m?.86:1.24
  s.put('tower',towerX,towerY,z)
  spot(towerX-15*z,towerY-138*z,z,()=>{
    path(c,'#642037','M0 -3L-64 -24V21L0 4Z')
    path(c,'#ffac33','M0 -2L-64 -20V16L0 2Z')
    line(c,'#ffe5a3',3,-6,0,-60,-13)
    dot(c,'#ffdf8a',-64,-2,9,22);dot(c,'#963722',-67,-2,6,16)
  },-.15-1.06*beat(.65,.88))
  const go=beat(.015,.238),lift=beat(.21,.38)-beat(.43,.543)
  const touch=beat(.39,.52),point=beat(.51,.695)
  const x=m?200:617,y=m?292:208,k=m?.52:.89
  const u=x+(181-56*lift)*k,v=y+116*k
  const reach=m?.94:1.95
  const helperX=u+54*reach+(m?14:99)*(1-go)+(m?9:48)*beat(.55,.77)
  const helperY=v+42*reach
  spot(x,y,k,()=>{
    board(c)
    const a=181-56*lift,b=127-128*lift
    path(c,'#3c1d36',`M-185 -105H187L189 69L${a} ${b}L75 120L-162 127Z`)
    path(c,'#92243b',`M-190 -110L177 -111L183 -78Q174 -3 ${a} ${b}L48 98L-78 122L-191 108Z`)
    path(c,'#ba4040',`M-181 -105L174 -109L171 -76L-179 -84ZM-162 -79L-118 -81L-139 106L-175 105ZM67 -89L139 -76L${a-18} ${b-17}L79 83Z`)
    line(c,'#fbab50',4,-185,94,-77,108,41,84,a,b-12)
    line(c,'#ff9366',3,-178,-100,168,-105)
    path(c,'#ffb858',`M${a} ${b}L${a-26} ${b-22}L${a+2} ${b-34}Z`)
  })
  const scale=m?.51:.94
  const wx=m?130:x-285*k,wy=y+105*k+scale*175
  dot(c,'#34183677',wx-35,wy,98*scale,10*scale)
  prop('stop'+Math.round(3*touch+3*point),wx,wy,scale)
  dot(c,'#35193275',helperX+15,helperY,43*reach,6*reach)
  const stride=go===1?4:Math.floor(go*9)%4
  spot(helperX,helperY,reach,()=>{
    c.scale(-1,1)
    prop(lift?'lift'+Math.round(4*lift):'sneak'+stride)
  })
  glow(s,right,131,m?170:388,'#ffce4979')
  s.foreground()
}
