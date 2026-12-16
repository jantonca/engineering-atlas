import { beats, motion, part, scrollScene } from '../../scripts/scenes';

export const at = (x: number, y: number) => `translate(${x} ${y})`;

export function set(el: Element, key: string, value: number | string) {
  if (el.getAttribute(key) !== String(value)) el.setAttribute(key, String(value));
}

export function show(el: Element, visible: boolean) {
  set(el, 'visibility', visible ? 'visible' : 'hidden');
}

export function write(node: Element, text: string) {
  if (node.textContent !== text) node.textContent = text;
}

export function spring(t: number) {
  return t === 1 ? 1 : 1 - Math.exp(-7 * t) * (Math.cos(11 * t) + (7 / 11) * Math.sin(11 * t));
}

export function route(path: SVGPathElement) {
  const length = path.getTotalLength();
  // Re-reading a stationary route after an SVG write forces a synchronous layout.
  let previous = -1;
  let position = '';
  return (fraction: number) => {
    if (previous === fraction) return position;
    previous = fraction;
    const { x, y } = path.getPointAtLength(fraction * length);
    position = at(x, y);
    return position;
  };
}

export function rig(svg: SVGSVGElement) {
  const get = (key: string) => svg.querySelector<SVGElement>(`[data-${key}]`)!;
  const all = (key: string) => [...svg.querySelectorAll<SVGElement>(`[data-${key}]`)];
  const path = (key: string) => route(svg.querySelector<SVGPathElement>(`[data-route="${key}"]`)!);
  return { get, all, path, small: svg.hasAttribute('data-portrait') };
}

type Mount = (svg: SVGSVGElement) => (progress: number) => void;

// Hidden paths have unreliable lengths. Mount the visible view and replay the pose on resize.
export function composition(root: HTMLElement, mount: Mount) {
  const art = root.querySelector<HTMLElement>('.art')!;
  const views = [...art.querySelectorAll<SVGSVGElement>(':scope > svg')];
  const painters = new Map<SVGSVGElement, ReturnType<Mount>>();
  let draw: ReturnType<Mount> | undefined;
  let last: number | undefined;
  function select() {
    const view = views.find((v) => v.clientWidth);
    if (!view) return;
    draw = painters.get(view) ?? mount(view);
    painters.set(view, draw);
    if (last !== undefined) draw(last);
  }
  select();
  new ResizeObserver(select).observe(art);
  return (progress: number) => {
    last = progress;
    draw?.(progress);
  };
}

export function nurseryScene(track: HTMLElement, mount: Mount) {
  if (!motion()) return;
  const list = track.querySelector<HTMLElement>('.beats')!;
  const starts = [...list.querySelectorAll('li')].map((item) => Number(item.dataset.start));
  const show = beats(list, starts);
  const ticks = track.querySelectorAll('.ticks span');
  const paint = composition(track, mount);
  const short = matchMedia('(height < 38rem), (width <= 40rem) and (height < 45rem)');
  let previous = -1,
    progress = 0;
  function update() {
    const p = short.matches ? 1 : progress;
    const i = starts.findLastIndex((start) => p >= start);
    if (i !== previous) {
      show(p);
      ticks[previous]?.removeAttribute('aria-current');
      ticks[i].setAttribute('aria-current', 'step');
      track.dataset.step = String(i);
      previous = i;
    }
    paint(i + part(p, starts[i], starts[i + 1] ?? 1));
  }
  function fit() {
    track.toggleAttribute('data-still', short.matches);
    update();
  }
  fit();
  short.addEventListener('change', fit);
  scrollScene(track, (p) => {
    progress = p;
    update();
  });
}
