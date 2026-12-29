import {project} from './map.ts'

// In projected metres. Houses sit on the bends of three winding lanes.
export const farms=[
  [-88,-33,.84],[-38,-39,.75],[4,-26,.71],[45,-38,.96],[91,-32,.83],
  [-101,-7,1.03],[-56,-17,.79],[-16,-4,1],[35,-11,.78],[74,-9,.88],[111,-14,.71],
  [-81,17,1],[-27,13,.86],[15,17,.84],[61,11,.93],[110,15,.8],
  [-97,39,.87],[-48,36,1],[3,39,.89],[78,36,.97]
]
export const valley={w:320,h:146}
export const tilt=(id:number)=>.205*Math.sin(3.98*id+.42)
export function local(id:number,x:number,y:number,z=0){
  const [u,v,k]=farms[id], [a,b]=project(x,y,z)
  const c=Math.cos(tilt(id)),s=Math.sin(tilt(id))
  return [u+k*(a*c-b*s),v+k*(b*c+a*s)] as const
}
