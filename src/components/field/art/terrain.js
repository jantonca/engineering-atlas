// Run with render.js after changes to the brushwork or the light.
import {render,sharp} from './brush.js'
import {valleyPlate} from './valley.js'

const landscape=valleyPlate()
for(const phone of [false,true]){
 const width=phone?1160:2200, height=phone?2360:1320
 const file=key=>new URL('../plates/'+(phone?'small-':'')+key+'.webp',import.meta.url).pathname
 const picture=await render(landscape,phone?-306:-234,1070-height,width,height,phone?.8:1).removeAlpha().png().toBuffer()
 await sharp(picture).webp({quality:89}).toFile(file('valley'))
 await sharp(picture).modulate({saturation:.64}).linear([.48,.6,.74],[7,10,24]).webp({quality:79}).toFile(file('dawn'))
}
