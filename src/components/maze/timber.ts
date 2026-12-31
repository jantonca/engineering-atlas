import {register,places,type Flag} from './season.ts'

export type Brush=CanvasRenderingContext2D
const dark='#381e29',honey='#ffcf79',cream='#ffedb7'
export function at(c:Brush,x:number,y:number,k:number,draw:()=>void,r=0){
  c.save();c.translate(x,y);c.scale(k,k);if(r)c.rotate(r);draw();c.restore()
}
export function path(c:Brush,fill:string,d:string){
  c.fillStyle=fill;c.fill(new Path2D(d))
}
export function box(c:Brush,color:string,x:number,y:number,w:number,h:number){
  c.fillStyle=color;c.fillRect(x,y,w,h)
}
export function dot(c:Brush,color:string,x:number,y:number,a:number,b=a){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()
}
export function line(c:Brush,color:string,w:number,...points:number[]){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.stroke()
}
export function plank(c:Brush,x:number,y:number,w:number,h:number){
  box(c,dark,x,y,w,h)
  box(c,'#994724',x,y,w,h*.77)
  box(c,'#da8439',x,y,w,h*.39)
  box(c,honey,x,y,w,h*.1)
  for(let i=0;i<w/39;i++){
    const a=x+13+i*38,b=y+h*(.23+.44*Math.abs(Math.sin(x+i*14)))
    line(c,i%3?'#441b234f':'#ffd68075',.86,a,b,Math.min(x+w-2,a+22+i%5*6),b+.5)
  }
  for(const u of [x+7,x+w-7]){
    dot(c,dark,u,y+h*.44,2.5);dot(c,'#edb363',u+.6,y+h*.44-.6,1.25)
  }
}
export function flag(c:Brush,kind:Flag,x:number,y:number,k:number,r=0){
  at(c,x,y,k,()=>{
    const fresh=kind==='new'
    box(c,dark,-2,-4,4,96);box(c,honey,0,-4,1.4,94)
    dot(c,cream,0,-3,2.7)
    path(c,fresh?'#05545d':'#42162e',fresh?'M0 0Q14 -4 48 1L33 15L49 28Q23 24 0 28Z':'M0 0L51 16L0 29Z')
    path(c,fresh?'#18c4b1':'#ab154d',fresh?'M0 0Q14 -4 48 1L31 13L47 25Q23 20 0 25Z':'M0 0L48 15L0 26Z')
    path(c,fresh?'#b6f9d1':'#f5656d',fresh?'M0 0Q14 -4 48 1L43 4Q12 1 0 4Z':'M0 0L44 14L0 4Z')
  },r)
}
// Origin at the middle of the counter.
export function booth(c:Brush){
  for(const x of [-202,182]){
    box(c,dark,x,-164,20,255)
    box(c,'#994428',x+6,-164,14,254)
    box(c,honey,x+17,-164,3,253)
    for(const y of [-78,65]){
      box(c,dark,x-2,y,24,12);line(c,'#c19267',1,x-1,y+1,x+21,y+1);dot(c,honey,x+13,y+6,1.8)
    }
    line(c,'#783326',13,x+10,-78,x+(x<0?59:-39),-137)
  }
  at(c,0,-142,1,()=>{
    path(c,'#9e3821','M-232 0L-177 -67H181L232 0Z')
    path(c,'#ea7532','M-232 0L-177 -67H181L232 0L161 -45H-159L-211 0Z')
    for(let i=-8;i<=8;i++)line(c,'#802a24',3,i*20,-59,i*26,0)
    path(c,'#37172bb0','M-197 5H204V35L-199 28Z')
    plank(c,-235,-6,470,28)
    for(let i=-6;i<7;i++){
      dot(c,'#461e26',i*31,9,3)
      dot(c,cream,i*31+1,8,2)
    }
    for(const x of [-183,197])at(c,x,9,1,()=>{
      line(c,dark,2,0,0,3,19)
      for(let i=0;i<2;i++)at(c,3,15,.82,()=>{
        path(c,'#ffb628','M0 0Q-14 21 -1 40Q14 20 0 0Z')
        for(let j=0;j<6;j++)dot(c,honey,2,j*4+8,1.58)
        path(c,'#d37a19','M0 0L-15 -4L-5 17L0 9L8 18L12 -5Z')
      },i?.39:-.53)
    })
    line(c,honey,6,-179,-67,182,-67)
  },-.074)
  for(let i=0;i<4;i++)plank(c,-192,7+i*20,385,22)
  path(c,'#f9b959','M-216 7L-171 -30H180L219 7Z')
  plank(c,-216,7,435,17)
}
export function drum(c:Brush,angle:number){
  plank(c,-69,-9,153,12)
  line(c,dark,9,-55,-8,-42,-54,42,-54,59,-6)
  dot(c,'#5826356e',-21,-9,72,9)
  dot(c,dark,-43,-55,28,41)
  dot(c,honey,-41,-55,28,41)
  path(c,'#934427','M-44 -94H28V-16H-44Q-83 -53 -44 -94')
  for(let i=0;i<7;i++){
    const a=angle+i*Math.PI*2/7
    if(Math.cos(a)<0)continue
    const y=-55+35*Math.sin(a)
    box(c,'#581c25',-48,y-5,73,10)
    box(c,honey,-47,y,73,3)
    box(c,i%2?'#1dc8ae':'#ce3561',-38+i*6,y-4,16,5)
  }
  for(const [radius,color] of [[43,dark],[40,honey],[36,'#894527'],[31,'#3c2331']] as const)dot(c,color,25,-55,radius*.81,radius)
  at(c,25,-55,1,()=>{
    for(let i=0;i<7;i++)at(c,0,0,1,()=>{
      box(c,i%2?'#28cbb8':'#be245b',-4,-27,10,13)
      line(c,honey,2,0,-35,0,0)
    },i*6.28/7)
  },angle)
  for(let i=0;i<12;i++)dot(c,'#73351c',25+30*Math.sin(i*.524),-55+38*Math.cos(i*.524),1.45)
  at(c,25,-55,1,()=>{
    c.scale(.68,.68);c.translate(-25,55)
  line(c,dark,8,26,-54,66,-37,85,-37)
  line(c,honey,2,26,-58,67,-41)
  dot(c,'#BB4525',83,-37,11,8)
  dot(c,'#ff9060',85,-40,6,2)
  },angle)
  dot(c,honey,25,-55,6)
}
export function ledger(c:Brush,selected=-1,entries:readonly {id:number;flag:Flag}[]=register){
  dot(c,'#46202c75',-13,50,104,20)
  box(c,dark,-92,-59,184,123);box(c,'#a63524',-89,-57,178,117)
  path(c,'#b72337','M-1 28L16 49L19 78L26 70L33 75L27 44Z')
  for(let i=0;i<2;i++){
    const x=-84+84*i
    box(c,'#c17b40',x,-51,84,110)
    box(c,'#ffedbd',x,-54,83,108)
    line(c,'#d6a261',1,x+2,-49,x+2,47)
    path(c,'#ae6a3c5e',i?'M0 -54L13 -54L7 54H0Z':'M0 -54L-9 -54L-16 54H0Z')
    path(c,cream,'M-84 -53Q-50 -66 0 -54Q53 -67 84 -53H0Z')
    box(c,'#ffd18c',x,54,83,2)
    line(c,'#a57752',1,x+29,-53,x+29,53)
    for(let j=0;j<4;j++){
      const n=i*4+j,y=-50+j*26
      if(selected===n)box(c,'#ffc853',x+3,y,78,25)
      if(selected<0){
        // Small-scale shorthand for the numbered entries.
        const number=entries[n].id
        for(const [j,digit] of String(number).padStart(2,'0').split('').entries()){
          const u=x+9+j*8,v=y+8
          const segments=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'][+digit]
          const corners=[[0,0,4,0],[4,0,4,5],[4,5,4,10],[0,10,4,10],[0,5,0,10],[0,0,0,5],[0,5,4,5]]
          corners.forEach(([a,b,d,e],s)=>{if(segments[s]==='1')line(c,dark,1.6,u+a,v+b,u+d,v+e)})
        }
      }
      line(c,'#ae896a',.9,x+4,y+25,x+80,y+25)
      c.save();c.beginPath();c.rect(x+37,y,37,22);c.clip();flag(c,entries[n].flag,x+42,y+5,.55);c.restore()
    }
  }
}
export function board(c:Brush,rows=3){
  for(const x of [-137,113])box(c,dark,x,-42,23,208)
  box(c,'#30202a',-178,-107,356,218)
  box(c,'#193331',-166,-97,332,193)
  for(const y of [-106,88])plank(c,-184,y,368,24)
  for(let i=0;i<75;i++){
    const x=Math.sin(77*i)*136,y=Math.cos(i*13)*81
    line(c,'#fff2bf08',2+i%4,x,y,x+28,y-6)
  }
  for(const x of [-163,151]){
    box(c,'#763221',x,-84,12,172);box(c,'#d89044',x,-84,3,172)
    for(const y of [-93,99])dot(c,honey,x+6,y,3)
  }
  box(c,'#291b2c',76,83,33,6);box(c,cream,77,81,32,5)
  for(const y of rows===4?[-39,0,39]:[-32,27])line(c,'#fff3bf44',1,-145,y,145,y)
}
// The same mortised rail, seen first from the end and then in full.
export function rail(c:Brush,step:number,y:number,row:{flag:Flag;back:boolean}[],size:number,filled?:boolean[]){
  const h=Math.min(36,step*.94)
  const width=step*places
  plank(c,-5,y,width+10,h)
  for(let i=0;i<places;i++){
    const x=(i+.5)*step
    const full=filled?filled[i]:row[i].back
    const r=full?h*.18:h*.4
    dot(c,'#ffdf88',x,y+h*.24,r*1.14,.64*r)
    dot(c,'#271327',x,y+h*.2,r,.56*r)
    if(full){
      c.save()
      c.translate(x,y+h*.2)
      c.scale(Math.min(1,step/size/52),1)
      flag(c,row[i].flag,0,-92*size,size)
      c.restore()
    }
  }
}
