import { easeInOut, lerp } from '../../scripts/scenes';
import { cue, parts, printer, route, set, spring, torch, write } from './scene';

const timeline = {
  slideLeft: [0.78, 0.88],
  slideDown: [0.87, 1],
  blueprint: [1, 1.18],
  underline: [1.04, 1.4],
  circle: [1.4, 1.83],
  penAway: [1.85, 2],
  lamp: [2, 2.045],
  passes: [2.02, 2.76],
  fix: [2.76, 2.83],
  off: [2.77, 2.88],
  torch: [3, 3.08],
  slideUp: [3, 3.08],
  slideRight: [3.07, 3.15],
  mobileSpeech: [3.15, 3.22],
  remove: [3.22, 3.39],
  banner: [3.55, 3.77],
  listen: [4, 4.43],
  railAway: [4.86, 5],
  visit: [5, 5.22],
  stack: [5.44, 5.56],
  process: [5.56, 5.81],
} as const;

export function inspectionMotion(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'shade',
    'plan',
    'pen',
    'check',
    'circle',
    'lamp',
    'scan',
    'counter',
    'scope',
    'reading',
    'walk',
    'comment',
    'process',
    'ring',
  ]);
  const checkpoints = svg.querySelectorAll('[data-checkpoint]');
  const legends = svg.querySelectorAll('[data-legend]');
  const marks = svg.querySelectorAll('[data-found]');
  const flares = svg.querySelectorAll('[data-flare]');
  const positions = Array.from(flares, (node) => node.parentElement!.getAttribute('transform')!).map(
    (transform) => Number(transform.split('(')[1].split(' ')[0]),
  );
  const [check, circle, scan, walk] = [obj.check, obj.circle, obj.scan, obj.walk].map(route);
  const length = (obj.circle as SVGPathElement).getTotalLength();
  const shine = torch(svg),
    speak = printer(svg);
  const small = svg.hasAttribute('data-portrait');
  // On a phone the last keyboard stop is on the second shelf.
  const middle = small ? 88 / (88 + Math.hypot(224, 153)) : 0.5;

  return (step: number, time: number) => {
    const progress = step + time;
    const phase = (name: keyof typeof timeline) => cue(progress, timeline[name]);
    const ink = phase('circle'),
      plan = phase('blueprint') * (1 - phase('penAway'));
    const point = ink ? circle(ink) : check(easeInOut(phase('underline')));
    set(obj.plan, 'opacity', plan);
    set(obj.pen, 'transform', `translate(${point.x} ${point.y}) scale(${small ? 0.53 : 1})`);
    set(obj.pen, 'opacity', plan);
    set(obj.circle, 'stroke-dasharray', `${length * ink} ${length + 1}`);
    set(obj.circle, 'opacity', plan);

    const passes = phase('passes') * 3;
    const pass = Math.min(2, Math.floor(passes));
    const fraction = passes - pass;
    const lamp = scan(pass === 1 ? 1 - fraction : fraction);
    const light = phase('lamp') * (1 - phase('off'));
    set(obj.lamp, 'transform', `translate(${lamp.x} ${lamp.y})`);
    set(obj.lamp, 'opacity', light);
    set(obj.shade, 'opacity', 0.38 + 0.52 * light);
    set(obj.counter, 'opacity', +(step === 2));
    const repaired = phase('fix') === 1;
    write(obj.scope, repaired ? 'After both fixes' : ['Page', 'Dialog open', 'List open'][pass]);
    write(obj.reading, repaired ? '0 violations' : passes < 0.35 ? 'Scanning…' : '2 violations');
    flares.forEach((node, index) => {
      if (index > 1) return;
      const proximity = Math.abs(lamp.x - positions[index]) / (small ? 100 : 210);
      const exposed = passes >= 1 || lamp.x >= positions[index] - 20;
      const intensity = exposed ? 0.48 + 0.52 * Math.max(0, 1 - proximity) : 0;
      set(node, 'opacity', intensity * (1 - phase('fix')));
    });

    const remove = easeInOut(phase('remove')),
      banner = easeInOut(phase('banner'));
    const position = lerp(middle * remove, 1, banner);
    shine(walk(position), small ? 83 : 134, small ? 117 : 191, step === 3 ? phase('torch') : 0);
    set(obj.ring, 'opacity', +(position === 0 || position === middle || position === 1));
    const found = [ink, phase('fix'), phase('torch'), remove, banner, phase('listen'), phase('visit')];
    marks.forEach((node, index) => {
      set(node, 'opacity', found[index]);
      set(legends[index], 'opacity', index < 2 || found[index] ? 1 : 0.84 - 0.31 * light);
    });
    const comment = spring(phase('visit'));
    const cardY = (small ? 54 : 0) + (1 - comment) * 72;
    set(obj.comment, 'transform', `translate(0 ${cardY}) rotate(${-4 * comment})`);
    set(obj.comment, 'opacity', phase('visit') * (1 - phase('stack')));
    if (small) {
      // Move around the grille, then clear the paper's path before printing.
      const left = easeInOut(phase('slideLeft') - phase('slideRight'));
      const down = easeInOut(phase('slideDown') - phase('slideUp'));
      set(obj.process, 'transform', `translate(${39 - 33 * left} ${375 + 68 * down})`);
      // The visitor card borrows this space only after every label has cleared.
      set(obj.process, 'opacity', 1 - 0.28 * down - phase('railAway') + phase('process'));
    } else set(obj.process, 'opacity', phase('process'));
    const complete = [1, ink, +(step >= 2), phase('fix'), phase('listen'), phase('visit')];
    checkpoints.forEach((lamp, index) => set(lamp, 'opacity', complete[index]));
    const words = ['Search rooms, edit text', 'Remove, button', 'Book tour, button'];
    if (step === 3) speak(words[banner > 0.5 ? 2 : remove > 0.5 ? 1 : 0], phase(small ? 'mobileSpeech' : 'torch'));
    else if (step === 4) speak('c   l   o', phase('listen'));
    else if (step === 5) speak('Time ran out.', phase('visit'));
    else speak('', 0);
  };
}
