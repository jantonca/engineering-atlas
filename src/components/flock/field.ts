export type Point=[number,number]
export type Field=ReturnType<typeof field>

// Project metres from the centre of the gateway into the two painted views.
export function field(phone:boolean){
  const W=phone?780:1600,H=phone?1688:1000
  // Coordinates in metres on the pitch. Vertical correction keeps posts upright.
  const ox=W/2,oy=phone?810:500, tilt=.60, focal=phone?1530:1040, base=phone?62:78
  function floor(x:number,y:number){let k=base*(1+(y-oy)/focal);return [(x-ox)/k,(y-oy)/k/tilt]}
  let A=phone?floor(82,1072):floor(205,727),B=phone?floor(552,975):floor(1305,482)
  let a=Math.atan2(B[1]-A[1],B[0]-A[0]),u=Math.cos(a),v=Math.sin(a)
  let L=Math.hypot(A[0]-B[0],A[1]-B[1]), edge=phone?-14.8:-7.75, fence=edge-1.5
  function world(x:number,y:number):Point{let [p,q]=floor(x,y);return [(p-A[0])*u+(q-A[1])*v,(q-A[1])*u-(p-A[0])*v]}

  function P(x:number,y:number,z=0){let X=A[0]+u*x-v*y,Y=A[1]+v*x+u*y,k=base/(1-base*tilt*Y/focal)
    return [ox+k*X,oy+k*(tilt*Y-.8*z),k]}
  let hinge=phone?7.5:10.68,latch=hinge-(phone?4.46:3.94)
  const middle=(hinge+latch)/2, gap=hinge-middle
  const ground=(x:number,y:number,z?:number)=>P(x+middle,y+fence,z)
  function local(x:number,y:number):Point{const [p,q]=world(x,y);return [p-middle,q-fence]}

  const margin=phone?245:620
  // Same crop for the generator and the camera. The extra detail only
  // occupies the small part of the turf that fills the close-up.
  const detail=phone?{x:24,y:335,w:360,h:352,density:4}:{x:457,y:90,w:600,h:316,density:3}
  return {phone,W,H,margin,detail,P,world,L,edge,fence,hinge,latch,ground,local,gap,angle:-a}
}
