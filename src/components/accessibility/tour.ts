import { easeInOut } from '../../scripts/scenes';
import { animateAlcove, composition, cue, parts, printer, route, set, spring, torch, write } from './scene';

const timeline = {
  seconds: 3.2,
  stills: [0.8, 1.8, 2.8, 3.8, 5],
  search: [0, 0.44],
  skip: [1.1, 2.3],
  fade: [1.1, 1.45],
  arrive: [2, 2.32],
  doorsClose: [3, 3.37],
  glint: [3.1, 3.68],
  drop: [3.12, 3.8],
  cancel: [3, 3.32],
  confirm: [4, 4.2],
  open: [4.22, 4.53],
  lift: [4.35, 4.86],
  lost: [4.26, 4.99],
  // Finish printing before the halfway point so each line holds for over 1.2 seconds.
  feed: [0.02, 0.19],
  print: [0.19, 0.46],
  retract: [0.94, 1],
  tail: [0.1, 0.42],
} as const;
const stops = [
  ['Search rooms, edit text', 'The torch rests on Search rooms.'],
  ['', 'The torch skips Step-free only. The audio guide is silent.'],
  ['Remove Automata Hall, button', 'The torch reaches the songbird’s Remove button.'],
  ['Remove Automata Hall? Dialog', 'Glass doors close. Focus moves to Cancel.'],
  ['…', 'The visitor confirms. The torch wavers over the empty plinth.'],
];

function animate(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'ring',
    'search',
    'skip',
    'cancel',
    'confirm',
    'lost',
    'exit',
    'orbit',
    'planet',
    'exhibit',
    'tail',
    'dust',
    'pool',
  ]);
  const [search, skip, cancel, confirm, lost, exit, orbit] = [
    obj.search,
    obj.skip,
    obj.cancel,
    obj.confirm,
    obj.lost,
    obj.exit,
    obj.orbit,
  ].map(route);
  const shine = torch(svg),
    doors = animateAlcove(svg),
    print = printer(svg);
  const small = svg.hasAttribute('data-portrait');
  const scale = small ? 0.94 : 1.38;
  let last = -1;
  return (progress: number, clock: number) => {
    const planet = orbit((clock / 42) % 1);
    set(obj.planet, 'transform', `translate(${planet.x} ${planet.y})`);
    set(obj.tail, 'transform', `rotate(${-19 * Math.sin(Math.PI * cue(clock % 4, timeline.tail))})`);
    const start = easeInOut(cue(progress, timeline.search));
    const pass = easeInOut(cue(progress, timeline.skip));
    const select = easeInOut(cue(progress, timeline.cancel));
    const choose = easeInOut(cue(progress, timeline.confirm));
    const wander = cue(progress, timeline.lost);
    const point = wander
      ? lost(wander)
      : choose
        ? confirm(choose)
        : select
          ? cancel(select)
          : pass
            ? skip(pass)
            : search(start);
    const size = small ? 0.55 : 1;
    set(obj.dust, 'transform', `translate(${point.x} ${point.y}) scale(${size}) rotate(${clock * 4})`);
    set(obj.dust, 'opacity', 0.48 + 0.22 * Math.sin(clock * 2));
    set(obj.pool, 'opacity', 0.965 + 0.035 * Math.sin(clock * 5));
    if (progress === last) return;
    last = progress;
    const lit = 1 - cue(progress, timeline.fade) + cue(progress, timeline.arrive);
    const label = pass > 0.5 ? (small ? 184 : 258) : small ? 128 : 194;
    const span = (1 - select) * start * lit * label + select * 102 * scale * (1 - wander);
    shine(
      point,
      Math.max(38, span),
      (small ? 50 : 60) * (1 - select) + 48 * scale * select,
      0.14 + 0.86 * lit - 0.48 * wander,
      0.28 * Math.sin(Math.PI * pass),
    );
    // A resting focus ring belongs on a control, never on the entrance stud.
    set(obj.ring, 'opacity', +(start === 1 && (pass === 0 || pass === 1) && !wander));
    const close = spring(cue(progress, timeline.doorsClose)) * (1 - easeInOut(cue(progress, timeline.open)));
    doors(close, cue(progress, timeline.glint), spring(cue(progress, timeline.drop)));
    const lift = easeInOut(cue(progress, timeline.lift));
    const position = exit(lift);
    set(obj.exhibit, 'opacity', 1 - lift ** 12);
    set(obj.exhibit, 'transform', `translate(${position.x} ${position.y}) rotate(${-32 * lift})`);

    const step = Math.min(4, Math.floor(progress));
    const time = progress - step;
    const line = stops[step][0];
    const out = step === 1 ? 0 : cue(time, timeline.feed) * (step === 4 ? 1 : 1 - cue(time, timeline.retract));
    if (!progress) print('Museum of Small Machines');
    else print(line.slice(0, Math.ceil(line.length * cue(time, timeline.print))), out);
  };
}

export function tour(root: HTMLElement) {
  const play = root.querySelector('button')!;
  const pauseLife = root.querySelector<HTMLButtonElement>('[data-idle]')!;
  const status = root.querySelector<HTMLElement>('[role=status]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const render = composition(root, animate);
  let visible = false,
    running = false,
    idle = true,
    started = false;
  let progress = reduced.matches ? 5 : 0,
    clock = 0,
    frame = 0,
    prior = 0,
    announced = -1;
  const draw = () => {
    render(progress, clock);
    const step = Math.min(4, Math.floor(progress));
    if (started && (step === 1 || progress - step >= timeline.print[1]) && announced !== step) {
      announced = step;
      write(status, stops[step].join(' '));
    }
  };
  const labels = () => {
    play.textContent = !started
      ? 'Start the tour'
      : progress === 5
        ? 'Replay tour'
        : reduced.matches
          ? 'Next stop'
          : running
            ? 'Pause tour'
            : 'Resume tour';
    if (document.activeElement === pauseLife && reduced.matches) play.focus({ preventScroll: true });
    pauseLife.hidden = reduced.matches;
    pauseLife.textContent = idle ? 'Pause idle motion' : 'Resume idle motion';
  };
  const tick = (now: number) => {
    const elapsed = prior ? Math.min((now - prior) / 1000, 0.08) : 0;
    prior = now;
    if (idle) clock += elapsed;
    if (running) progress = Math.min(5, progress + elapsed / timeline.seconds);
    draw();
    if (running && progress === 5) {
      running = false;
      labels();
    }
    if (running || idle) frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    prior = 0;
    draw();
    labels();
    if (visible && !document.hidden && !reduced.matches && (running || idle))
      frame = requestAnimationFrame(tick);
  };
  play.hidden = false;
  play.addEventListener('click', () => {
    started = true;
    if (progress === 5) {
      progress = 0;
      announced = -1;
      status.textContent = '';
    }
    if (reduced.matches) progress = timeline.stills.find((stop) => stop > progress) ?? 5;
    else running = !running;
    sync();
  });
  pauseLife.addEventListener('click', () => {
    idle = !idle;
    sync();
  });
  reduced.addEventListener('change', () => {
    running = false;
    started = false;
    progress = reduced.matches ? 5 : 0;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
  sync();
}
