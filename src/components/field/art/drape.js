// Measurements in the same coordinates as the standing envelope.
// A folded bundle extends away from the fan along the ground. The bottom
// panels take air first. The crown lags, then swings past the mouth.
const poses = [
 // time, crown x/y, throat x/y, width, throat radius/depth, slack, droop
 [0,     17,786,  51,814, .27, 29,  4, .99,  4],
 [.07,   17,786,  51,814, .27, 29,  4, .99,  4],
 [.12,   -6,779,  84,814, .45, 39,  6,   1,  4],
 [.18,  -66,745, 102,814, .75, 52, 10,   1,  8],
 [.24,  -85,685, 102,809, .93, 55, 18, .98, 14],
 [.33,  -89,608, 102,780, .96, 60, 41, .88, 25],
 [.46, -114,459,  94,750, .94, 66, 50, .65, 52],
 [.57, -117,272,  70,700, .96, 60, 42, .39, 57],
 [.72,  -78, 92,  22,634,   1, 52, 20, .16, 28],
 [.86,   11, 21,   0,614,   1, 52, 10, .07,  5],
 [1,      0,  0,   0,602,   1, 52,8.7,   0,  0],
]

export function drape(time){
 const i=poses.findIndex(row=>row[0]>time)
 const b=i<0?poses.length-1:i
 const left=poses[b-1], right=poses[b]
 const t=(time-left[0])/(right[0]-left[0])
 const [,cx,cy,x,y,width,r,depth,slack,drop]=left.map((v,j)=>v+(right[j]-v)*t)
 return {cx,cy,x,y,width,r,depth,slack,drop}
}
