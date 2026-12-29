// Run after day.js, and after changing any beat composition.
import { sharp,paint } from './brush.js'
import { picture } from '../picture.ts'

const dir=name=>new URL('../day/'+name+'.webp',import.meta.url).pathname
const cache=new Map()
async function bitmap(name){
  if(!cache.has(name)){
    const buf=await sharp(dir(name)).png().toBuffer()
    cache.set(name,'data:image/png;base64,'+buf.toString('base64'))
  }
  return cache.get(name)
}
for(const [kind,scene] of Object.entries(picture)){
  for(let i=0;i<5;i++)for(const s of [false,true]){
    const w=s?780:1500,h=s?1040:640
    let body=''
    for(const item of scene(i,1,s).art){
      if('d' in item){
        body+='<path transform="scale('+w/100+' '+h/100+')" d="'+item.d+'" opacity="'+item.alpha+'" fill="'+item.fill+'"/>'
      }else{
        const {name,x,y,angle,alpha}=item,a=item.w*w/100,b=item.h*h/100
        body+='<image href="'+await bitmap(name)+'" transform="translate('+x*w/100+' '+y*h/100+') rotate('+angle+')" opacity="'+alpha+'" preserveAspectRatio="none" x="'+(-a/2)+'" y="'+(-b/2)+'" width="'+a+'" height="'+b+'"/>'
      }
    }
    await paint('',body,0,0,w,h).webp({quality:89}).toFile(dir('still-'+(s?'m-':'')+kind+i))
  }
}
