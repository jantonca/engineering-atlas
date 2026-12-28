// node src/components/field/art/meadow.js paints the higher view of the field.
import {render,sharp} from './brush.js'
import {launchGround} from './valley.js'

const scene=launchGround()
const field=await render(scene,0,0,1800,1000).removeAlpha().png().toBuffer()
// The launch camera tilts up for takeoff. Extend the very same horizon
// above the normal frame, so the landscape never cuts to a different field.
await render(scene,0,-940,1800,1940).removeAlpha().webp({quality:88})
 .toFile(new URL('../plates/skyward.webp',import.meta.url).pathname)
for(const name of ['morning','early']){
 const plate=sharp(field)
 if(name==='early')plate.modulate({saturation:.65}).linear([.48,.6,.74],[7,10,24])
 await plate.webp({quality:86}).toFile(new URL('../plates/'+name+'.webp',import.meta.url).pathname)
}
