// Read the preference once and let change events settle each scene.
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

const key = 'parade-paused'
let stopped = false
try {
  stopped = localStorage.getItem(key) === 'yes'
} catch {
  /* Storage can be disabled. */
}
export const isPaused = () => stopped
const changes = new Set<(paused: boolean) => void>()
export function onPause(update: (paused: boolean) => void) {
  changes.add(update)
  update(stopped)
}
export function pause(value = !stopped) {
  stopped = value
  try {
    localStorage.setItem(key, value ? 'yes' : 'no')
  } catch {
    /* Keep the choice for this page. */
  }
  for (const update of changes) update(value)
}
