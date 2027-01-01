import { batch, type Brush } from './batch.ts'
import wide from './plates/street.webp?url'
import tall from './plates/hill.webp?url'
import street from './plates/street.json'
import hill from './plates/hill.json'

type Scene = {
  stage: HTMLElement
  frame: (brush: Brush, portrait: boolean, elapsed: number) => boolean
  show: (live: boolean) => void
}

// Move a single canvas to the most visible scene. Ties keep the current
// owner. Every other scene falls back to its own poster.
const canvas = document.createElement('canvas')
canvas.setAttribute('aria-hidden', 'true')
const gl = canvas.getContext('webgl2', {
  alpha: false,
  antialias: false,
  depth: false,
  stencil: false,
})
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
function fallback() {
  stop()
  canvas.remove()
  active?.show(false)
}
function draw(now?: number) {
  if (!active || !brush || portrait === undefined || !gl || gl.isContextLost()) return
  const elapsed = now !== undefined && last !== undefined ? Math.max(0, now - last) / 1000 : 0
  last = now
  const run = active.frame(brush, portrait, elapsed)
  if (canvas.parentNode !== active.stage) {
    active.stage.prepend(canvas)
    active.show(true)
  }
  if (run) raf = requestAnimationFrame(draw)
}

async function prepare() {
  stop()
  if (!gl || gl.isContextLost() || !active || document.hidden) return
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
    const ratio = Math.min(
      devicePixelRatio,
      1.5,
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
  fallback()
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
export function register(scene: Scene) {
  if (!gl) {
    scene.show(false)
    return () => {}
  }
  scenes.set(scene, 0)
  visibility.observe(scene.stage)
  resize.observe(scene.stage)
  return () => {
    if (active !== scene || document.hidden || !canvas.isConnected || !brush) return
    stop()
    draw()
  }
}
