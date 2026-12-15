import { easeInOut, motion, part } from '../../scripts/scenes';
import { at, clockwork, composition, pathSampler, rig, set, spring } from './scene';

const scenes = [
  [0, 'A guest note turns into a moving hand.'],
  [2.5, 'The hand lifts a key card off its hook.'],
  [5.2, 'The wristband from 412 opens 413.'],
  [7.56, 'A crate reaches the office keys.'],
  [9.94, 'Three envelopes leave the hotel.'],
] as const;
const end = 12.2;
const edges = [...scenes.map(([start]) => start), end];
const stills = scenes.map((_, i) => (scenes[i + 1] ? scenes[i + 1][0] - 0.01 : end));

function night(svg: SVGSVGElement) {
  const { get, move, fade, path, small } = rig(svg);
  const slide = path('slide'),
    climb = path('climb'),
    exit = path('exit'),
    trace = path('thread');
  const threadLength = (get('thread') as SVGPathElement).getTotalLength();
  const routes = [...svg.querySelectorAll<SVGPathElement>('[data-post]')].map(pathSampler);
  const mail = svg.querySelectorAll('[data-mail]');
  const fingers = clockwork(get('thief'));
  const scraps = [...get('scrap').children];
  const origin = exit(0);
  const loci = small
    ? [
        [135, 203],
        [223, 210],
        [164, 113],
        [65, 408],
        [317, 270],
      ]
    : [
        [274, 328],
        [428, 340],
        [405, 180],
        [319, 533],
        [759, 434],
      ];

  return (t: number) => {
    const u = (a: number, b: number) => part(t, a, b);
    const travel = (a: number, b: number) => easeInOut(u(a, b));
    const approach = travel(0.1, 1.1),
      assembly = u(1.05, 2.25);
    const ascend = travel(2.5, 3.46),
      leave = travel(3.65, 5.15);
    const slip = slide(approach),
      thief = ascend < 1 ? climb(ascend) : exit(leave);
    const thread = u(8.36, 9.85),
      tip = trace(thread);
    const drops = routes.map((route, i) => {
      const p = u(10 + i * 0.43, 11.1 + i * 0.43);
      return { p, pos: route(p ** 1.6) };
    });
    move('slip', at(slip.x, slip.y) + ` rotate(${-18 * (1 - approach)})`);
    fade('slip', 1 - u(1.1, 1.47));
    fade('scrap', u(0.95, 1.25) * (1 - u(1.85, 2.21)));
    scraps.forEach((letter, i) => {
      const p = part(assembly, i * 0.061, 0.61 + i * 0.061);
      const x = (i - 3) * (small ? 8 : 13) * (1 - 0.7 * p);
      const y = Math.sin(p * Math.PI) * (small ? 34 : 60);
      set(letter, 'transform', at(slip.x + x, slip.y - y) + ` rotate(${p * 270})`);
    });
    fade('thief', u(1.8, 2.24));
    move(
      'thief',
      at(thief.x, thief.y) +
        ` rotate(${15 * Math.sin(ascend * Math.PI * 6)}) scale(${Math.max(0.82, spring(u(1.78, 2.51)))})`,
    );
    fingers(u(2.1, 3.3), u(2.45, 5.12), u(1.78, 2.32));
    move(
      'access',
      at(leave ? thief.x : origin.x, leave ? thief.y : origin.y) +
        ` rotate(${leave * -17})`,
    );
    move('arm', `rotate(${57 - 68 * spring(u(5.25, 6.12))})`);
    fade('unlocked', u(5.89, 6.25));
    const open = spring(u(6.18, 7.54));
    fade('number', 1 - u(6.18, 6.23));
    move('door', `skewY(${-14 * open}) scale(${1 - 0.68 * open} 1)`);
    const lid = spring(u(7.62, 8.9));
    move('lid', `skewX(${-30 * lid}) scale(1 ${1 - 2.7 * lid})`);
    set(get('thread'), 'stroke-dasharray', `${threadLength * thread} ${threadLength + 1}`);
    fade('tip', u(8.35, 8.6));
    move('tip', at(tip.x, tip.y));
    drops.forEach(({ p, pos }, i) => {
      set(mail[i], 'opacity', part(p, 0, 0.08));
      set(mail[i], 'transform', at(pos.x, pos.y) + ` rotate(${Math.sin(p * 18) * 10 + i * 4})`);
    });
    const i = Math.min(
      4,
      edges.findLastIndex((start) => t >= start),
    );
    move('focus', at(loci[i][0], loci[i][1]));
    fade('focus', 0.35 * Math.sin(Math.PI * u(edges[i], edges[i + 1])));
  };
}

export function shift(root: HTMLElement) {
  const paint = composition(root, night);
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const idle = root.querySelector<HTMLButtonElement>('[data-idle]')!;
  const line = root.querySelector<HTMLElement>('[role=status]')!;
  let elapsed = motion() ? 0 : end,
    last = 0,
    frame = 0,
    index = -1;
  let playing = false,
    visible = false,
    paused = false;
  const start = play.textContent!;
  function update() {
    paint(elapsed);
    const scene = scenes.findLastIndex(([time]) => elapsed >= time);
    if (index !== scene) {
      line.textContent = scenes[scene][1];
      index = scene;
    }
    if (elapsed === end) {
      playing = false;
      play.textContent = 'Replay night shift';
    }
  }
  function tick(now: number) {
    if (last) elapsed = Math.min(end, elapsed + (now - last) / 1000);
    last = now;
    update();
    if (playing) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const on = visible && !document.hidden;
    root.toggleAttribute('data-live', on && !paused && motion());
    if (on && playing) frame = requestAnimationFrame(tick);
  }
  paint(elapsed);
  play.hidden = false;
  idle.hidden = !motion();
  play.addEventListener('click', () => {
    if (!motion()) {
      elapsed = stills[(index + 1) % stills.length];
      play.textContent = 'Next scene';
      update();
      return;
    }
    if (elapsed === end) elapsed = 0;
    playing = !playing;
    play.textContent = playing ? 'Pause night shift' : elapsed ? 'Resume night shift' : start;
    sync();
  });
  idle.addEventListener('click', () => {
    paused = !paused;
    idle.textContent = paused ? 'Resume idle motion' : 'Pause idle motion';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
}

export function passLight(root: HTMLElement, head: HTMLElement) {
  if (!motion()) return;
  const light = root.querySelector<HTMLElement>('.handoff')!;
  // Start at the actual wrist, even if the reader paused before the tap.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      const lamp = [...root.querySelectorAll('[data-band]')].find((el) => el.getBoundingClientRect().width);
      if (!lamp) return;
      const band = lamp.getBoundingClientRect();
      const box = root.getBoundingClientRect();
      const target = head.querySelector('b')!.getBoundingClientRect();
      const x = band.left + band.width / 2 - box.left,
        y = band.top + band.height / 2 - box.top;
      const dx = target.left + target.width / 2 - box.left,
        dy = target.top + target.height / 2 - box.top;
      light.animate(
        [
          { transform: `translate(${x}px,${y}px)`, opacity: 1 },
          { transform: `translate(${dx}px,${dy}px)`, opacity: 0.93, offset: 0.83 },
          { transform: `translate(${dx}px,${dy}px) scale(2)`, opacity: 0 },
        ],
        { duration: 380, easing: 'cubic-bezier(.3,.15,.22,1)' },
      );
      observer.disconnect();
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  observer.observe(head);
}
