import { shelves } from '../shelves.ts'
// After art/workshop.js, run in the pnpm dev console:
// const {studio}=await import('/src/components/whale/art/prints.js')
// for(const phone of [false,true]) for(const lesson of ['frame','detail','pixels','orders','loading','device','game'])
//   (await studio(lesson,phone)).save()
// Put the downloads in plates/. They use the same renderer as the live page.
import { batch } from '../batch.ts'
import { paint } from '../town.ts'
export async function studio(lesson, phone) {
  const canvas = document.createElement('canvas')
  canvas.width = phone ? 468 : 1104
  const portraitHeight = lesson === 'game' ? 670 : 574
  canvas.height = phone ? Math.floor(portraitHeight * 1.2) : 464
  const gl = canvas.getContext('webgl2', { alpha: false, depth: false, antialias: false })
  const b = await batch(gl)
  const draw = (await import(/* @vite-ignore */ '/src/components/whale/' + lesson + '.ts'))[lesson]
  async function sheet(name, y) {
    const path = '/src/components/whale/plates/' + name
    const image = await createImageBitmap(await (await fetch(path + '.webp')).blob(), {
      premultiplyAlpha: 'premultiply',
    })
    const boxes = await (await fetch(path + '.json?print')).json()
    if (y === undefined) await b.upload(image, boxes)
    else await b.extend(image, boxes, y)
    image.close()
  }
  await sheet(phone ? 'hill' : 'street')
  await sheet('noon', 0)
  if (['orders', 'device', 'loading', 'game'].includes(lesson)) {
    await sheet('harbour', shelves.harbour)
    if (lesson !== 'loading') await b.prepareSchool()
  }
  if (['detail', 'loading'].includes(lesson)) await sheet('sunset', shelves.sunset)
  if (lesson === 'pixels') await sheet('paints', shelves.paints)
  function render(step, p = 0.74, t = 2.54) {
    paint(b, phone, step, p, t, draw)
    return canvas
  }
  function strip() {
    const all = document.createElement('canvas')
    all.width = phone ? 390 : 900
    const h = phone ? portraitHeight : 378
    const rows = lesson === 'game' ? 2 : 4
    all.height = h * rows
    const ctx = all.getContext('2d')
    for (let i = 0; i < rows; i++)
      ctx.drawImage(
        render(
          i,
          lesson === 'pixels'
            ? [0.39, 0.32, 0.85, 0.85][i]
            : lesson === 'detail'
              ? [0.425, 0.51, 0.78, 0.66][i]
              : lesson === 'orders'
                ? [0.36, 0.83, 0.612, 0.81][i]
                : lesson === 'loading'
                  ? [0.68, 0.92, 0.93, 0.661][i]
                  : lesson === 'device'
                    ? [0.76, 0.84, 0.914, 0.802][i]
                    : 0.81,
          2.69,
        ),
        0,
        i * h,
        all.width,
        h,
      )
    return all.toDataURL('image/webp', lesson === 'game' ? 0.6 : 0.68)
  }
  function save() {
    const a = document.createElement('a')
    a.download = lesson + (phone ? '-m' : '') + '.webp'
    a.href = strip()
    a.click()
  }
  return { render, save, strip }
}
