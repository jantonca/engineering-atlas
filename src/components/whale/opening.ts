import { pause as stop, onPause, isPaused } from './pause.ts'
import { register } from './surface.ts'
import { change, clock, finish, replay } from './play.ts'
import { picture } from './picture.ts'

export function opening(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const stage = get('.picture'),
    controls = get('.actions'),
    status = get('[role=status]')
  const pause = get<HTMLButtonElement>('.pause'),
    again = get<HTMLButtonElement>('.again'),
    call = get<HTMLButtonElement>('.call')
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  let play = reduced.matches ? finish() : replay()
  function buttons() {
    if (reduced.matches && (document.activeElement === pause || document.activeElement === again))
      call.focus({ preventScroll: true })
    pause.hidden = again.hidden = reduced.matches
    pause.title = play.paused ? 'Resume' : 'Pause'
    pause.setAttribute('aria-label', pause.title)
  }
  buttons()
  const redraw = register({
    stage,
    show(live) {
      controls.hidden = !live
      root.toggleAttribute('data-still', !live)
      if (!live) {
        root.removeAttribute('data-view')
        status.textContent = ''
      }
    },
    frame(brush, portrait, dt) {
      play.time += dt
      const state = clock(play, portrait)
      picture(brush, state, portrait)
      const view = state.showPhone ? 'phone' : 'laptop'
      if (!root.dataset.view && !root.hasAttribute('data-italic'))
        requestAnimationFrame(() => root.setAttribute('data-italic', ''))
      if (root.dataset.view !== view) root.dataset.view = view
      if (call.textContent !== state.label) call.textContent = state.label
      if (status.textContent !== state.status) {
        status.setAttribute('aria-busy', String(state.busy))
        status.textContent = state.status
      }
      return !play.paused
    },
  })
  onPause((value) => {
    if (!reduced.matches) play.paused = value
    buttons()
    redraw(false)
  })
  call.onclick = () => {
    if (!reduced.matches) stop(false)
    play = change(play, reduced.matches)
    buttons()
    redraw()
  }
  again.onclick = () => {
    play = replay()
    stop(false)
    buttons()
    redraw()
  }
  pause.onclick = () => stop(!play.paused)
  reduced.onchange = () => {
    play = play.cue?.to === 0 ? change(finish(), true) : finish()
    play.paused = reduced.matches || isPaused()
    buttons()
    redraw()
  }
}
