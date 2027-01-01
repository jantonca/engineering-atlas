import { feedback, verdict, initial, result, type Option } from './choices.ts'
import { ms } from './numbers.ts'
import { onPause, pause } from './pause.ts'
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
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let held = false,
    live = false,
    finished = false,
    attempts = 0,
    t = 2.69
  let c = { ...initial }
  const update = register({
    stage,
    prepare: gameProps,
    frame(b, hill, elapsed) {
      const run = !held && !reduce.matches
      if (run) t += elapsed
      paint(b, hill, 0, 1, t, (v) => repair(v, c, finished))
      return run
    },
    show(visible) {
      live = visible
      stage.toggleAttribute('data-live', live)
      clock.hidden = !live || reduce.matches
    },
  })
  clock.onclick = () => pause()
  onPause((value) => {
    held = value
    clock.textContent = held ? 'Play' : 'Pause'
    clock.setAttribute('aria-label', held ? 'Resume all scenes' : 'Pause all scenes')
    update(false)
  })
  reduce.onchange = () => {
    clock.hidden = !live || reduce.matches
    update()
  }
  // Keep the whole picture above the choices when arriving by keyboard
  // or after scrolling down to read the result.
  function centre() {
    const panel = find('.playground')
    const box = panel.getBoundingClientRect()
    if (box.bottom > innerHeight || box.top < 52)
      panel.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  function report(key?: Option) {
    const r = result(c)
    const win = r.beats === 1
    find('[data-cpu]').textContent = ms(r.caller) + ' ms'
    find('[data-gpu]').textContent = ms(r.crew) + ' ms'
    find('[data-pace]').textContent = win
      ? 'Every beat'
      : r.beats === 2
        ? 'Every 2nd beat'
        : 'Every 3rd beat'
    stage.style.setProperty('--slide', String(finished ? (c.veil ? 3 : 2) : win ? 1 : 0))
    sail.disabled = !win
    sail.textContent = finished ? 'Change something' : 'To the harbour'
    toggles.hidden = finished
    const hint = attempts === 3 && !win ? ' Check who is over budget.' : ''
    status.textContent = finished ? verdict(c) : feedback(c, key) + hint
    update()
  }
  for (const button of toggles.querySelectorAll('button')) {
    const key = button.dataset.option as Option
    button.onclick = () => {
      attempts++
      c[key] = !c[key]
      button.setAttribute('aria-pressed', String(c[key]))
      report(key)
      centre()
    }
  }
  sail.onclick = () => {
    finished = !finished
    report(finished ? undefined : 'orders')
    centre()
  }
  start.onclick = () => {
    c = { ...initial }
    for (const button of toggles.querySelectorAll('button'))
      button.setAttribute('aria-pressed', 'false')
    finished = false
    attempts = 0
    t = 2.69
    report()
    centre()
  }
  report()
  find('header span').hidden = false
  find('.guide').hidden = true
  find('.play').hidden = false
}
