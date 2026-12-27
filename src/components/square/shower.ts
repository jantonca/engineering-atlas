import { reducedMotion } from '../../scripts/sim';
import plan from './plates/plan.json';
import sprites from './plates/sprites.webp?url';
import rain from './plates/rain.webp?url';
import wet from './plates/wet.webp?url';
import dry from './plates/dry.webp?url';
import { finish, scene, tall, wide } from './paint';

async function image(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw Error('Missing illustration');
  return createImageBitmap(await response.blob());
}

async function painter(canvas: HTMLCanvasElement, phone: MediaQueryList) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw Error('Canvas unavailable');
  const [stone, puddles, ...sheets] = await Promise.all([dry, wet, sprites, rain].map(image));
  const bounds: Record<string, number[]> = plan.bounds;
  const draw = (key: string, x: number, y: number, s = 1, alpha = 1, flip = 1, height = 1) => {
    ctx.globalAlpha = alpha;
    if (key === 'dry' || key === 'wet') {
      ctx.drawImage(key === 'dry' ? stone : puddles, 0, -150);
      return;
    }
    const [u, v, w, h, dx, dy, resolution, index] = bounds[key];
    const scale = s / resolution;
    if (flip === -1) ctx.scale(-1, 1);
    ctx.drawImage(sheets[index], u, v, w, h, flip * x + dx * s, y + dy * s * height, w * scale, h * scale * height);
    if (flip === -1) ctx.scale(-1, 1);
  };
  const compose = () => {
    const view = phone.matches ? tall : wide;
    const scale = phone.matches ? 1.4 : 1.1;
    canvas.width = view.w * scale;
    canvas.height = phone.matches ? view.h * scale : 900;
    ctx.setTransform(scale, 0, 0, canvas.height / view.h, -view.x * scale, -view.y * scale);
    return scene(plan, phone.matches);
  };
  let paint = compose();
  phone.addEventListener('change', () => { paint = compose(); });
  return (time: number, server: boolean) => paint(draw, time, server);
}

export async function shower(hero: HTMLElement) {
  const get = <T extends HTMLElement>(selector: string) => hero.querySelector<T>(selector)!;
  const canvas = get<HTMLCanvasElement>('canvas');
  const pause = get<HTMLButtonElement>('.pause');
  const controls = get('.segmented');
  const views = [...controls.querySelectorAll('button')];
  const story = get('.story p');
  const result = get('.server');
  const status = get('[role="status"]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 760px), (max-aspect-ratio: 6/5)');
  let paint: Awaited<ReturnType<typeof painter>>;
  try {
    paint = await painter(canvas, phone);
  } catch {
    // Keep the complete illustration and its text if a layer failed to decode.
    hero.classList.add('still');
    return;
  }
  let t = reducedMotion() ? finish : 0;
  let server = false;
  let paused = false;
  let visible = false;
  let frame = 0;
  let last = 0;

  const show = () => {
    paint(t, server);
    if (t >= finish && controls.hidden) controls.hidden = false;
  };
  function tick(now: number) {
    if (last) t += Math.min(.05, (now - last) / 1000);
    last = now;
    show();
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!canvas.hidden && !paused && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
  }
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    resume();
  });
  views.forEach((button, i) => button.addEventListener('click', () => {
    if (server === Boolean(i)) return;
    server = Boolean(i);
    story.classList.toggle('absent', server);
    result.hidden = !server;
    views.forEach((view, j) => view.setAttribute('aria-pressed', String(j === i)));
    show();
    status.textContent = (server ? result : story).textContent;
  }));
  function preference() {
    if (motion.matches) {
      t = Math.max(finish, t);
      show();
      if (document.activeElement === pause) views[Number(server)].focus({ preventScroll: true });
    }
    pause.hidden = motion.matches;
    resume();
  }
  motion.addEventListener('change', preference);
  document.addEventListener('visibilitychange', resume);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  }).observe(hero);
  phone.addEventListener('change', show);
  // Keep the still on screen while the browser uploads the first frame.
  show();
  await new Promise(requestAnimationFrame);
  canvas.hidden = false;
  preference();
}
