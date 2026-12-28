import { writeFileSync } from 'node:fs'
import { render, sharp, g, at, oval, lamp, line, rect } from './brush.js'
import { seedHeads } from './valley.js'
import { traveller, companion, crew, pilot, walkingLegs } from './people.js'
import { inside, burner, hull, gate, airborne } from './basket.js'
import { envelope, patterns } from './silk.js'
import { hut, fire, marks, mist, shadow, sunrise } from './ground.js'
import { fan, stand, roll, trolley, wheel } from './equipment.js'
import { drape } from './drape.js'

const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const tiles=[]
function tile(key,body,x,y,w,h,k=1){
 tiles.push({key,body,x,y,w,h,k})
}

tile('sun',sunrise(),-300,-226,600,452,.75)
tile('mist',mist(),-395,-50,790,100,.5)
tile('burner',burner(),-88,618,176,140,1.5)
tile('floor',inside(true),-106,712,212,134,1.5)
tile('rim',hull('open',true,false),-106,712,212,134,1.5)
tile('empty',inside(true)+hull('lit',true),-108,712,216,152,1.5)
for(let i=0;i<=14;i++)tile('gate'+i,gate((i-6)/8),-90,740,150,128)
tile('man',traveller(),-32,-165,80,130,1.75)
for(let i=0;i<=6;i++)tile('woman'+i,companion(i/6),-52,-160,104,128,1.75)
for(let i=0;i<12;i++)tile('step'+i,walkingLegs(i*Math.PI/6),-40,-70,88,76,1.5)
tile('pilot',pilot(),-46,-162,105,168,1.5)
for(let i=0;i<7;i++)tile('push'+i,crew(i/7),-64,-162,100,102,1.25)
tile('crew',crew(),-60,-162,100,168,1.5)
tile('hut',hut(),-90,-120,290,154,1.25)
tile('marks',marks(),-28,-84,312,100)
tile('flame',fire(),-112,-128,224,200)
tile('glow',oval(0,0,50,50,lamp)+oval(0,0,6,6,'#ffffcf'),-50,-50,100,100)
tile('shadow',shadow(),-138,-26,600,204,.5)
tile('peg',line('M1 1l-5 -19','#352531',5)+line('M-1 1l-5 -19','#f2ab62',1)+rect(-6,-9,10,6,'#4e2f34')+
 line('M0 0q20 10 37 -2t27 6q-31 12 -61 1t-27 5q31 4 54 -4','#543433',2.4),-32,-24,106,42)
tile('stand',stand(),-52,-4,106,62,1.25)
for(let i=0;i<6;i++)tile('fan'+i,fan(12*i),-50,-56,106,102,1.25)
tile('trolley',trolley(),-120,-16,256,28,1.25)
tile('wheel',wheel(),-18,-18,36,36,1.5)
tile('roll',roll(),-104,-96,212,102,1.25)
tile('grass',seedHeads(),-38,838,695,190)
patterns.forEach((id,i)=>{
 const cradle=g('basket'+i,airborne(id),at(0,183,.78))
 tile('flight'+i,envelope(id)+cradle,-256,-10,512,858,i>7?.32:.2)
})

const plan={}
async function pack(tiles,name,quality){
 let left=2,top=2,height=0
 const parts=[]
 for(const {key,body,x,y,w,h,k} of tiles.sort((a,b)=>b.h*b.k-a.h*a.k)){
   const width=Math.round(w*k), tall=Math.round(h*k)
   if(left+width>2046){left=2;top=height}
   plan[key]=[left,top,width,tall,x,y,w,h]
   const input=await render(body,x,y,w,h,k).png().toBuffer()
   parts.push({input,left,top})
   left+=width+4
   height=Math.max(height,top+tall+4)
 }
 await sharp({create:{width:2048,height,channels:4,background:'#0000'}}).composite(parts)
   .webp({quality,alphaQuality:75,effort:5}).toFile(file(name+'.webp'))
}
const frames=60
tile('silk'+frames,envelope('silk'),-264,-10,528,636,1.24)
await pack(tiles,'field',88)
tiles.length=0
for(let i=5;i<frames;i++){
 const t=i/frames
 const {cy,y,depth}=drape(t)
 const top=Math.floor(cy)-(t<.2?32:10)
 const bottom=Math.ceil(y+depth+24)
 const body=envelope('silk'+i,t)
 // Independent frame cutouts keep slack cloth crisp without shipping empty sky.
 tile('silk'+i,body,-312,top,600,bottom-top,.68)
}
await pack(tiles,'air',77)
writeFileSync(file('tiles.json'),JSON.stringify({frames,patterns,plan})+'\n')
