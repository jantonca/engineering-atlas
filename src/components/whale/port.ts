import { props } from './surface.ts'
import { shelves } from './shelves.ts'
import type { Brush } from './batch.ts'
import type { Paint } from './town.ts'
import portImage from './plates/harbour.webp?url'
import portProps from './plates/harbour.json'
import sunset from './plates/sunset.webp?url'
import quay from './plates/sunset.json'
import paints from './plates/paints.webp?url'
import rollers from './plates/paints.json'
import noon from './plates/noon.webp?url'
import boxes from './plates/noon.json'

function harbour(b: Brush) {
  return props(b, portImage, portProps, shelves.harbour)
}
export async function port(b: Brush, name: string): Promise<Paint> {
  const art = harbour(b)
  if (name === 'loading') {
    const { loading } = await import('./loading.ts')
    await Promise.all([art, props(b, sunset, quay, shelves.sunset)])
    return loading
  }
  const draw =
    name === 'orders' ? (await import('./orders.ts')).orders : (await import('./device.ts')).device
  await Promise.all([art, b.prepareSchool()])
  return draw
}
export async function gameProps(b: Brush) {
  await Promise.all([
    harbour(b),
    b.prepareSchool(),
    props(b, noon, boxes, 0),
    props(b, paints, rollers, shelves.paints),
  ])
}
