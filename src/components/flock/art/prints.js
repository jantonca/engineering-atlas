// node src/components/flock/art/prints.js after pasture.js and hands.js
import {file,write,createCanvas,loadImage} from './canvas.js'
import {drawings} from '../sheep.ts'
import {painter} from '../farm/paint.ts'
import {drove} from '../farm/drives.ts'
import {view} from '../farm/view.ts'
import {atRest,moment} from '../farm/rules.ts'

const art={barn:await loadImage(file('barn.webp')),land:await loadImage(file('land.webp')),hands:await loadImage(file('hands.webp')),
  sheets:drawings(1.62),tracks:{}}
for(const scene of ['limits','route','note'])for(const small of [false,true]){
  const canvas=createCanvas(small?780:1538,small?1108:620)
  const draw=painter(canvas.getContext('2d'),art)
  for(let i=0;i<5;i++){
    const state=moment(scene,i,atRest[scene][i])
    art.tracks[state.journey]??=drove(state.journey)
    draw(state,view(state,small))
    write(canvas,scene+i+(small?'-phone':''),78)
  }
}

// Rebuild the second half with node src/components/flock/art/motorist.js,
// then valley.js and prints.js. Only the still for the matched viewport loads.
import {ids} from '../farm/rules.ts'
import {passage} from '../farm/passage.ts'
import {shower} from '../farm/shower.ts'
import {trials} from '../farm/trials.ts'
import {stop,stopPrint} from '../farm/stop.ts'
import {stopView} from '../farm/stopView.ts'
import {release,releasePrint} from '../farm/release.ts'
import {releaseView} from '../farm/releaseView.ts'
const farm={...art,out:ids.map(g=>passage(g)),back:ids.map(g=>passage(g,true)),motorist:await loadImage(file('motorist.webp'))}
const valley=await loadImage(file('valley.webp'))
for(const small of [false,true]){
  const canvas=createCanvas(small?500:986,small?710:398)
  const c=canvas.getContext('2d')
  const rain=shower(c,farm),test=trials(c,farm,valley,()=>createCanvas(1,1))
  for(let i=0;i<5;i++){
    const a=stop(i,stopPrint[i]),b=release(i,releasePrint[i])
    rain(a,stopView(a,small))
    write(canvas,'stop'+i+(small?'-phone':''),64)
    test(b,releaseView(b,small))
    write(canvas,'release'+i+(small?'-phone':''),62)
  }
}
