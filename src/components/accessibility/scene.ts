import { beats, motion, part, scrollScene } from '../../scripts/scenes';

export function set(node: Element, attr: string, value: string | number) {
  if (node.getAttribute(attr) !== String(value)) node.setAttribute(attr, String(value));
}

export function write(node: Element, text: string) {
  if (node.textContent !== text) node.textContent = text;
}

export function parts<T extends string>(svg: SVGSVGElement, keys: T[]) {
  return Object.fromEntries(keys.map(key => [key, svg.querySelector(`[data-${key}]`)])) as Record<T, SVGElement>;
}

// A damped step response with zero initial velocity and an exact resting point.
export function spring(t: number) {
  return t === 1 ? 1 : 1 - Math.exp(-7*t)*(Math.cos(10*t)+.7*Math.sin(10*t));
}

export function route(path: SVGElement) {
  const track = path as SVGPathElement;
  const length = track.getTotalLength();
  return (t: number) => track.getPointAtLength(t * length);
}

export function torch(svg: SVGSVGElement) {
  const {light, beam, pool} = parts(svg, ['light','beam','pool']);
  const ox = Number(light.dataset.x), oy = Number(light.dataset.y);
  return ({x,y}: DOMPoint, stretch = 0, alpha = 1) => {
    const angle = Math.atan2(y-oy,x-ox)*180/Math.PI;
    set(light, 'opacity', alpha);
    set(beam, 'transform', `translate(${ox} ${oy}) rotate(${angle}) scale(${Math.hypot(x-ox,y-oy)/100} ${1+stretch})`);
    set(pool, 'transform', `translate(${x} ${y}) scale(${1+stretch} 1)`);
  };
}

// Let the container query choose. Mount only visible geometry and repaint on a switch.
export function composition<T extends unknown[]>(root: HTMLElement,
    mount: (svg: SVGSVGElement) => (...args: T) => void) {
  const art = root.querySelector<HTMLElement>('.composition')!;
  const views = [...art.querySelectorAll<SVGSVGElement>(':scope > svg')];
  const select = () => views.find(svg => svg.clientWidth)!;
  const renderers = new Map<SVGSVGElement, (...args: T) => void>();
  let view = select(), render = mount(view), last: T;
  renderers.set(view, render);
  new ResizeObserver(() => {
    const next = select();
    if (!next || next === view) return;
    view = next;
    render = renderers.get(view) ?? mount(view);
    renderers.set(view, render);
    if (last) render(...last);
  }).observe(art);
  return (...args: T) => { last = args; render(...args); };
}

export function museumScene(track: HTMLElement, mount: (svg: SVGSVGElement) => (step: number, t: number) => void) {
  const render = composition(track, mount);
  const captions = [...track.querySelectorAll<HTMLElement>('.beats li')];
  const starts = captions.map(item => Number(item.dataset.start));
  const caption = beats(track.querySelector('.beats'), starts);
  const ticks = track.querySelectorAll('.ticks span');
  if (!motion()) {
    render(starts.length - 1, 1);
    return;
  }
  let previous = -1;
  scrollScene(track, p => {
    const step = starts.findLastIndex(start => p >= start);
    if (previous !== step) {
      track.dataset.step = String(step);
      caption(p);
      ticks[previous]?.removeAttribute('aria-current');
      ticks[step].setAttribute('aria-current','step');
      previous = step;
    }
    render(step, part(p, starts[step], starts[step+1] ?? 1));
  });
}
