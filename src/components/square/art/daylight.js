import {rng,move,group,line,path,oval} from './brush.js'
import {rings} from './weather.js'
export const ink='#0d1d2c', frost='#edffff'
export const rect=(x,y,w,h,c,a=1,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${a}"/>`
export const shift=(d,x,y,s=1,ang=0)=>group(d,move(x,y,s,ang))
export const blur=(d,f='soft')=>group(d,'',`filter="url(#${f})"`)
export const linear=(id,colors,x=0,y=1)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${colors.map(([c,at,a=1])=>`<stop offset="${at}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`
export const sky=`<defs>
 <radialGradient id="pool"><stop stop-color="#f9ffff"/><stop offset=".47" stop-color="#d5fafa" stop-opacity=".54"/><stop offset="1" stop-color="#c2eafa" stop-opacity="0"/></radialGradient>
 <radialGradient id="shadow"><stop stop-color="#081a2b" stop-opacity=".9"/><stop offset="1" stop-color="#0b2437" stop-opacity="0"/></radialGradient>
 <radialGradient id="rimLight"><stop stop-color="#fafef4"/><stop offset=".22" stop-color="#eff6e3" stop-opacity=".64"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>`
export const light=(x,y,w,h,a)=>oval(x,y,w,h,'url(#pool)',a)
export const shade=(x,y,w,h,a)=>oval(x,y,w,h,'url(#shadow)',a)
export const text=(x,y,t,size,c,weight=600)=>`<text x="${x}" y="${y}" fill="${c}" font-family="Helvetica Neue,Arial,sans-serif" text-anchor="middle" font-weight="${weight}" font-size="${size}">${t}</text>`
export function ripples(w,h,k=1){
 let d='',r=rings()
 for(let y=0;y<h;y+=256*k)for(let x=0;x<w;x+=512*k)d+=shift(r,x,y,k)
 return d
}
export const opacity=(d,a)=>group(d,'',`opacity="${a}"`)
export function shine(x,y,w,h,seed,n=200){
  const r=rng(seed)
  let d=''
  for(let j=0;j<n;j++){
    const t=r(-1,1),s=1-t*t,u=r(-1,1)*s,xx=x+u*w,yy=y+t*h,a=s*(1-Math.abs(u))
    d+=line('M'+xx+' '+yy+'l'+(r(1,w*.41))+' '+r(-2,1),j%4===0?'#183248':'#f4ffff',r(.45,3),a*r(.16,.85))
  }
  return d
}
