import { shelves } from './shelves.ts'
import { scrollScene, beats as selectCaption, motion, rise } from '../../scripts/scenes'
import { register, props } from './surface.ts'
import { onPause, pause, reduced } from './pause.ts'
import { paint, type Paint } from './town.ts'
import noon from './plates/noon.webp?url'
import sunset from './plates/sunset.webp?url'
import quay from './plates/sunset.json'
import paints from './plates/paints.webp?url'
import rollers from './plates/paints.json'
import boxes from './plates/noon.json'
import type { Brush } from './batch.ts'

const compact = matchMedia(
  '(max-height: 500px), (max-width: 360px) and (max-height: 610px)',
)
const button = document.querySelector<HTMLButtonElement>('[data-parade-pause]')!
button.onclick = () => pause()
const mounts = new Set<HTMLElement>()
function mount(track: HTMLElement) {
  if (mounts.has(track)) return
  mounts.add(track)
  const stage = track.querySelector<HTMLElement>('.view')!
  const captions = selectCaption(track.querySelector('.beats'), [0, 0.25, 0.5, 0.75])
  let step = 0,
    p = 0,
    t = 2.69,
    held = false
  let render: Paint
  async function prepare(b: Brush) {
    const base = props(b, noon, boxes, 0)
    switch (track.dataset.location) {
      case 'frame':
        render = (await import('./frame.ts')).frame
        break
      case 'detail': {
        const module = await import('./detail.ts')
        await props(b, sunset, quay, shelves.sunset)
        render = module.detail
        break
      }
      case 'pixels': {
        const module = await import('./pixels.ts')
        await props(b, paints, rollers, shelves.paints)
        render = module.pixels
        break
      }
      default: {
        const { port } = await import('./port.ts')
        render = await port(b, track.dataset.location!)
      }
    }
    await base
  }
  const update = register({
    stage,
    prepare,
    frame(b, hill, elapsed) {
      if (!held) t += elapsed
      paint(b, hill, step, p, t, render)
      return !held
    },
    show(live) {
      stage.toggleAttribute('data-live', live)
      if (live && button.parentNode !== stage.parentNode) {
        const focused = document.activeElement === button
        stage.parentElement!.append(button)
        if (focused) button.focus({ preventScroll: true })
      }
      if (button.parentNode === stage.parentNode) button.hidden = !live
    },
  })
  onPause((value) => {
    held = value
    button.textContent = held ? 'Play' : 'Pause'
    button.setAttribute('aria-label', held ? 'Resume all scenes' : 'Pause all scenes')
    update(false)
  })
  scrollScene(track, (progress) => {
    captions(progress)
    const next = Math.min(3, Math.floor(progress * 4))
    const changed = next !== step
    step = next
    p = progress * 4 - step
    if (changed || held) update(changed)
  })
}
// Registration reads sticky offsets. Leave distant stages out of the
// opening's first layout, including when arriving by a chapter link.
const near = new IntersectionObserver(
  (entries) => {
    if (!motion()) return
    for (const entry of entries)
      if (entry.isIntersecting) {
        near.unobserve(entry.target)
        mount(entry.target as HTMLElement)
      }
  },
  { rootMargin: '145% 0px' },
)
function layout() {
  if (reduced.matches || compact.matches) document.documentElement.classList.remove('motion')
  else if (motion())
    for (const track of document.querySelectorAll<HTMLElement>('[data-location]'))
      if (!mounts.has(track)) near.observe(track)
}
function showPrint(item: HTMLElement) {
  const box = item.getBoundingClientRect()
  const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
  // On a short screen keep the caption and its focus ring in view.
  scrollBy({ top: Math.max(box.top - inset, box.bottom - innerHeight + 8), behavior: 'instant' })
}
// Switching between a sticky stage and four prints changes the height of
// every preceding chapter. Remember what the reader sees, not scrollY.
function readingPosition() {
  const middle = innerHeight / 2
  const anchor = document
    .elementFromPoint(innerWidth / 2, middle)
    ?.closest<HTMLElement>('.whale-chapter > *, .lesson > *')
  if (!anchor) return
  if (!anchor.matches('.parade')) {
    const top = anchor.getBoundingClientRect().top
    return () => scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' })
  }

  const items = [...anchor.querySelectorAll<HTMLElement>('.beats > li')]
  if (!motion()) {
    const index = items.findIndex((item) => item.getBoundingClientRect().bottom >= middle)
    return () => {
      mount(anchor)
      const stage = anchor.querySelector<HTMLElement>('.stage')!
      const travel = anchor.offsetHeight - stage.offsetHeight
      const start = anchor.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top)
      scrollBy({ top: start + (travel * (index + 0.5)) / items.length, behavior: 'instant' })
    }
  }

  const item = items.find((li) => li.classList.contains('is-on'))!
  const moveFocus = document.activeElement === button
  return () => {
    if (!moveFocus) return showPrint(item)
    // Tab should reveal the picture above each caption after Pause disappears.
    for (const li of items) {
      const caption = li.querySelector<HTMLElement>('.caption')!
      caption.tabIndex = 0
      caption.onfocus = () => showPrint(li)
    }
    item.querySelector<HTMLElement>('.caption')!.focus({ preventScroll: true })
    // A browser in the background sends no focus event. That is the usual case:
    // people switch this preference in the system settings.
    showPrint(item)
  }
}
function changeLayout() {
  const animate = !reduced.matches && !compact.matches
  if (animate === motion()) return
  const restore = readingPosition()
  document.documentElement.classList.toggle('motion', animate)
  layout()
  rise()
  if (animate)
    for (const caption of document.querySelectorAll<HTMLElement>('.parade .caption[tabindex="0"]')) {
      caption.tabIndex = -1
      caption.onfocus = null
    }
  restore?.()
  dispatchEvent(new Event('resize'))
}
reduced.addEventListener('change', changeLayout)
compact.addEventListener('change', changeLayout)
layout()
