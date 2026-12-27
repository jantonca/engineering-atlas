import { group, path, oval, line, move, splash, rng } from './brush.js'
import { tour, visitor } from './tour.js'
import { ledge, handset, glass, tray, ticket, lip } from './sill.js'
import { frame } from '../paving.ts'

export function windowTiles(add){
  tour.forEach(([x,y,,dir],i)=>{
    const upper=group(visitor(i,true,true),move(-x,-y))
    add('coat'+i,group(upper,`scale(${dir} 1)`),-40,-92,80,100,i===1||i===8?4:1)
    const whole=group(visitor(i,true),move(-x,-y))
    add('reflection'+i,group(whole,'scale(1 -.66)','filter="url(#contactSoft)"'),-38,-8,76,80)
  })
  const shoulders=path('M-8 -52Q7 -62 17 -49L16 -27L11 -36L7 -26L3 -37L-9 -40Z','#112333',.64)+
    line('M-7 -52Q7 -62 17 -49L17 -44M6 -47L7 -41M13 -49L14 -45','#b8d6e1',1.5)+splash(14,-53,1.5,rng(64))
  add('soak',shoulders,-26,-72,56,56,4)
  for(const phone of [false,true]){
    const {w,h}=frame(phone), top=phone?979:463
    add('glass'+phone,glass(w,top),0,0,w,top)
    add('ledge'+phone,ledge(w,h-top),0,0,w,h-top)
  }
  add('call',handset(true),-240,-110,480,220,2)
  add('silent',handset(false),-240,-110,480,220,2)
  add('tray',tray(),-226,-110,452,220,2)
  add('lip',lip(),-226,-110,452,220,2)
  add('ticket',ticket(),-180,-92,360,184,2)
  add('stream',line('M1 -118 Q-7 -74 0 -41T0 2','#bcd9df',2,.63)+oval(0,1,4,8,'#091d35',.45)+oval(-1,-2,3,5,'#eaffff',.9),-8,-122,16,134)
  add('cloud',path('M0 0H1600V670H0Z','#173047'),0,0,1600,670)
  add('sun','<defs><linearGradient id="noon"><stop stop-color="#edf8ff" stop-opacity="0"/><stop offset=".55" stop-color="#ffffed" stop-opacity=".43"/><stop offset="1" stop-color="#ffffed" stop-opacity="0"/></linearGradient></defs>'+
    path('M-485 0H175L485 670H-175Z','url(#noon)'),-500,0,1000,670)
}
