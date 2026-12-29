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
