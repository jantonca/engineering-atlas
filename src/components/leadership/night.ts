import { motion, easeInOut, part } from '../../scripts/scenes';
import { at, composition, rig, set, spring } from './scene';

const scenes = [
  [0, 'The grower puts a hold on Tuesday 24 March.'],
  [1.6, 'Web and trade mark Tuesday. Kiosks must wait for a release.'],
  [4.7, 'A kiosk promises Tuesday. The courier leaves.'],
  [7.6, 'Frost damage. That spring, 38 orders needed replacements.'],
  [9.8, 'Three teams. Which calendar can a customer trust?'],
] as const;
const end = 11.6;

function animate(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const slips = all('slip'),
    crosses = all('cross'),
    pins = all('tack');
  const routes = slips.map((_, i) => path('slip' + i));
  const grown = get('grown'),
    pin = get('pin'),
    frost = get('frost'),
    morning = get('morning');
  const shutter = get('shutter'),
    courier = get('courier'),
    load = get('load'),
    trolley = get('return'),
    tally = get('tally');
  const road = path('courier'),
    ramp = path('load'),
    back = path('return');
  const lamps = all('lamp'),
    light = all('lit');
  const size = Number(courier.dataset.size);
  return (time: number) => {
    const t = (a: number, b: number) => part(time, a, b);
    const press = spring(t(0.12, 1.1));
    set(pin, 'transform', at(22 * (1 - press), -61 * (1 - press)) + ` scale(${1.9 - 0.9 * press})`);
    set(pin, 'opacity', t(0, 0.23));
    set(grown, 'opacity', 1 - t(1.4, 2.2) + t(9.8, 10.85));
    set(frost, 'opacity', 0.35 + 0.65 * t(1, 7.3));
    slips.forEach((slip, i) => {
      const start = 1.6 + i * 0.356;
      const p = easeInOut(t(start, start + 1.35));
      set(slip, 'transform', routes[i](p) + ` rotate(${Math.sin(p * 7) * 28 * (1 - p)}) scale(${slip.dataset.size})`);
      set(slip, 'opacity', t(start, start + 0.15));
      if (i === 2) return;
      set(pins[i], 'opacity', t(start + 1.27, start + 1.42));
      set(crosses[i], 'stroke-dashoffset', 1 - t(start + 1.42, start + 1.91));
    });
    const leave = t(5.98, 7.255) ** 2;
    const van = road(leave);
    const lift = easeInOut(t(4.82, 5.92));
    set(courier, 'opacity', 1);
    set(shutter, 'transform', at(0, -58 * t(4.7, 5.16)));
    set(courier, 'transform', van + ` scale(${size})`);
    set(load, 'opacity', t(4.7, 4.87));
    set(load, 'transform', (lift < 1 ? ramp(lift) : van + at(-43 * size, -4 * size)) + ` scale(${size})`);
    set(morning, 'opacity', t(7.52, 8.67));
    set(trolley, 'transform', back(easeInOut(t(7.6, 8.94))) + ` scale(${size})`);
    set(tally, 'opacity', t(8.51, 9.18));
    lamps.forEach((lamp, i) => {
      const p = spring(t(9.8 + i * 0.15, 11.1 + i * 0.15));
      set(lamp, 'transform', `rotate(${(small ? -90 : -83) * p})`);
      set(light[i], 'opacity', p);
    });
  };
}

export function night(root: HTMLElement) {
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const pause = root.querySelector<HTMLButtonElement>('[data-idle]')!;
  const line = root.querySelector<HTMLElement>('[role=status]')!;
  const draw = composition(root, animate);
  let time = motion() ? 0 : end,
    previous = 0,
    frame = 0;
  let running = false,
    idle = true,
    visible = false;
  function update() {
    draw(time);
    const i = scenes.findLastIndex(([start]) => time >= start);
    if (line.textContent !== scenes[i][1]) line.textContent = scenes[i][1];
    if (time === end) {
      running = false;
      play.textContent = 'Replay frost night';
    }
  }
  function tick(now: number) {
    if (previous) time = Math.min(end, time + (now - previous) / 1000);
    previous = now;
    update();
    if (running) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    const active = visible && !document.hidden && motion();
    root.toggleAttribute('data-live', active && idle);
    if (active && running) frame = requestAnimationFrame(tick);
  }
  if (motion()) draw(0);
  play.hidden = false;
  pause.hidden = !motion();
  play.addEventListener('click', () => {
    if (!motion()) {
      const next = (scenes.findLastIndex(([start]) => time >= start) + 1) % scenes.length;
      time = next === scenes.length - 1 ? end : scenes[next + 1][0] - 0.01;
      play.textContent = 'Next picture';
      update();
      return;
    }
    if (time === end) time = 0;
    running = !running;
    play.textContent = running ? 'Pause frost night' : 'Resume frost night';
    sync();
  });
  pause.addEventListener('click', () => {
    idle = !idle;
    pause.textContent = idle ? 'Pause idle motion' : 'Resume idle motion';
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root.querySelector('.art')!);
  document.addEventListener('visibilitychange', sync);
}
