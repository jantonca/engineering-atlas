import {ramp,projection} from './maze.ts'
import {sprite,shadow,keeper,type Tiles} from './walkers.ts'
import {at,box,dot,flag,path,line,booth,drum,ledger,type Brush} from './timber.ts'
import {light,sunlight} from './light.ts'
import type {Flag} from './season.ts'

export type Art={ears:ImageBitmap;cast:ImageBitmap;extra:ImageBitmap;field:ImageBitmap;tiles:Tiles;poses:Tiles}
export const height=510
export const width=(phone:boolean)=>phone?390:1100
const roles:Record<string,string>={
  mum:'mum00',dad:'dad11',elder:'elder10',friend:'friend01',teen:'teen11',kid:'kid00',
  student:'student11',boy:'boy00',scout:'scout11',teacher:'teacher11',junior:'junior00'
}
export type Stage=ReturnType<typeof stage>
type Action={map?:Flag;walk?:number;yaw?:number;look?:number;leaves?:boolean;lean?:number;wave?:number;aim?:number;raised?:number;noShadow?:boolean}
export function stage(c:Brush,art:Art,m:boolean,t:number){
  const w=width(m),put=sprite(c,art.cast,art.tiles),pose=sprite(c,art.extra,art.poses)
  const beat=(a:number,b:number)=>ramp(a,b,t)
  const spot=(x:number,y:number,k:number,draw:()=>void,r=0)=>at(c,x,y,k,draw,r)
  const wind=Math.sin(t*14)
  function person(role:string,x:number,y:number,k:number,a:Action={}){
    const {walk,yaw=1,look=.52,leaves=false,map,lean=0,wave=0,aim=0}=a
    const base=roles[role],f=walk===undefined?-1:Math.abs(walk)/64
    spot(x,y,k,()=>{
      if(!a.noShadow)shadow(c)
      if(map){
        const tilt=.035*wind+aim
        flag(c,map,-21+86*Math.sin(tilt),-43-86*Math.cos(tilt),1,tilt)
      }
      if(a.raised!==undefined){
        pose(role+(f<0?'up'+Math.round(5*a.raised):'torch'+Math.round(f*8)%8))
      }else if(role==='dog'&&yaw===-1&&f>=0)pose('dogb'+Math.round(f*8)%8)
      else if(role==='dog'&&yaw!==1)pose('dogt'+Math.round(yaw*3))
      else if(role==='dog'){
        if(f<0&&!leaves)put('pup'+Math.round(6*look))
        else put('dog'+Number(leaves)+Math.round(f*12+120)%12)
      }else if(yaw<1&&art.poses[role+'t0']){
        if(yaw===-1&&f>=0&&art.poses[role+'b0'])pose(role+'b'+Math.round(f*8)%8)
        else if(yaw===-1&&f>=0&&art.tiles[base+'b0'])put(base+'b'+Math.round(f*12)%12)
        else pose(role+'t'+Math.round(yaw*3))
      }else if(!base)pose(role+'w'+(f<0?8:Math.round(f*8)%8))
      else if(wave)put(base+'a'+Math.round(wave*3))
      else if(f<0&&art.poses[role+'t3']&&role!=='dad'&&role!=='mum')pose(role+'t3')
      else if(f>=0)put(base+(leaves?'h':'w')+Math.round(f*12)%12)
      else put(base+'s'+(['dad','mum','scout'].includes(role)?Math.round(look*6):0))
    },lean)
  }
  function host(x:number,y:number,k:number,look=0,check=0,click=0,joy=0,free=false,step=0){
    const moving:typeof put=(key,...args)=>{
      if(step&&key==='boots')pose('step'+Math.round(step*3),0,0,1.25)
      else put(key,...args)
    }
    spot(x,y,k,()=>keeper(c,moving,{look,check,drop:0,raise:1,joy,click},t*3,free))
  }
  function corn(x:number,y:number,k:number,i:number,tilt=0){
    spot(x,y,k*(.92+.09*Math.sin(i*81)),()=>c.drawImage(art.ears,Math.abs(i%8)*122,0,122,246,-36,-150,72,154),tilt+.18*Math.cos(i*35)+.018*wind)
  }
  function field(time:keyof typeof light,h:number,gate=false){
    const colors=light[time]
    const gradient=c.createLinearGradient(0,0,0,height)
    colors.soil.forEach((color,i)=>gradient.addColorStop(i/2,color))
    c.fillStyle=gradient;c.fillRect(0,0,w,height)
    const fw=Math.max(w,h*(m?1.1:2.5))
    const fy=fw*(m?.95:.399)
    c.drawImage(art.field,(w-fw)*.56,h-fy,fw,fy)
    const edge=c.createLinearGradient(0,h-78,0,h+5)
    edge.addColorStop(0,'#e9995000');edge.addColorStop(1,colors.soil[1])
    c.fillStyle=edge;c.fillRect(0,h-78,w,84)
    const earth=c.createLinearGradient(0,h,0,height)
    earth.addColorStop(0,colors.soil[1]);earth.addColorStop(1,colors.soil[2])
    c.fillStyle=earth;c.fillRect(0,h,w,height-h)
    for(let i=0;i<(m?230:500);i++){
      const x=w*(.5+.5*Math.sin(i*39.43)),y=h-30+(height-h+30)*(.5+.5*Math.cos(i*1.572))
      box(c,i%3?'#ffdb9342':'#46213244',x,y,1+i%7,.55+i%2)
    }
    for(const side of [-1,1]){
      const end=side<0?0:w
      for(let i=0;i<55;i++){
        const d=(i*47%55)/55
        const extent=(m?48:163)*(gate?1.13:1)
        const x=end-side*(extent*d-24),y=h+92-78*d+Math.sin(i*17)*24
        corn(x,y,(m?.65:1)+.13*Math.cos(i),i)
      }
    }
    sunlight(c,w,height,colors)
  }
  function windowAt(x:number,y:number,k:number,mode:'basket'|'draw'|'book'|'old',angle=0,entries?:Parameters<typeof ledger>[2]){
    spot(x,y,k,()=>{
      path(c,'#361e394b','M194 90L-43 148L-405 144L-189 58Z')
      booth(c)
      if(mode==='basket'){
        for(const side of [-1,1])spot(side*109,0,1,()=>{
          for(let i=-2;i<=2;i++)flag(c,side<0?'old':'new',i*18-5,-90-8*Math.cos(i*3),.87,i*.12)
          path(c,'#713226','M-58 -42H58L43 5H-43Z')
          for(let i=0;i<5;i++)line(c,i%2?'#e49030':'#ffcb67',5,-55+i*3,-39+i*9,55-i*3,-39+i*9)
          for(let i=-2;i<=2;i++)line(c,'#a95926',5,20*i,-42,16*i,1)
        })
      }else{
        spot(-97,-2,1,()=>drum(c,angle))
        spot(90,-1,.83,()=>{c.scale(1,.68);ledger(c,-1,entries)})
        if(mode==='old')for(let i=0;i<4;i++)flag(c,'old',-29+16*i,-82+i*5,.8,i*.11)
      }
    })
  }
  function straw(x:number,y:number,k:number,i:number){
    spot(x,y,k,()=>{
      c.drawImage(art.ears,i%8*122,246,122,246,-32,-102,64,108)
      path(c,'#93412991','M-5 2L-62 13L-12 8L-47 29L-36 25L5 4Z')
      path(c,i%2?'#ffdc84':'#ffb737','M-2 1L52 2L-1 -4L-2 -13L-6 -5L-8 -16L-7 2Z')
      path(c,i%3?'#fff19f':'#cd6724','M9 0Q25 -14 31 -19Q25 -15 13 1Q33 20 41 13Q24 12 9 0Z')
    },Math.sin(i*25.4)*1.3+.7)
  }
  // Follow her glance from the exit to the actual entrance on the wide
  // view. The close shot picks up at the same roof in the evening light.
  function flyToGate(progress:number){
    if(progress<=0||progress>=1)return
    const plan=projection(m),gate=plan.project(-39,0)
    const u=ramp(.12,.94,progress)
    const scale=Math.max(w/plan.w,height/plan.h)*(1+.94*u)
    const x=Math.max(w-plan.w*scale,Math.min(0,w/2-(plan.w*.55*(1-u)+gate.x*u)*scale))
    const y=Math.max(height-plan.h*scale,Math.min(0,height*.4-(plan.h*.78*(1-u)+gate.y*u)*scale))
    c.save()
    c.globalAlpha=ramp(0,.24,progress)-ramp(.7,1,progress)
    c.drawImage(art.field,x,y,scale*plan.w,scale*plan.h)
    c.fillStyle='#46173844';c.fillRect(0,0,w,height)
    c.restore()
  }
  function foreground(){
    for(let i=0;i<14;i++){
      const x=(i%2?w:0)+(i%2?-1:1)*(m?3.4:11)*(i-2)
      corn(x,555+i*8,(m?.81:1.16)+.26*Math.sin(i*6),i)
    }
  }
  return {c,m,w,t,put,beat,spot,person,host,corn,field,windowAt,straw,foreground,flyToGate}
}

export function reach(c:Brush,x:number,y:number,tx:number,ty:number,k:number){
  const ex=x+(tx-x)*.49,ey=y+(ty-y)*.55+24*k
  c.save();c.lineCap='round'
  line(c,'#382033',37*k,x,y,ex,ey,tx,ty)
  line(c,'#d7a276',31*k,x,y,ex,ey,tx,ty)
  line(c,'#ffe4ad',8*k,x,y-9*k,ex,ey-8*k,tx,ty-10*k)
  const angle=Math.atan2(ty-ey,tx-ex)
  at(c,tx,ty,k,()=>{
    box(c,'#98533b',-22,-16,13,32)
    for(let j=0;j<4;j++)box(c,'#efbf89',-21+3*j,-15,1.7,30)
  },angle)
  dot(c,'#f9a262',tx,ty,16*k,14*k)
  line(c,'#ffcc81',6*k,tx-9*k,ty-6*k,tx+4*k,ty-8*k)
  c.restore()
}
