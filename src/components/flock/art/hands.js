import {figure} from './figure.js'
import {g,path,line,oval,trans} from './brush.js'
import {drawings} from './poses.js'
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
const tiles=[...Array.from({length:10},(_,j)=>poses['tap'+j]),helper,poses.halt14]
const svg=tiles.map(({figure,shadow,contact},j)=>g(trans(80+j*330,165),g('opacity=".43"',shadow+contact)+figure)).join('')
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${330*tiles.length}" height="235">${svg}</svg>`)).webp({quality:90}).toFile(file('hands.webp'))
