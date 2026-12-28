// node src/components/field/art/meadow.js paints the higher view of the field.
import {render,sharp} from './brush.js'
import {launchGround} from './valley.js'

const field=await render(launchGround(),0,0,1800,1000).removeAlpha().png().toBuffer()
for(const name of ['morning','early']){
 const plate=sharp(field)
 if(name==='early')plate.modulate({saturation:.65}).linear([.48,.6,.74],[7,10,24])
 await plate.webp({quality:86}).toFile(new URL('../plates/'+name+'.webp',import.meta.url).pathname)
}
