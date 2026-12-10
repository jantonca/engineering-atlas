import { beats, motion, part, scrollScene } from '../../scripts/scenes';

export const backOut = (t: number) => 1 + 2.6 * (t - 1) ** 3 + 1.6 * (t - 1) ** 2;

export function visibleKitchen(el: HTMLElement) {
  const observer = new IntersectionObserver(([entry]) => {
    el.classList.toggle('is-visible', entry.isIntersecting);
  });
  observer.observe(el);
}

export function kitchenScene(name: string, mount: (svg: SVGSVGElement, portrait: boolean) =>
  (step: number, local: number) => void) {
  const track = document.querySelector<HTMLElement>(`[data-kitchen-scene="${name}"]`);
  if (!track) return;
  visibleKitchen(track);

  const art = track.querySelector<HTMLElement>('.kitchen-art')!;
  const landscape = art.querySelector<SVGSVGElement>('svg[data-landscape]')!;
  const portrait = art.querySelector<SVGSVGElement>('svg[data-portrait]');
  const wide = mount(landscape, false);
  const narrow = portrait && mount(portrait, true);
  const captions = [...track.querySelectorAll<HTMLElement>('.beats > li')];
  const cues = [...track.querySelectorAll('.cue-tick')];
  const starts = captions.map(({ dataset }) => Number(dataset.start));
  const markBeat = beats(track.querySelector('.beats'), starts);

  let progress = 1;
  let previous = -1;
  let usePortrait = art.clientWidth < 576;
  const draw = (p: number) => {
    progress = p;
    const step = starts.findLastIndex((start) => p >= start);
    if (step !== previous) {
      track.dataset.step = String(step);
      markBeat(p);
      cues[previous]?.removeAttribute('aria-current');
      cues[step]?.setAttribute('aria-current', 'step');
      if (motion()) captions.forEach((caption, i) => { caption.inert = i !== step; });
      previous = step;
    }
    const render = usePortrait && narrow ? narrow : wide;
    render(step, part(p, starts[step], starts[step + 1] ?? 1));
  };

  new ResizeObserver(([entry]) => {
    const next = entry.contentRect.width < 576;
    if (next === usePortrait) return;
    usePortrait = next;
    draw(progress);
  }).observe(art);
  scrollScene(track, draw);
}

export function elements<T extends string>(svg: SVGSVGElement, keys: readonly T[]) {
  return Object.fromEntries(keys.map(key => [key, svg.querySelector(`[data-${key}]`) as SVGElement])) as Record<T, SVGElement>;
}

export function set(el: Element, name: string, value: string | number) {
  const next = String(value);
  if (el.getAttribute(name) !== next) el.setAttribute(name, next);
}

export function write(el: Element, value: string) {
  if (el.textContent !== value) el.textContent = value;
}

/** The path and prop share a parent. Cache the length and put the prop's local origin on the path. */
export function rider(prop: SVGElement, path: SVGElement, angle: (t: number) => number = () => 0) {
  const route = path as SVGPathElement;
  const length = route.getTotalLength();
  return (t: number) => {
    const { x, y } = route.getPointAtLength(t * length);
    set(prop, 'transform', `translate(${x} ${y}) rotate(${angle(t)})`);
    set(prop, 'data-path-progress', t);
  };
}
