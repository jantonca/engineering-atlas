import { feedback, verdict, initial, result, type Option } from './choices.ts'
import { budget, ms } from './numbers.ts'
import { onPause, pause, reduced } from './pause.ts'
import { register } from './surface.ts'
import { paint } from './town.ts'
import { gameProps } from './port.ts'
import { repair } from './game.ts'

export function play(section: HTMLElement) {
  const find = (query: string) => section.querySelector<HTMLElement>(query)!
  const stage = find('.bay'),
    toggles = find('.choices'),
    status = find('[role=status]')
  const clock = find('[data-clock]'),
    start = find('[data-start]')
  const sail = section.querySelector<HTMLButtonElement>('[data-sail]')!
  let still = reduced.matches
  let held = false,
    live = false,
    finished = false,
    attempts = 0,
    t = 2.69
  let c = { ...initial }
  let seamAt = -Infinity,
    zoomAt = -Infinity
  const update = register(
    {
      stage,
      prepare: gameProps,
      frame(b, hill, elapsed) {
        const run = !held && !still
        if (run) t += elapsed
        paint(b, hill, 0, 1, t, (v) => repair(v, c, finished, t - seamAt, t - zoomAt))
        return run
      },
      show(visible) {
        live = visible
        stage.toggleAttribute('data-live', live)
        clock.hidden = !live || still
      },
    },
    // A direct jump can leave the paint sheet unloaded. Wait until the bay scrolls out.
    '180px 0px',
  )
  clock.onclick = () => pause()
  onPause((value) => {
    held = value
    clock.textContent = held ? 'Play' : 'Pause'
    clock.setAttribute('aria-label', held ? 'Resume all scenes' : 'Pause all scenes')
    update(false)
  })
  reduced.addEventListener('change', ({ matches }) => {
    still = matches
    if (still) {
      seamAt = zoomAt = -Infinity
      if (document.activeElement === clock) {
        const next = finished ? sail : find('[data-option]')
        next.focus({ preventScroll: true })
      }
    }
    clock.hidden = !live || still
    update()
  })
  // Keep the whole picture above the choices when arriving by keyboard
  // or after scrolling down to read the result.
  function centre() {
    const panel = section.offsetHeight <= innerHeight - 54 ? section : find('.playground')
    const box = panel.getBoundingClientRect()
    if (box.bottom > innerHeight || box.top < 52)
      panel.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  // The preceding sticky tracks change height with the viewport.
  // Check after layout, and only follow a control that still has focus.
  window.addEventListener('resize', () => {
    if (!section.contains(document.activeElement)) return
    requestAnimationFrame(() => {
      const focused = document.activeElement
      if (!(focused instanceof HTMLButtonElement) || !section.contains(focused)) return
      const rect = focused.getBoundingClientRect()
      if (rect.top >= 58 && rect.bottom <= innerHeight - 6) return
      if (find('.playground').offsetHeight <= innerHeight - 54) centre()
      else focused.scrollIntoView({ block: 'center', behavior: 'instant' })
    })
  })
  function report(key?: Option) {
    const r = result(c)
    const win = r.beats === 1
    const time = (n: number) => ms(n) + ' ms' + (n > budget ? ' · late' : '')
    find('[data-cpu]').textContent = time(r.caller)
    find('[data-gpu]').textContent = time(r.crew)
    find('[data-pace]').textContent = win
      ? 'Every beat'
      : r.beats === 2
        ? 'Every 2nd beat'
        : 'Every 3rd beat'
    sail.disabled = !win
    sail.textContent = finished ? 'Change something' : 'To the harbour'
    toggles.hidden = finished
    section.toggleAttribute('data-finish', finished)
    const hint = attempts === 3 && !win ? ' Who is late?' : ''
    status.textContent = finished ? verdict(c) : feedback(c, key) + hint
    update()
  }
  for (const button of toggles.querySelectorAll('button')) {
    const key = button.dataset.option as Option
    button.onclick = () => {
      attempts++
      c[key] = !c[key]
      const at = c[key] && !held && !still ? t : -Infinity
      if (key === 'triangles') seamAt = at
      if (key === 'resolution') zoomAt = at
      button.setAttribute('aria-pressed', String(c[key]))
      report(key)
      centre()
    }
  }
  sail.onclick = () => {
    finished = !finished
    seamAt = zoomAt = -Infinity
    report(finished ? undefined : 'orders')
    centre()
  }
  start.onclick = () => {
    c = { ...initial }
    for (const button of toggles.querySelectorAll('button'))
      button.setAttribute('aria-pressed', 'false')
    finished = false
    attempts = 0
    seamAt = zoomAt = -Infinity
    t = 2.69
    report()
    centre()
  }
  report()
  find('header span').hidden = false
  find('.guide').hidden = true
  find('.play').hidden = false
}
