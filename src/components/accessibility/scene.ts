import { beats, motion, part, scrollScene } from '../../scripts/scenes';
import { beamTransform } from './objects';

export function set(node: Element, attr: string, value: string | number) {
  if (node.getAttribute(attr) !== String(value)) node.setAttribute(attr, String(value));
}

export function write(node: Element, text: string) {
  if (node.textContent !== text) node.textContent = text;
}

export function parts<T extends string>(svg: SVGSVGElement, keys: T[]) {
  return Object.fromEntries(keys.map((key) => [key, svg.querySelector(`[data-${key}]`)])) as Record<
    T,
    SVGElement
  >;
}

// A damped step response with zero initial velocity and an exact resting point.
export function spring(time: number) {
  return time === 1 ? 1 : 1 - Math.exp(-7 * time) * (Math.cos(10 * time) + 0.7 * Math.sin(10 * time));
}

export function route(path: SVGElement) {
  const track = path as SVGPathElement;
  const length = track.getTotalLength();
  return (time: number) => track.getPointAtLength(time * length);
}

export function torch(svg: SVGSVGElement) {
  const { light, beam, pool, ring } = parts(svg, ['light', 'beam', 'pool', 'ring']);
  const originX = Number(light.dataset.x),
    originY = Number(light.dataset.y);
  return ({ x, y }: DOMPoint, width: number, height: number, alpha = 1, stretch = 0) => {
    set(light, 'opacity', alpha);
    set(beam, 'transform', beamTransform(originX, originY, x, y, stretch));
    set(pool, 'transform', `translate(${x} ${y}) `);
    set(ring, 'transform', `scale(${width / 100} ${height / 50})`);
  };
}

// Let the container query choose. Mount only visible geometry and repaint on a switch.
export function composition<T extends unknown[]>(
  root: HTMLElement,
  mount: (svg: SVGSVGElement) => (...args: T) => void,
) {
  const art = root.querySelector<HTMLElement>('.composition')!;
  const views = [...art.querySelectorAll<SVGSVGElement>(':scope > svg')];
  const renderers = new Map<SVGSVGElement, (...args: T) => void>();
  let last: T;
  let render: ((...args: T) => void) | undefined;
  function select() {
    // During zoom both views can briefly have zero width. Replay the latest frame once one fits.
    const view = views.find((svg) => svg.clientWidth);
    if (!view) {
      render = undefined;
      return;
    }
    render = renderers.get(view) ?? mount(view);
    renderers.set(view, render);
    if (last) render(...last);
  }
  select();
  new ResizeObserver(select).observe(art);
  return (...args: T) => {
    last = args;
    render?.(...args);
  };
}

export function museumScene(
  track: HTMLElement,
  mount: (svg: SVGSVGElement) => (step: number, time: number) => void,
) {
  const render = composition(track, mount);
  const captions = [...track.querySelectorAll<HTMLElement>('.beats li')];
  const starts = captions.map((item) => Number(item.dataset.start));
  const caption = beats(track.querySelector('.beats'), starts);
  const ticks = track.querySelectorAll('.ticks span');
  if (!motion()) {
    render(starts.length - 1, 1);
    return;
  }
  // Leave room for the longest caption and a legible drawing, including in the taller portrait layout.
  const short = matchMedia('(height < 38rem), (width <= 40rem) and (height < 45rem)');
  let previous = -1;
  function paint(progress: number) {
    const step = starts.findLastIndex((start) => progress >= start);
    if (previous !== step) {
      track.dataset.step = String(step);
      caption(progress);
      ticks[previous]?.removeAttribute('aria-current');
      ticks[step].setAttribute('aria-current', 'step');
      previous = step;
    }
    render(step, part(progress, starts[step], starts[step + 1] ?? 1));
  }
  function layout() {
    track.toggleAttribute('data-still', short.matches);
    if (short.matches) paint(1);
  }
  layout();
  short.addEventListener('change', layout);
  scrollScene(track, (progress) => {
    if (!short.matches) paint(progress);
  });
}

export function animateAlcove(svg: SVGSVGElement) {
  const { doors, dialog, dim, barrier } = parts(svg, ['doors', 'dialog', 'dim', 'barrier']);
  const prompt = dialog.querySelector('[data-prompt]')!;
  const leaves = svg.querySelectorAll('[data-hinge]');
  const glints = svg.querySelectorAll('[data-glint]');
  const strands = svg.querySelectorAll('[data-rope] path');
  let lastDrop = -1;
  return (close: number, glint: number, drop: number) => {
    const visible = Math.min(1, close * 5);
    set(doors, 'opacity', visible);
    set(dialog, 'opacity', visible);
    // Get the opaque paper over the underlying plaques before any new type appears.
    set(prompt, 'opacity', Math.max(0, Math.min(1, close * 8 - 1.6)));
    for (const door of leaves)
      set(door, 'transform', `skewY(${22 * (1 - close)}) scale(${0.04 + 0.96 * close} 1)`);
    for (const streak of glints) {
      set(streak, 'opacity', 0.34 * Math.sin(Math.PI * glint));
      set(streak, 'transform', `translate(0 ${glint * 80 - 18})`);
    }
    set(dim, 'opacity', 0.73 * close);
    set(barrier, 'opacity', visible);
    if (lastDrop === drop) return;
    lastDrop = drop;
    // A catenary keeps the two ends fastened while the centre settles.
    const chain = Array.from({ length: 33 }, (_, index) => {
      const fraction = (index - 16) / 16;
      const depth = (84 * drop * (Math.cosh(1) - Math.cosh(fraction))) / (Math.cosh(1) - 1);
      return `${fraction * 316},${depth}`;
    });
    for (const strand of strands) set(strand, 'd', 'M' + chain.join('L'));
  };
}

export function printer(svg: SVGSVGElement) {
  const { speech, curl, 'ribbon-path': path } = parts(svg, ['speech', 'curl', 'ribbon-path']);
  const feed = route(path);
  const length = (path as SVGPathElement).getTotalLength();
  let last = -1;
  return (words: string, out = 1) => {
    if (last !== out) {
      last = out;
      const tip = feed(out);
      set(path, 'stroke-dasharray', `${out * length} ${length + 1}`);
      set(curl, 'transform', `translate(${tip.x} ${tip.y})`);
      set(curl, 'opacity', Math.min(1, out * 10));
    }
    // Keep the first letters on paper while the free end unfurls.
    const printed = Math.ceil(words.length * part(out, 0.9, 1));
    write(speech, words.slice(0, printed));
  };
}

export function cue(time: number, interval: readonly [number, number]) {
  return part(time, ...interval);
}
