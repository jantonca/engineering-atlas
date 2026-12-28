import { frame, crop } from '../paving.ts'
import { court } from './court.js'
import { group } from './brush.js'
import { promiseScene } from '../target.ts'
import { onCall } from '../oncall.ts'
import { budgetStarts,alertStarts } from '../sequence.ts'
import { render } from './output.js'

// Run after packing the sheets. Reuse the exact sprite crops, camera
// and resting positions for the motion-free version of each scene.
export async function lessons(plan,art,save){
  for(const phone of [false,true]){
    const prefix=phone?'phone-':''
    const {w,h}=frame(phone)
    const ground=court(phone)
    await save(prefix+'court',render(ground,0,0,w,h),90)
    const {x,y,w:cw,h:ch,density}=crop(phone)
    await save(prefix+'close',render(ground,x,y,cw,ch,density),88)
    for(const [name,starts,scene] of [['budget',budgetStarts,promiseScene],['alert',alertStarts,onCall]]){
      const paint=scene(plan,phone)
      for(let i=0;i<starts.length;i++){
        let drawing='',view
        const close=name==='budget'&&i<2
        const progress=close&&!i?starts[1]*.456:(starts[i+1]??1)-.008
        paint((key,x,y,s=1,a=1,flip=1,stretch=1)=>{
          if(key==='square'||key==='detailCourt')return
          if(key==='glass'||key==='ledge')key+=phone
          if(close && art['detail-'+key])key='detail-'+key
          const d=key==='court'?ground:art[key].d
          const transform=`scale(${w/view.w} ${h/view.h}) translate(${x-view.x} ${y-view.y}) scale(${s*flip} ${s*stretch})`
          drawing+=group(d,transform,`opacity="${a}"`)
        },v=>{view=v},progress,false)
        await save(prefix+name+(i+1),render(drawing,0,0,w,h,close&&!phone?1.9:1),close?89:81)
      }
    }
  }
}
