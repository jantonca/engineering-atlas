import { easeInOut, part } from '../../scripts/scenes';
import { cue, parts, route, set, spring, torch, write } from './scene';

const timeline = {
  type: [0.04, 0.6],
  hang: [1, 1.36],
  settle: [0.6, 0.74],
  print: [0.72, 0.87],
  queue: [0.22, 0.45],
  separation: 0.225,
  snip: [4, 4.31],
  cut: [4.29, 4.42],
  fall: [4.39, 4.7],
  feed: [4.53, 4.74],
  urgent: [4.74, 4.89],
  retreat: [4.46, 4.64],
} as const;
const failure = 'Couldn’t save your tour. Try again.';

export function speechMotion(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'typed',
    'count',
    'region',
    'live',
    'message',
    'speech',
    'slip',
    'split',
    'snip',
    'scissors',
    'alert',
    'ribbon-path',
  ]);
  const results = [...svg.querySelectorAll('[data-result]')];
  const queue = svg.querySelectorAll('[data-queue]');
  const blades = svg.querySelectorAll('[data-blade]');
  const pieces = svg.querySelectorAll('[data-piece]');
  const bladePath = route(obj.snip);
  const small = svg.hasAttribute('data-portrait');
  const scale = small ? 1 : 1.5;
  const path = obj['ribbon-path'] as SVGPathElement;
  const length = path.getTotalLength();
  torch(svg)(new DOMPoint(small ? 185 : 323, small ? 115 : 65), 308 * scale, 56 * scale);

  return (step: number, time: number) => {
    const progress = step + time;
    const phase = (name: Exclude<keyof typeof timeline, 'separation'>) => cue(progress, timeline[name]);
    const typing = step === 1 || step === 4 ? 3 : cue(time, timeline.type) * 3;
    const letters = Math.ceil(typing);
    const matches = [24, 11, 4, 2];
    const count = matches[letters];
    write(obj.typed, 'clo'.slice(0, letters));
    write(obj.count, count + ' rooms');
    results.forEach((frame, index) => {
      const rank = (index * 7) % 24;
      const crossing = matches.findLastIndex((total) => rank < total);
      const turned = crossing === 3 ? 0 : part(typing, crossing, crossing + 0.84);
      set(frame, 'transform', `scale(${Math.cos((turned * Math.PI) / 2).toFixed(3)} 1)`);
    });
    const hang = spring(phase('hang'));
    set(obj.region, 'transform', `translate(0 ${-32 * (1 - hang)})`);
    set(obj.region, 'opacity', step === 0 ? 0 : Math.min(1, hang));
    const settled = step === 3 ? cue(time, timeline.settle) : +(step === 4);
    const cut = phase('cut');
    write(obj.live, cut === 1 ? 'role="alert"' : 'role="status"');
    const status = step <= 2 ? (letters ? count + ' rooms' : '') : settled === 1 ? '2 rooms match clo' : '';
    write(obj.message, cut === 1 ? failure : status);

    set(obj.slip, 'opacity', +(step < 4));
    const printed = step === 3 ? Math.ceil(status.length * cue(time, timeline.print)) : 0;
    write(obj.speech, step === 0 ? 'c l o'.slice(0, letters * 2) : status.slice(0, printed));
    queue.forEach((item, index) => {
      const queued = cue(time - index * timeline.separation, timeline.queue);
      const distance = (1 - index) * (small ? 99 : 180);
      set(item, 'opacity', step === 2 ? Math.min(1, queued * 2) : 0);
      set(item, 'transform', `translate(${7 - distance} ${(1 - queued) * -18})`);
    });

    const position = bladePath(easeInOut(phase('snip')));
    set(obj.scissors, 'opacity', Math.min(1, phase('snip') * 5) * (1 - phase('retreat')));
    set(obj.scissors, 'transform', `translate(${position.x} ${position.y})`);
    blades.forEach((blade) => set(blade, 'transform', `rotate(${-25 * (1 - spring(cut))})`));
    const fall = phase('fall');
    set(obj.split, 'opacity', step === 4 ? 1 - fall ** 2 : 0);
    pieces.forEach((piece, index) => {
      const side = index ? 1 : -1;
      set(
        piece,
        'transform',
        `translate(${side * 28 * fall} ${183 * fall ** 2}) rotate(${-side * 42 * fall})`,
      );
    });
    const feed = phase('feed');
    set(path, 'opacity', +(feed > 0));
    set(path, 'stroke-dasharray', `${feed * length} ${length + 1}`);
    write(obj.alert, failure.slice(0, Math.ceil(failure.length * phase('urgent'))));
  };
}
