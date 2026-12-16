// Scroll-linked scenes for the studio look.
// A scene maps the scroll position of a tall `.track` to progress from 0 to 1
// and renders from that number alone. Scrolling back always shows a consistent
// state, and a reader who prefers reduced motion gets the finished state.

// Tell the layout's fallback timer that the scene code arrived (see Lesson.astro).
document.documentElement.dataset.scenes = 'ready';

export const motion = () => document.documentElement.classList.contains('motion');

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Progress through the [from, to] part of a scene, from 0 to 1. */
export const part = (p: number, from: number, to: number) => clamp((p - from) / (to - from));

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Scene = { track: HTMLElement; stage: HTMLElement; render: (p: number) => void; last: number; top: number };
const scenes: Scene[] = [];
let queued = false;

function measure() {
  queued = false;
  const vh = innerHeight;
  for (const scene of scenes) {
    const box = scene.track.getBoundingClientRect();
    if (box.bottom < -vh || box.top > 2 * vh) continue;
    // The stage sticks at `top`; progress runs while it stays stuck.
    const travel = Math.max(1, box.height - scene.stage.offsetHeight);
    const p = clamp((scene.top - box.top) / travel);
    if (Math.abs(p - scene.last) < 0.0004) continue;
    scene.last = p;
    scene.render(p);
  }
}

function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(measure);
}

function remeasureTops() {
  for (const scene of scenes) scene.top = parseFloat(getComputedStyle(scene.stage).top) || 0;
  for (const scene of scenes) scene.last = -1;
  queue();
}

let listening = false;

/**
 * Drive `render` from the scroll position of `track`. Without motion the scene
 * renders its finished state once and the track stays in normal flow.
 */
export function scrollScene(track: HTMLElement, render: (p: number) => void) {
  if (!motion()) {
    render(1);
    return;
  }
  const stage = track.querySelector<HTMLElement>(':scope > .stage');
  if (!stage) throw new Error('A scroll scene needs a .stage child');
  scenes.push({ track, stage, render, last: -1, top: 0 });
  if (!listening) {
    listening = true;
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', remeasureTops);
    // Restored pages and late font loads can move every track.
    addEventListener('pageshow', remeasureTops);
    document.fonts?.ready.then(remeasureTops);
  }
  remeasureTops();
}

/** Mark the beat whose start is the latest one at or before `p`. */
export function beats(list: HTMLElement | null, starts: number[]) {
  const items = list ? [...list.children] : [];
  let current = -1;
  return (p: number) => {
    let next = 0;
    starts.forEach((start, i) => { if (p >= start) next = i; });
    if (next === current) return;
    current = next;
    items.forEach((item, i) => item.classList.toggle('is-on', i === next));
  };
}

/** Fade elements with [data-rise] up once as they enter the viewport. */
export function rise(root: ParentNode = document) {
  const items = root.querySelectorAll<HTMLElement>('[data-rise]');
  if (!motion() || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach((item) => io.observe(item));
}

/** Run `fn` once when `el` first becomes visible. */
export function onFirstView(el: Element, fn: () => void, rootMargin = '0px 0px -20% 0px') {
  if (!('IntersectionObserver' in window)) return fn();
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    fn();
  }, { rootMargin });
  io.observe(el);
}

/**
 * Resolve a colour token to a canvas-ready value. Custom properties keep
 * `light-dark()` unresolved, so read the colour through a probe element.
 */
export function tokenColor(name: string, scope: Element = document.body) {
  const probe = document.createElement('span');
  probe.style.cssText = `position:absolute;visibility:hidden;color:var(${name})`;
  scope.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}
