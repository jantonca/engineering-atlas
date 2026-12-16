import { beats, motion, part, scrollScene } from '../../scripts/scenes';

export function set(node: Element, name: string, value: number | string) {
  if (node.getAttribute(name) !== String(value)) node.setAttribute(name, String(value));
}

export const at = (x: number, y: number) => `translate(${x} ${y})`;

export function pathSampler(path: SVGPathElement) {
  const length = path.getTotalLength();
  return (fraction: number) => path.getPointAtLength(fraction * length);
}

export function spring(t: number) {
  return t === 1 ? 1 : 1 - Math.exp(-7 * t) * (Math.cos(11 * t) + (7 / 11) * Math.sin(11 * t));
}

export function rig(svg: SVGSVGElement) {
  const nodes = new Map<string, SVGElement>();
  for (const node of svg.querySelectorAll<SVGElement>('*')) {
    for (const key of Object.keys(node.dataset)) nodes.set(key, node);
  }
  const get = (key: string) => nodes.get(key)!;
  const move = (key: string, transform: string) => set(get(key), 'transform', transform);
  const fade = (key: string, alpha: number) => set(get(key), 'opacity', alpha);
  const path = (key: string) => pathSampler(get(key) as SVGPathElement);
  return { get, move, fade, path, small: svg.hasAttribute('data-portrait') };
}

export function clockwork(hand: Element) {
  const fingers = hand.querySelectorAll('[data-finger]');
  const stem = hand.querySelector('[data-stem]')!;
  const thumb = hand.querySelector('[data-thumb]')!;
  const gear = hand.querySelector('[data-gear]')!;
  const key = hand.querySelector('[data-winder]')!;
  return (turn: number, walk: number, build: number) => {
    const fit = (delay: number) => 1 - spring(part(build, delay, 1));
    set(stem, 'transform', at(0, -28 * fit(0.1)));
    set(thumb, 'transform', at(-15 * fit(0.35), 24 * fit(0.35)));
    set(key, 'transform', `scale(${Math.cos(turn * 4 * Math.PI)} 1)`);
    set(gear, 'transform', `rotate(${turn * 360})`);
    fingers.forEach((finger, i) => {
      const angle = Math.sin(walk * 8 * Math.PI + i * 1.5) * Math.sin(walk * Math.PI);
      set(finger, 'transform', at(32 * fit(i * 0.13), 0) + `rotate(${i * 4 + Math.round(angle * 5) * 4})`);
    });
  };
}

// Only the visible SVG can supply reliable path lengths. Replay the current pose on resize.
export function composition(root: HTMLElement, mount: (svg: SVGSVGElement) => (p: number) => void) {
  const art = root.querySelector<HTMLElement>('.art')!;
  const views = [...art.querySelectorAll<SVGSVGElement>(':scope > svg')];
  const renderers = new Map<SVGSVGElement, ReturnType<typeof mount>>();
  let active: ReturnType<typeof mount> | undefined;
  let progress = 1;
  const select = () => {
    const view = views.find((v) => v.clientWidth);
    if (!view) return;
    active = renderers.get(view) ?? mount(view);
    renderers.set(view, active);
    active(progress);
  };
  select();
  new ResizeObserver(select).observe(art);
  return (p: number) => {
    progress = p;
    active?.(p);
  };
}

export function hotelScene(root: HTMLElement, mount: (svg: SVGSVGElement) => (beat: number) => void) {
  // The inline SVG already shows the last beat, including without JavaScript.
  if (!motion()) return;
  const captions = root.querySelector<HTMLElement>('.beats')!;
  const starts = [...captions.querySelectorAll('li')].map((item) => Number(item.dataset.start));
  const show = beats(captions, starts);
  const ticks = root.querySelectorAll('.ticks span');
  const render = composition(root, mount);
  const short = matchMedia('(height < 38rem), (width <= 40rem) and (height < 45rem)');
  let last = -1;
  function paint(p: number) {
    const step = starts.findLastIndex((start) => p >= start);
    if (step !== last) {
      show(p);
      ticks[last]?.removeAttribute('aria-current');
      ticks[step].setAttribute('aria-current', 'step');
      root.dataset.step = String(step);
      last = step;
    }
    render(step + part(p, starts[step], starts[step + 1] ?? 1));
  }
  function fit() {
    root.toggleAttribute('data-still', short.matches);
    if (short.matches) paint(1);
  }
  fit();
  short.addEventListener('change', fit);
  scrollScene(root, (p) => {
    if (!short.matches) paint(p);
  });
}
