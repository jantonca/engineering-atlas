// Render only the foreground fringes along our ten short walks, so the
// moving visitors can pass behind the same corn as in the opening.
import {createCanvas} from './node.js'
import {prepare} from '../field.ts'
import {projection} from '../maze.ts'
import {routes,trail} from '../rollout.ts'

export function banks(m,add){
  const {w}=projection(m)
  const layers=[]
  let sheet
  for(const part of prepare(m,'noon')){
    if(part.sheet)sheet=part.sheet
    if(part.row)layers.push(part.row)
    if(part.live)layers.push(...part.live.filter(p=>!p.wind))
  }
  layers.sort((a,b)=>a.y-b.y)
  for(const [i] of routes(m).entries()){
    const a=trail(m,i,0),b=trail(m,i,1),mid=trail(m,i,.5)
    const x=Math.floor(Math.min(a.x,b.x)-94),y=Math.floor(Math.min(a.y,b.y)-112)
    const width=Math.ceil(Math.abs(b.x-a.x)+182),height=Math.ceil(Math.abs(b.y-a.y)+138)
    const cv=createCanvas(width,height),c=cv.getContext('2d')
    for(const p of layers){
      if(p.y<mid.y+65*mid.s||p.y>y+height+220)continue
      if(p.img){
        c.setTransform(1,0,0,1,-x,-y)
        c.drawImage(p.img,0,p.top,w,p.img.height/p.scale)
      }else if(p.x>x-52&&p.x<x+width+52){
        c.setTransform(p.fat,0,-p.tilt*p.size,p.size,p.x-x,p.y-y)
        c.drawImage(sheet,p.bx,p.by,122,246,-28,-114,56,118)
      }
    }
    // The plate and the loose leaves take slightly different light.
    // Feather the outside margin only, well clear of the walking figures.
    c.resetTransform()
    c.globalCompositeOperation='destination-in'
    for(const [u,v] of [[width,0],[0,height]]){
      const fade=c.createLinearGradient(0,0,u,v)
      fade.addColorStop(0,'#0000');fade.addColorStop(.19,'#000')
      fade.addColorStop(.88,'#000');fade.addColorStop(1,'#0000')
      c.fillStyle=fade;c.fillRect(0,0,width,height)
    }
    add('bank'+Number(m)+'-'+i,'<image x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" href="'+cv.toDataURL('image/png')+'"/>',.85,x,y,width,height)
  }
}
