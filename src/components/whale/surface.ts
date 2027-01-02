import { limit } from './numbers.ts'
import { batch, type Brush, type Art } from './batch.ts'
import wide from './plates/street.webp?url'
import tall from './plates/hill.webp?url'
import street from './plates/street.json'
import hill from './plates/hill.json'

type Scene = {
  stage: HTMLElement
  prepare?: (brush: Brush) => Promise<void>
  frame: (brush: Brush, portrait: boolean, elapsed: number) => boolean
  show: (live: boolean) => void
}

// Move a single canvas to the most visible scene. Ties keep the current
// owner. Keep the last picture on the previous stage until its step changes.
const canvas = document.createElement('canvas')
canvas.setAttribute('aria-hidden', 'true')
// Let the browser paint and finish initial layout before requesting a
// device. A reader who jumps to a chapter pays for only that scene.
let gl: WebGL2RenderingContext | null | undefined
function context() {
  if (gl === undefined)
    gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    })
  return gl
}
const scenes = new Map<Scene, number>()
let active: Scene | undefined, brush: Brush | undefined, portrait: boolean | undefined
let raf = 0,
  last: number | undefined,
  serial = 0
let renderer: Promise<Brush> | undefined
async function load(tallView: boolean) {
  const response = await fetch(tallView ? tall : wide)
  if (!response.ok) throw Error('Could not load the parade')
  return response.blob()
}
function stop() {
  cancelAnimationFrame(raf)
  last = undefined
  serial++
}
const stills = new Map<Scene, HTMLCanvasElement>()
function clear(scene: Scene) {
  stills.get(scene)?.remove()
  stills.delete(scene)
  scene.show(false)
}
function leave() {
  stop()
  if (active && brush && portrait !== undefined && canvas.isConnected && !gl?.isContextLost()) {
    // The WebGL drawing buffer is discarded after presentation. Redraw
    // at dt=0 only at handoff, then copy it before moving the canvas.
    const still = document.createElement('canvas')
    still.width = canvas.width
    still.height = canvas.height
    still.setAttribute('aria-hidden', 'true')
    active.frame(brush, portrait, 0)
    still.getContext('2d')?.drawImage(canvas, 0, 0)
    stills.set(active, still)
    canvas.replaceWith(still)
  } else canvas.remove()
}
function fallback() {
  stop()
  canvas.remove()
  for (const scene of scenes.keys()) clear(scene)
}
function draw(now?: number) {
  if (!active || !brush || portrait === undefined || !gl || gl.isContextLost()) return
  const elapsed = now !== undefined && last !== undefined ? Math.max(0, now - last) / 1000 : 0
  last = now
  const run = active.frame(brush, portrait, elapsed)
  if (canvas.parentNode !== active.stage) {
    stills.get(active)?.remove()
    stills.delete(active)
    active.stage.prepend(canvas)
    active.show(true)
  }
  if (run) raf = requestAnimationFrame(draw)
}

async function prepare() {
  stop()
  if (!active || document.hidden) return
  const gl = context()
  if (!gl) return fallback()
  if (gl.isContextLost()) return
  const id = serial,
    { stage } = active
  const w = stage.clientWidth,
    h = stage.clientHeight
  if (!w || !h) return
  const next = matchMedia(
    '(max-aspect-ratio: 1/1) and (min-height: 501px), (max-width: 540px)',
  ).matches
  try {
    if (!brush || next !== portrait) {
      brush = undefined
      renderer ??= batch(gl)
      const [ready, blob] = await Promise.all([renderer, load(next)])
      if (id !== serial) return
      const image = await createImageBitmap(blob, { premultiplyAlpha: 'premultiply' })
      try {
        if (id !== serial) return
        await ready.upload(image, next ? hill : street, () => id === serial)
      } finally {
        image.close()
      }
      if (id !== serial) return
      brush = ready
      portrait = next
    }
    if (active.prepare) await active.prepare(brush)
    if (id !== serial) return
    const ratio = Math.min(
      devicePixelRatio,
      limit,
      2560 / Math.max(w, h),
      Math.sqrt(3000000 / (w * h)),
    )
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    draw()
  } catch {
    if (id === serial) fallback()
  }
}
function choose() {
  let best = active,
    area = best ? scenes.get(best)! : 0
  for (const [scene, pixels] of scenes)
    if (pixels > area) {
      best = scene
      area = pixels
    }
  if (!area) best = undefined
  if (best === active) return
  leave()
  active = best
  prepare()
}
const visibility = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      for (const scene of scenes.keys()) {
        if (scene.stage === entry.target)
          scenes.set(scene, entry.intersectionRect.width * entry.intersectionRect.height)
      }
    choose()
  },
  { threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] },
)
const resize = new ResizeObserver((entries) => {
  if (entries.some((e) => e.target === active?.stage)) prepare()
})
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault()
  renderer = brush = portrait = undefined
  fallback()
})
canvas.addEventListener('webglcontextrestored', prepare)
document.addEventListener('visibilitychange', prepare)
export function register(scene: Scene, preload = '90% 0px') {
  if (scene.prepare) {
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || document.hidden) return
        const gl = context()
        if (!gl || gl.isContextLost()) return
        renderer ??= batch(gl)
        renderer.then(scene.prepare).catch(() => scene.show(false))
      },
      { rootMargin: preload },
    )
    near.observe(scene.stage)
  }
  scenes.set(scene, 0)
  visibility.observe(scene.stage)
  resize.observe(scene.stage)
  return (invalidate = true) => {
    if (active !== scene) {
      if (invalidate && stills.has(scene)) clear(scene)
      return
    }
    if (document.hidden || !canvas.isConnected || !brush) return
    stop()
    draw()
  }
}

const shelves = new WeakMap<Brush, Map<number, Promise<void>>>()
export function props(brush: Brush, url: string, boxes: Art, y: number) {
  const sheets = shelves.get(brush) ?? new Map<number, Promise<void>>()
  shelves.set(brush, sheets)
  async function load() {
    const response = await fetch(url)
    if (!response.ok) throw Error('Could not load the lesson')
    const image = await createImageBitmap(await response.blob(), {
      premultiplyAlpha: 'premultiply',
    })
    try {
      await brush.extend(image, boxes, y)
    } finally {
      image.close()
    }
  }
  if (!sheets.has(y)) sheets.set(y, load())
  return sheets.get(y)!
}
