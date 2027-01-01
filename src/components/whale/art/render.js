// From the project root run node src/components/whale/art/render.js.
// One premultiplied texture per viewpoint, including the empty street.
import { pack } from './pack.js'
import { light } from './light.js'
import { crew } from './crew.js'
import { cloth } from './cloth.js'
import { drummer } from './drum.js'
import { designer } from './designer.js'
import { streetView } from './street.js'

const pieces = []
function add(name, picture, x, y, w, h, d = 1.7) {
  pieces.push({ name, picture, x, y, w, h, d })
}
crew(add)
cloth(add)
designer(add)
drummer(add)
light(add)
async function bake(hill) {
  const name = hill ? 'hill' : 'street',
    width = hill ? 2944 : 3840
  const parts = pieces.map((piece) => ({ ...piece, d: piece.d * (hill ? 0.74 : 1) }))
  parts.push({
    name: 'town',
    picture: streetView(hill),
    x: hill ? -340 : -80,
    y: -80,
    w: hill ? 1460 : 1760,
    h: hill ? 1790 : 1160,
    d: hill ? 0.9 : 1,
  })
  await pack(name, width, parts)
}
await bake(false)
await bake(true)
