// In the console of a fresh pnpm dev page, after art/render.js:
// const {poster}=await import('/src/components/whale/art/stills.js')
// For each hill (false, true) and start (false, true), run await poster(hill,start)
// Save the four downloads in src/components/whale/plates/.
import { batch } from '../batch.ts'
import { picture } from '../picture.ts'
import { clock, finish, replay } from '../play.ts'

export async function poster(hill, start = false, download = true) {
  const name = hill ? 'hill' : 'street'
  const canvas = document.createElement('canvas')
  canvas.width = hill ? (start ? 938 : 1340) : start ? 1372 : 1960
  canvas.height = hill ? (start ? 945 : 1350) : start ? 575 : 822
  const image = new Image()
  image.src = '/src/components/whale/plates/' + name + '.webp'
  await image.decode()
  const boxes = await fetch('/src/components/whale/plates/' + name + '.json?print')
  const brush = batch(canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false }))
  brush.upload(image, await boxes.json())
  picture(brush, clock(start ? replay() : finish(), hill), hill)
  const href = canvas.toDataURL('image/webp', start ? 0.73 : 0.827)
  if (download) {
    const link = document.createElement('a')
    link.href = href
    link.download = name + (start ? '-start.webp' : '-end.webp')
    link.click()
  }
  return href
}
