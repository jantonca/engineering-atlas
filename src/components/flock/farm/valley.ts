import {project} from './map.ts'

// Projected metres. The first farm lines up exactly with the close view.
export const firstFarm=5
export const farms=[
  [-111,-31,.79],[-49,-32,.87],[6,-41,.77],[49,-30,.89],[101,-39,.83],
  [-91,-7,1],[-26,-14,.75],[5,1,.88],[35,-7,.8],[78,-15,.79],[117,-5,.73],
  [-106,19,.85],[-57,10,1],[29,21,.86],[68,9,.89],[111,25,.92],
  [-77,36,.86],[-31,31,.82],[8,41,.82],[78,38,.92]
]
export const valley={w:320,h:186}
export const tilt=(id:number)=>id===firstFarm?0:.255*Math.sin(3.98*id+.42)
export function local(id:number,x:number,y:number,z=0){
  const [u,v,k]=farms[id], [a,b]=project(x,y,z)
  const c=Math.cos(tilt(id)),s=Math.sin(tilt(id))
  return [u+k*(a*c-b*s),v+k*(b*c+a*s)] as const
}
