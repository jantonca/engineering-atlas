// From the project root, after art/render.js and the setup in art/node.js,
// run node src/components/maze/art/stills.js to rebuild both posters.
import {createCanvas,loadImage} from './node.js'
import {writeFileSync} from 'node:fs'
import {prepare} from '../field.js'
import {projection} from '../maze.js'
import {picture} from '../picture.js'
import {finish,replay} from '../play.js'
import tiles from '../plates/tiles.json' with {type:'json'}
const file=name=>new URL('../plates/'+name,import.meta.url).pathname
const cast=await loadImage(file('cast.webp'))
for(const tall of [false,true]){
  const art={cast,rows:[]}
  for(const part of prepare(tall)){
    if(part.row)art.rows.push(part.row)
    else Object.assign(art,part)
  }
  const canvas=createCanvas(1,1),movie=picture(canvas,tall,art,tiles)
  const {w,h}=projection(tall)
  const name=tall?'tall':'wide'
  for(const start of [false,true]){
    movie.size(w,h,start?(tall?.52:.62):1)
    movie.draw(start?replay():finish())
    writeFileSync(file(name+(start?'-start':'-end')+'.webp'),canvas.toBuffer('image/webp',start?72:90))
  }
}
