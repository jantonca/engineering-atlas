import {ramp} from './maze.ts'
import {sprite,shadow,keeper,type Tiles} from './walkers.ts'
import {at,box,dot,flag,path,line,booth,drum,ledger,type Brush} from './timber.ts'
import {light,sunlight} from './light.ts'
import type {Flag} from './season.ts'

export type Art={chalk?:Record<string,ImageBitmap>;props?:{image:ImageBitmap;banks?:ImageBitmap;tiles:Tiles};ears:ImageBitmap;cast:ImageBitmap;extra:ImageBitmap;field:ImageBitmap;tiles:Tiles;poses:Tiles}
export const height=510
export const width=(phone:boolean)=>phone?390:1100
const roles:Record<string,string>={
  mum:'mum00',dad:'dad11',elder:'elder10',friend:'friend01',teen:'teen11',kid:'kid00',
  student:'student11',boy:'boy00',scout:'scout11',teacher:'teacher11',junior:'junior00'
}
export type Stage=ReturnType<typeof stage>
type Action={map?:Flag;walk?:number;yaw?:number;look?:number;leaves?:boolean;lean?:number;wave?:number;aim?:number;raised?:number;noShadow?:boolean}
export function stage(c:Brush,art:Art,m:boolean,t:number,extraX=0,extraY=0,w=width(m)){
  const put=sprite(c,art.cast,art.tiles),pose=sprite(c,art.extra,art.poses)
  const prop=art.props?sprite(c,art.props.image,art.props.tiles):pose
  const left=-extraX,right=w+extraX,top=-extraY,bottom=height+extraY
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
      }else if(f>=0&&!leaves&&art.poses[role+'walk0'])pose(role+'walk'+Math.round(f*8)%8)
      else if(role==='mum'&&f<0)pose('mumlook'+Math.round(look*6))
      else if(!base)pose(role+'w'+(f<0?8:Math.round(f*8)%8))
      else if(wave)put(base+'a'+Math.round(wave*3))
      else if(f<0&&art.poses[role+'t3']&&role!=='dad'&&role!=='mum')pose(role+'t3')
      else if(f>=0)put(base+(leaves?'h':'w')+Math.round(f*12)%12)
      else put(base+'s'+(['dad','mum','scout'].includes(role)?Math.round(look*6):0))
    },lean)
  }
  function host(x:number,y:number,k:number,look=0,check=0,click=0,joy=0){
    const portrait:typeof put=(key,...args)=>{
      if(key==='smile'&&joy>.5)pose('pleased',...args)
      else put(key,...args)
    }
    spot(x,y,k,()=>keeper(c,portrait,{look,check,drop:0,raise:1,joy,click},t*3))
  }
  function act(key:string,x:number,y:number,k:number){
    spot(x,y,k,()=>{
      dot(c,'#2e1a3866',-61,0,124,11)
      dot(c,'#21152980',2,-3,71,11)
      const chalk=art.chalk?.[key]
      if(chalk){
        const [,,w,h,dx,dy,density]=art.poses[key]
        c.drawImage(chalk,dx,dy,w/density,h/density)
      }else pose(key)
    })
  }
  function corn(x:number,y:number,k:number,i:number,tilt=0){
    spot(x,y,k*(.92+.09*Math.sin(i*81)),()=>c.drawImage(art.ears,Math.abs(i%8)*122,0,122,246,-36,-150,72,154),tilt+.18*Math.cos(i*35)+.018*wind)
  }
  function field(time:keyof typeof light,h:number,gate=false){
    const colors=light[time]
    const gradient=c.createLinearGradient(0,0,0,height)
    colors.soil.forEach((color,i)=>gradient.addColorStop(i/2,color))
    const full=right-left
    c.fillStyle=gradient;c.fillRect(left,top,full,bottom-top)
    const fw=Math.max(full,(h-top)*(m?1.1:2.52))
    const fy=fw*(m?.95:.399)
    c.drawImage(art.field,left+(full-fw)*.56,h-fy,fw,fy)
    const edge=c.createLinearGradient(0,h-78,0,h+5)
    edge.addColorStop(0,'#e9995000');edge.addColorStop(1,colors.soil[1])
    c.fillStyle=edge;c.fillRect(left,h-78,full,84)
    const earth=c.createLinearGradient(0,h,0,bottom)
    earth.addColorStop(0,colors.soil[1]);earth.addColorStop(1,colors.soil[2])
    c.fillStyle=earth;c.fillRect(left,h,full,bottom-h)
    for(let i=0;i<(m?230:500);i++){
      const x=left+full*(.5+.5*Math.sin(i*39.43)),y=h-30+(bottom-h+30)*(.5+.5*Math.cos(i*1.572))
      box(c,i%3?'#ffdb9342':'#46213244',x,y,1+i%7,.55+i%2)
    }
    for(const side of [-1,1]){
      const end=side<0?left:right
      for(let i=0;i<55+extraX/3;i++){
        const d=(i*.6773)%1
        const extent=extraX+(m?48:163)*(gate?1.13:1)
        const x=end-side*(extent*d-24),y=h+92-78*d+Math.sin(i*17)*24
        corn(x,y,(m?.65:1)+.13*Math.cos(i),i)
      }
    }
    spot(left,top,1,()=>sunlight(c,full,bottom-top,colors))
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
        if(mode!=='book')spot(90,-1,.83,()=>{c.scale(1,.68);ledger(c,-1,entries)})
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
  function foreground(){
    for(let i=0;i<14;i++){
      const x=(i%2?right:left)+(i%2?-1:1)*(m?3.4:11)*(i-2)
      corn(x,bottom+45+i*8,(m?.81:1.16)+.26*Math.sin(i*6),i)
    }
  }
  return {c,m,w,t,put,pose,prop,beat,spot,person,host,corn,field,windowAt,straw,foreground,act,left,right,top,bottom,art}
}
