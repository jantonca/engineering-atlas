import { easeInOut, part } from '../../scripts/scenes';
import { composition, parts, route, set, spring, torch, write } from './scene';

const stops = [
  ['Search rooms, edit text', 'The torch rests on Search rooms.'],
  ['', 'The torch skips Step-free only. The audio guide is silent.'],
  ['Remove Map Room, button', 'The torch reaches Remove Map Room.'],
  ['Remove Map Room? Dialog', 'Glass doors close and the hall goes dark.'],
  ['…', 'The visitor confirms. The exhibit disappears. The torch wavers over the empty plinth.'],
];

function animate(svg: SVGSVGElement) {
  const obj = parts(svg, ['search','skip','lost','exit','orbit','planet','exhibit','tail','map-tag','dust',
    'doors','dim','barrier','speech','ribbon-path','curl']);
  const leaves = svg.querySelectorAll('[data-hinge]');
  const glints = svg.querySelectorAll('[data-glint]');
  const rope = svg.querySelectorAll('[data-rope] path');
  const [search,skip,lost,exit,orbit,feed] = [obj.search,obj.skip,obj.lost,obj.exit,obj.orbit,obj['ribbon-path']].map(route);
  const length = (obj['ribbon-path'] as SVGPathElement).getTotalLength();
  const shine = torch(svg);
  const scale = svg.hasAttribute('data-portrait') ? .55 : 1;
  let last = -1, lastDrop = -1;
  return (progress: number, clock: number) => {
    const planet = orbit(clock/42 % 1);
    set(obj.planet,'transform',`translate(${planet.x} ${planet.y})`);
    set(obj.tail,'transform',`rotate(${-19*Math.sin(Math.PI*part(clock%4,.1,.42))})`);
    const start = part(progress,0,.45);
    const pass = easeInOut(part(progress,1.15,2.29));
    const lift = part(progress,4.05,4.74);
    const point = progress <= 1 ? search(.57+.43*easeInOut(start)) : progress <= 4 ? skip(pass) : lost(part(progress,4.12,4.98));
    const flicker = .96+.04*Math.sin(clock*5);
    const spread = part(progress,.12,.4)*part(1.32-progress,0,.25) + part(progress,2,2.31)*part(4.45-progress,0,.42);
    shine(point, .25*Math.abs(Math.sin(Math.PI*(pass+start))) + spread*(scale < 1 ? 1.59 : .91), flicker*(1-.85*part(progress,1.2,1.5)*part(2.26-progress,0,.46)));
    set(obj.dust,'transform',`translate(${point.x} ${point.y}) scale(${scale}) rotate(${clock*4})`);
    set(obj.dust,'opacity',.48+.22*Math.sin(clock*2));
    if (progress === last) return;
    last = progress;

    const close = spring(part(progress,3,3.45)) * (1-easeInOut(part(progress,4,4.32)));
    set(obj.doors,'opacity',Math.min(1,close*6));
    for (const door of leaves) set(door,'transform',`skewY(${22*(1-close)}) scale(${.04+.96*close} 1)`);
    const glint = part(progress,3.21,3.86);
    for (const streak of glints) {
      set(streak,'opacity',.48*Math.sin(Math.PI*glint));
      set(streak,'transform',`translate(0 ${glint*120-40})`);
    }
    set(obj.dim,'opacity',.68*close);
    set(obj.barrier,'opacity',Math.min(1,close*3));
    const drop = 84*spring(part(progress,3.12,3.81));
    // Sample a hanging chain. Its ends stay fastened as the centre settles.
    if (lastDrop !== drop) {
      lastDrop = drop;
      const chain = Array.from({length:33},(_,i) => {
        const u = (i-16)/16;
        return `${u*316},${drop*(Math.cosh(1)-Math.cosh(u))/(Math.cosh(1)-1)}`;
      });
      for (const strand of rope) set(strand,'d','M'+chain.join('L'));
    }
    const p = exit(easeInOut(lift));
    set(obj.exhibit,'transform',`translate(${p.x} ${p.y}) rotate(${-32*lift})`);
    set(obj['map-tag'],'opacity',1-part(lift,0,.32));

    const step = Math.min(4,Math.floor(progress));
    const t = progress-step;
    const line = stops[step][0];
    const out = progress < .15 ? 1-part(progress,0,.15) : step === 1 ? 0 : part(t,.15,.45)*(step === 4 ? 1 : 1-part(t,.89,1));
    const tip = feed(out);
    set(obj['ribbon-path'],'stroke-dasharray',`${out*length} ${length+1}`);
    set(obj.curl,'transform',`translate(${tip.x} ${tip.y})`);
    set(obj.curl,'opacity',part(out,0,.1));
    write(obj.speech, !progress ? 'Museum of Small Machines' : out === 1 ? line.slice(0,Math.ceil(line.length*part(t,.45,.72))) : '');
  };
}

export function tour(root: HTMLElement) {
  const play = root.querySelector('button')!;
  const pauseLife = root.querySelector<HTMLButtonElement>('[data-idle]')!;
  const status = root.querySelector<HTMLElement>('[role=status]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const render = composition(root, animate);
  let visible = false, running = false, idle = true, started = false;
  let progress = reduced.matches ? 5 : 0, clock = 0, frame = 0, prior = 0, announced = -1;
  const draw = () => {
    render(progress, clock);
    const step = Math.min(4, Math.floor(progress));
    if (started && (step === 1 || progress-step >= .45) && announced !== step) {
      announced = step;
      write(status, stops[step].join(' '));
    }
  };
  const labels = () => {
    play.textContent = !started ? 'Start the tour' : progress === 5 ? 'Replay tour'
      : reduced.matches ? 'Next stop' : running ? 'Pause tour' : 'Resume tour';
    if (document.activeElement === pauseLife && (reduced.matches || progress === 5)) play.focus({ preventScroll: true });
    pauseLife.hidden = reduced.matches || progress === 5;
    pauseLife.textContent = idle ? 'Pause idle motion' : 'Resume idle motion';
  };
  const tick = (now: number) => {
    const dt = prior ? Math.min((now-prior)/1000,.08) : 0;
    prior = now;
    if (idle) clock += dt;
    if (running) progress = Math.min(5, progress+dt/2.35);
    draw();
    if (progress === 5) { running = false; labels(); frame = 0; return; }
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    prior = 0;
    draw();
    labels();
    if (visible && !document.hidden && !reduced.matches && progress < 5 && (running || idle)) frame = requestAnimationFrame(tick);
  };
  play.hidden = false;
  play.addEventListener('click', () => {
    started = true;
    if (progress === 5) { progress = 0; announced = -1; status.textContent = ''; }
    if (reduced.matches) progress = progress >= 3 ? 5 : progress + (progress ? 1 : .8);
    else running = !running;
    sync();
  });
  pauseLife.addEventListener('click', () => { idle = !idle; sync(); });
  reduced.addEventListener('change', () => { running = false; started = false; progress = reduced.matches ? 5 : 0; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(root);
  sync();
}
