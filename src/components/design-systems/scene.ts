import { beats, motion, part, scrollScene } from '../../scripts/scenes';
// Guide 10's SVG helpers are independent of its drawings and timing.
import { composition } from '../leadership/scene';
export { at, composition, rig, set, show, spring, write } from '../leadership/scene';

export function worksScene(track: HTMLElement, mount: Parameters<typeof composition>[1]) {
  if (!motion()) return;
  const list = track.querySelector<HTMLElement>('.beats')!;
  const starts = [...list.querySelectorAll('li')].map((li) => Number(li.dataset.start));
  const caption = beats(list, starts);
  const ticks = track.querySelectorAll('.ticks span');
  const draw = composition(track, mount);
  const short = matchMedia('(height < 38rem), (width <= 40rem) and (height < 45rem)');
  let previous = -1;
  let progress = 0;
  function update() {
    const p = short.matches ? 1 : progress;
    const index = starts.findLastIndex((start) => p >= start);
    if (index !== previous) {
      caption(p);
      ticks[previous]?.removeAttribute('aria-current');
      ticks[index].setAttribute('aria-current', 'step');
      track.dataset.step = String(index);
      previous = index;
    }
    draw(index + part(p, starts[index], starts[index + 1] ?? 1));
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
