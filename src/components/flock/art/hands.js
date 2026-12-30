import {figure} from './figure.js'
import {g,path,line,oval,trans} from './brush.js'
import {drawings} from './poses.js'
import {personFrame} from '../farm/camera.ts'
import {createRequire} from 'node:module'
import {file} from './canvas.js'
const require=createRequire(import.meta.url)
const sharp=require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
const poses=drawings()
const helper=figure(6,1,({head,arm,torso,neck,footShadow})=>{
  const legs=[-1,1].map(s=>{
    footShadow([9*s,-61],[10*s,-34],[s*13,-7],-1,0)
    return g(trans(12*s,0),path('M-11 -64H10L7 -29H-8Z','#34344a')+
      path('M-9 -35H9L7 1L4 6H-16Q-21 -2 -8 -7Z','#182d32')+
      line('M-6 -31L-5 -6L-13 0','#638575',3)+line('M-10 -35H9','#ffd173',4))
  }).join('')
  return legs+torso(0,-111,-4,'',false,53,1.15)+neck(0,-112)+head(-5,-126,-1,-14,0)+
    path('M-21 -134Q-12 -155 6 -140L12 -128L-17 -131L-31 -132L-32 -135Z','#922342')+
    path('M-21 -134Q-12 -150 -2 -141L-9 -135L-22 -131L-34 -134Z','#fa5362')+
    arm([-15,-101],[-25,-74],[-32,-94],126)+arm([14,-102],[19,-76],[-16,-88],100)+
    path('M-39 -103L-18 -99L-19 -85L-37 -89Z','#142233')+line('M-36 -100L-20 -97','#fffac8',3)
})
// Counting, stunned silence and a walk in oilskins. Match the hat and
// boots of the phone poses and keep the feet on the same baseline.
function reaction(mode,t){
  const coat=mode==='torch',counting=mode==='count',phase=2*Math.PI*t
  const drop=mode==='stare'?t:1
  const dip=coat?3*Math.sin(2*phase):0
  const facing=coat||mode==='yard'?1:-1
  return figure(4,0,({head,neck,torso,arm,footShadow})=>{
    let legs=''
    for(const d of [-1,1]){
      const swing=coat?d*Math.cos(phase):0,step=coat?Math.max(0,d*Math.sin(phase)):0
      const hip=[d*9,-60+dip],knee=[d*13+12*swing,-32-8*step],ankle=[d*14+21*swing,-7-13*step+7*swing]
      footShadow(hip,knee,ankle,facing,0)
      const leg='M'+hip+'L'+knee+'L'+ankle
      legs+=line(leg,'#243044',20)+line(leg,'#465765',14)+line(leg,'#687f7e',4)+
        g(trans(...ankle,facing,1),path('M-8 -13H7L9 -4Q24 1 18 7H-8Z','#362932')+
        line('M-8 -9H7L9 -3L16 0','#915f42',3)+line('M-8 7H18','#201f26',3))
    }
    const cap=g(trans(5*facing,-136+dip),oval(0,1,30,8,'#694033')+
      oval(0,-2,30,7,'#efc17c')+path('M-17 -4L-12 -17Q1 -21 12 -16L17 -4Z','#c59251')+
      oval(0,-16,12,2.8,'#ffde91')+line('M-15 -6Q0 -2 15 -6','#58343a',4))
    const body=torso(0,-113+dip,0,'',false,53,1.08)+(coat?
      path('M-20 -104Q-23 -118 0 -113L19 -106L33 -40Q0 -27 -29 -39Z','#b87020')+
      path('M-22 -103L-1 -111L5 -36L-29 -39Z','#ffc743')+
      line('M-15 -106L1 -88L16 -106M-24 -51L27 -53','#fff5b9',4):
      path('M-19 -105L-11 -109L-7 -87H7L12 -110L17 -106L12 -85L20 -61L-14 -57L-17 -83Z','#314456')+
      line('M-8 -81H8','#dcb977',2))
    const face=neck(0,-112+dip)+head(5*facing,-125+dip,facing,coat?7:-19*(1-drop),4,false,true)+cap
    if(coat){
      const torch=arm([-16,-98],[-26,-75],[-32,-54+14*Math.cos(phase)],-10)+
        line('M19 -100L32 -75L40 -84','#e09729',17)+line('M15 -104L27 -77L37 -85','#ffcf4c',6)+
        path('M31 -91L53 -85L63 -89L70 -72L58 -67L50 -75L29 -78Z','#162638')+
        oval(39,-82,7,6,'#f2ad76')+oval(63,-77,7,9,'#fff6a1')
      return legs+body+face+torch
    }
    const phone=[-40+12*drop,-99+54*drop]
    const device=g(trans(...phone),g('transform="rotate('+(drop*151)+')"',
      path('M-11 -16L4 -18L7 5L-8 7Z','#182639')+path('M-8 -13L2 -14L4 2L-6 4Z','#a6e1e4')))
    const point=counting?arm([15,-101],[-14,-83],[-44,-93-17*t],95)+
      line('M-46 '+(-95-17*t)+'l-13 '+(-4-8*t),'#ffc593',4):arm([16,-101],[24,-75],[26,-48],0)
    return legs+body+face+arm([-15,-101],[-28,-76],phone,160*(1-drop))+device+point
  })
}
const sequence=(mode,n)=>Array.from({length:n},(_,i)=>reaction(mode,i/(n-1)))
const tiles=[...Array.from({length:personFrame.helper},(_,j)=>poses['tap'+j]),helper,
  ...sequence('count',personFrame.yard-personFrame.count),reaction('yard',1),
  ...sequence('stare',personFrame.down-personFrame.stare+1),...sequence('torch',13)]
const svg=tiles.map(({figure,shadow,contact},j)=>g(trans(80+j*330,165),g('opacity=".43"',shadow+contact)+figure)).join('')
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${330*tiles.length}" height="235">${svg}</svg>`)).webp({quality:90}).toFile(file('hands.webp'))
