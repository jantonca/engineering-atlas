import { easeInOut, part, motion } from '../../scripts/scenes';
import { amber, copied, graphite, paper } from './palette';
import { at, composition, rig, set, show, spring, write } from './scene';

function shift(svg: SVGSVGElement) {
  const { get, all, small, path } = rig(svg);
  const tray = get('tray'),
    route = path('tray'),
    drawer = get('drawer');
  const lamps = all('lamp'),
    labels = all('mark'),
    displays = all('display'),
    rings = all('outline');
  const phone = get('request'),
    thumb = get('thumb'),
    tally = get('tally');
  const pointer = get('pointer'),
    owner = get('owner'),
    legs = all('leg'),
    arm = get('arm');
  const interior = get('interior'),
    dome = get('dome'),
    beams = get('beams');
  const lit = interior.getAttribute('fill')!;
  const unlit = lit.replace('cabin', 'windscreen');
  const detents = get('detents');
  const light = get('drawer-light'),
    lock = get('lock-light');
  const patch = get('patch'),
    reports = get('reports');
  return (time: number) => {
    const t = (a: number, b: number) => part(time, a, b);
    const out = easeInOut(t(0.12, 2.24));
    set(tray, 'transform', route(out));
    set(drawer, 'transform', at(0, -(small ? 2 : 8) * Math.sin(out * Math.PI)));
    set(light, 'opacity', 0.45 + 0.46 * (1 - t(0.4, 2.2) + t(11.7, 12.9)));
    lamps.forEach((lamp, i) => {
      const on = time >= 2.78 + i * 0.07;
      set(lamp, 'fill', on ? (i >= 16 ? '#68ffbf' : '#ff7a73') : '#354151');
      show(labels[i], on);
    });
    const night = time >= 5.65;
    set(detents, 'stroke', night ? paper : graphite);
    set(beams, 'opacity', time === 0 ? 1 : t(5.45, 5.82));
    displays.forEach((screen, i) => {
      set(screen, 'fill', night ? graphite : paper);
      set(rings[i], 'stroke', night && screen.dataset.display !== '2' ? amber : copied);
    });
    const tap = spring(t(8.04, 8.61));
    const walk = easeInOut(t(8.64, 10.45));
    set(thumb, 'cx', 20 * tap - 10);
    set(phone, 'fill', tap > 0.5 ? '#008778' : '#586378');
    const angle = -20 * Math.sin(t(7.9, 8.4) * Math.PI) + 24 * walk;
    set(arm, 'transform', `rotate(${angle} 3 -54)`);
    const stride = Math.sin(8 * Math.PI * walk);
    const x = small ? 259 + 69 * walk : 611 + 179 * walk,
      y = (small ? 560 : 660) - Math.abs(stride) * 4;
    const scale = small ? 0.72 : 1,
      radians = (angle * Math.PI) / 180;
    set(owner, 'transform', at(x, y) + (small ? ' scale(.72)' : ''));
    // Follow the handset around the moving elbow.
    const tipX = x + scale * (3 + 23 * Math.cos(radians) + 3 * Math.sin(radians));
    const tipY = y + scale * (-54 + 23 * Math.sin(radians) - 3 * Math.cos(radians));
    set(pointer, 'd', `M${small ? '235 496Q260 517' : '557 586Q653 550'} ${tipX} ${tipY}l-7-6m7 6-9 2`);
    legs.forEach((leg, i) => set(leg, 'transform', `rotate(${(i ? 1 : -1) * (9 + 18 * stride)} 0 -33)`));
    set(interior, 'fill', time >= 8.2 ? lit : unlit);
    set(dome, 'opacity', t(8.2, 8.6));
    set(lock, 'opacity', t(8.2, 8.6) * 0.58 + t(11.7, 12.9) * 0.42);
    const fixed = spring(t(11.7, 12.45));
    set(patch, 'transform', at(small ? 39 : 47, small ? 45 : 65) + ` scale(1 ${fixed})`);
    write(reports, time >= 11.7 ? '2 days' : '');
    write(tally, String(Math.round(41 * t(8.9, 10.62))));
  };
}

function circuit(svg: SVGSVGElement) {
  const car = svg.querySelector('[data-racer]')!;
  const road = svg.querySelector<SVGPathElement>('[data-road]')!;
  const belt = svg.querySelector('[data-belt]')!;
  const length = road.getTotalLength();
  return (seconds: number) => {
    const d = ((seconds / 22 + 0.6) % 1) * length;
    const a = road.getPointAtLength(d);
    const b = road.getPointAtLength((d + 1) % length);
    set(car, 'transform', at(a.x, a.y) + ` rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`);
    set(belt, 'stroke-dashoffset', -seconds * 10);
  };
}

export function startShift(root: HTMLElement) {
  if (!motion()) return;
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const pause = root.querySelector<HTMLButtonElement>('[data-idle]')!;
  const line = root.querySelector<HTMLElement>('[role=status]')!;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-time]')];
  const paint = composition(root, shift);
  const loop = composition(root, circuit);
  const end = 15;
  let elapsed = 0,
    idleTime = 0,
    frame = 0,
    last = 0;
  let running = false,
    idle = true,
    visible = false;

  function tick(now: number) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    if (idle && !running) loop((idleTime += dt));
    if (running) {
      elapsed = Math.min(end, elapsed + dt);
      if (elapsed >= 5.45 && idle && !(elapsed > 7.8 && elapsed < 11.7)) loop((idleTime += dt));
      paint(elapsed);
      write(line, steps.findLast((step) => elapsed >= Number(step.dataset.time))!.textContent!);
      if (elapsed === end) {
        running = false;
        play.textContent = 'Replay the shift';
      }
    }
    if (running || idle) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const live = visible && !document.hidden;
    root.toggleAttribute('data-live', live && idle);
    if (live && (running || idle)) frame = requestAnimationFrame(tick);
  }
  paint(0);
  loop(0);
  play.hidden = pause.hidden = false;
  play.addEventListener('click', () => {
    if (elapsed === end) elapsed = 0;
    running = !running;
    if (running && matchMedia('(max-width:64rem)').matches) {
      const top = root.querySelector('.controls')!.getBoundingClientRect().top;
      window.scrollBy({ top: top - 68, behavior: 'instant' });
    }
    play.textContent = running ? 'Pause the shift' : 'Resume the shift';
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
