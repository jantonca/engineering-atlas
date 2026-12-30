import type {Point} from '../field.ts'

export const world = {width:84,height:56}
export const angle = .19
const u=Math.cos(angle), v=Math.sin(angle)
export function project(x:number,y:number,z=0):Point {
  return [u*x+v*y,.62*(u*y-v*x)-.785*z]
}
export const barn:Point=[-7.9,-2.6], box:Point=[-5.55,-2.6]
export const breach:Point=[6.6,10]
export const crossings=[
  {x:-13,y:2,gap:2.6,heading:-Math.PI/2},
  {x:0,y:-9,gap:3.9,heading:Math.PI},
  {x:13,y:2,gap:2.5,heading:Math.PI/2},
  {x:0,y:10,gap:2.6,heading:0}
]
export const far={...crossings[1],y:-15}
export const wires:Point[][]=[
  [box,[-4.9,-2.6],[-4,-9],[-13,-9],[-13,4.6]],
  [box,[-4.9,-2.6],[-4,-9],[-3.9,-9]],
  [box,[-4.9,-2.6],[-4,-9],[13,-9],[13,-.5]],
  [box,[-4.9,-2.6],[-4,-9],[13,-9],[13,10],[2.6,10]]
]
