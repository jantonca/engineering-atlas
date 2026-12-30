import {surface} from './corn.ts'
export const light={
  morning:{soil:['#ffdb9d','#d79d60','#a36543'],sky:'#ffe9c572',sun:'#fffbc273',air:'#72518628',shadow:'#54334b61'},
  noon:{soil:['#ffe0a0','#d4944e','#bf7544'],sky:'#fee49b45',sun:'#fffaaa52',air:'#e88f1909',shadow:'#45294772'},
  dusk:{soil:['#d49053','#ae6039','#814536'],sky:'#ffbc8242',sun:'#ffd98751',air:'#2413354a',shadow:'#241d4291'}
}
export function wash(w:number,h:number,colors:typeof light.dusk){
  const q=surface(w,h)
  const sky=q.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,colors.sky)
  sky.addColorStop(.42,'#ed713000')
  sky.addColorStop(1,colors.air)
  const sun=q.createRadialGradient(w,0,0,w,0,h*.89)
  sun.addColorStop(0,colors.sun)
  sun.addColorStop(1,'#ffae4800')
  for(const gradient of [sky,sun]){
    q.fillStyle=gradient
    q.fillRect(0,0,w,h)
  }
  return q.canvas
}
