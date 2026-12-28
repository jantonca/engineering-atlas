import {render,sharp} from './brush.js'

export async function pack(tiles,plan,name,quality){
 let left=2,top=2,height=0
 const parts=[]
 for(const {key,body,x,y,w,h,k} of tiles.sort((a,b)=>b.h*b.k-a.h*a.k)){
   const width=Math.round(w*k), tall=Math.round(h*k)
   if(left+width>2046){left=2;top=height}
   plan[key]=[left,top,width,tall,x,y,w,h]
   const input=await render(body,x,y,w,h,k).png().toBuffer()
   parts.push({input,left,top})
   left+=width+4
   height=Math.max(height,top+tall+4)
 }
 await sharp({create:{width:2048,height,channels:4,background:'#0000'}}).composite(parts)
   .webp({quality,alphaQuality:75,effort:5}).toFile(new URL('../plates/'+name+'.webp',import.meta.url).pathname)
}
