// Run node src/components/whale/art/workshop.js before art/prints.js.
import { writeFileSync } from 'node:fs'
import { pack } from './pack.js'
import { cloth } from './cloth.js'
import { pattern } from './panels.js'
import { noon } from './noon.js'
import { paints } from './paint.js'
import { sunset } from './sunset.js'
const drawings = {}
const parts = pattern(
  cloth((key, picture) => {
    drawings[key] = picture
  }),
)
writeFileSync(new URL('../plates/panels.json', import.meta.url), JSON.stringify(parts) + '\n')
for (const [name, draw] of Object.entries({ noon, paints, sunset })) {
  const parts = []
  draw(
    (name, picture, x, y, w, h, d = 1.7) => parts.push({ name, picture, x, y, w, h, d }),
    drawings,
  )
  if (parts.length) await pack(name, 2048, parts)
}
