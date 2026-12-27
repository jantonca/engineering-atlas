import { beats, motion, rise, scrollScene } from '../../scripts/scenes';
import { gather, time } from './gather';
import { starts } from './routes';
import { surface, plan, image } from './surface';
import ground from './plates/square.webp?url';

export async function audience(track: HTMLElement) {
  const phone = matchMedia('(max-width: 760px), (max-aspect-ratio: 6/5)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = track.querySelector('canvas')!;
  const { ctx, draw } = await surface(canvas);
  const labels = track.querySelectorAll<HTMLElement>('.label');
  const select = beats(track.querySelector('.beats'), starts);
  let paint: ReturnType<typeof gather>;
  let extra: ImageBitmap;
  let previous = 0;
  let ready = false;

  const render = (progress: number) => {
    if (reduced.matches) return;
    const { beat, t } = time(progress);
    const reverse = progress < previous;
    previous = progress;
    paint((key, x, y, ...args) => {
      if (key === 'square') {
        ctx.globalAlpha = 1;
        ctx.drawImage(extra, x, y, 1600, 2420);
      } else draw(key, x, y, ...args);
    }, ({ x, y, w, h }) => {
      const a = canvas.width/w, b = canvas.height/h;
      ctx.setTransform(a, 0, 0, b, -x*a, -y*b);
    }, progress, reverse);
    select(progress);
    // A reader can stop at any scroll position, including halfway through
    // a fade. Switch the words on at full contrast after each arrival.
    labels.forEach(el => {
      const visible = el.dataset.beat === String(beat);
      const start = Number(el.dataset.at);
      el.style.setProperty('--shown', visible && t >= start ? '1' : '0');
      // In the close-up the visitor chooses the browser before the result.
      const result = Number(el.dataset.result);
      if (result !== start) el.style.setProperty('--outcome', t >= result ? '1' : '0');
    });
  };

  async function compose() {
    if (phone.matches && !extra) extra = await image(ground);
    paint = gather(plan, phone.matches);
    canvas.width = phone.matches ? 900 : 1760;
    canvas.height = phone.matches ? 1520 : 900;
    if (!ready && motion()) {
      ready = true;
      scrollScene(track, render);
    }
    render(previous);
    track.classList.add('ready');
  }
  reduced.addEventListener('change', () => {
    document.documentElement.classList.toggle('motion', !reduced.matches);
    if (!reduced.matches) rise();
    compose();
    dispatchEvent(new Event('resize'));
  });
  phone.addEventListener('change', compose);
  await compose();
}
