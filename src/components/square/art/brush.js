// SVG drawing primitives from the approved square. All random detail is seeded.

export const deg=Math.PI/180
export function rng(seed){
  return (lo=0,hi=1)=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return lo+(hi-lo)*seed/4294967296
  }
}
export const group=(contents,transform='',attr='')=>`<g transform="${transform}" ${attr}>${contents}</g>`
export const path=(d,fill,op=1)=>`<path d="${d}" fill="${fill}" opacity="${op}"/>`
export const oval=(x,y,w,h,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${a}"/>`
export const line=(d,c,w=1,a=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${a}"/>`
export const move=(x,y,s=1,a=0)=>`translate(${x} ${y}) scale(${s}) rotate(${a})`
export function splash(x,y,w,r){
 let jets=''
 for(let i=0;i<4;i++){
   let u=r(-3,3),v=r(1,5)
   jets+='M'+(x+u*w)+' '+y+'l'+(u*w*.45)+' '+(-v*w*.69)
 }
 return line(jets,'#fff',.98*w,.85)+oval(x,y,w*4,w*1.05,'#f1ffff',.7)+oval(x+3*w,y-4*w,.85*w,.97*w,'white',.85)
}
