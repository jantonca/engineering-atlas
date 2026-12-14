import { easeInOut, lerp } from '../../scripts/scenes';
import { animateAlcove, cue, parts, printer, route, set, spring, torch } from './scene';

// Units are caption beats, so scrubbing back retraces both removals exactly.
const timeline = {
  close: [1, 1.5],
  cancel: [1.08, 1.54],
  drop: [1.1, 1.77],
  glint: [1.15, 1.65],
  escape: [2, 2.51],
  restore: [2.08, 2.61],
  reopen: [3, 3.12],
  returnInside: [3, 3.1],
  confirm: [3.12, 3.21],
  open: [3.23, 3.38],
  lift: [3.24, 3.46],
  miss: [3.23, 3.39],
  closeGap: [3.37, 3.61],
  flicker: [3.36, 3.48],
  entrance: [3.42, 3.51],
  skip: [3.65, 3.73],
  reset: [4, 4.09],
  replay: [4.02, 4.14],
  choose: [4.12, 4.21],
  release: [4.24, 4.38],
  remove: [4.24, 4.46],
  slide: [4.35, 4.59],
  next: [4.31, 4.51],
  inset: [4.69, 4.76],
  heading: [4.73, 4.83],
} as const;

export function focusMotion(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'night',
    'map-slide',
    'music-slide',
    'exhibit',
    'exit',
    'cancel',
    'confirm',
    'return',
    'next',
    'skip',
    'heading',
    'empty',
    'entrance',
    'skip-link',
  ]);
  const [exit, cancel, confirm, miss, next, skip, heading] = [
    obj.exit,
    obj.cancel,
    obj.confirm,
    obj.return,
    obj.next,
    obj.skip,
    obj.heading,
  ].map(route);
  const stops = svg.querySelectorAll('[data-stop]');
  const marble = stops[1].querySelector('[data-base]')!;
  const slides = [route(obj['map-slide']), route(obj['music-slide'])];
  const doors = animateAlcove(svg),
    shine = torch(svg),
    speak = printer(svg);
  const small = svg.hasAttribute('data-portrait');
  const scale = small ? 1 : 1.26;
  const width = small ? 154 : 214,
    height = small ? 66 : 88;
  return (step: number, time: number) => {
    const progress = step + time;
    const phase = (name: keyof typeof timeline) => cue(progress, timeline[name]);
    const move = (name: keyof typeof timeline) => easeInOut(phase(name));
    const escape = move('escape');
    const reset = move('reset'),
      inset = move('heading');
    const first = spring(phase('close')) * (1 - escape);
    const second = spring(phase('reopen')) * (1 - move('open'));
    const last = spring(phase('replay')) * (1 - move('release'));
    doors(
      first + second + last,
      (phase('glint') + phase('reopen') + phase('replay')) % 1,
      spring(phase('drop')) * (1 - escape) + second + last,
    );
    const lift = move('lift') * (1 - reset) + move('remove');
    const position = exit(lift);
    set(obj.exhibit, 'transform', `translate(${position.x} ${position.y}) rotate(${-28 * lift})`);
    set(obj.exhibit, 'opacity', (step === 4 ? reset : 1) * (1 - Math.pow(lift, 12)));
    set(marble, 'opacity', Math.max(0, 1 - 3 * lift));
    const travel = phase('closeGap') * (1 - reset) + phase('slide');
    slides.forEach((slide, index) => {
      // Extend the rails by 12% to leave space for the same overshoot as the hinges.
      const offset = slide(spring(travel) / 1.12);
      set(stops[index + 2], 'transform', `translate(${offset.x} ${offset.y})`);
    });
    set(obj.empty, 'transform', `translate(0 ${(1 - move('inset')) * -16})`);
    set(obj.empty, 'opacity', move('inset'));
    set(obj.night, 'opacity', 0.94 * phase('flicker') * (1 - reset));
    set(obj.entrance, 'opacity', phase('entrance') * (1 - reset));
    set(obj['skip-link'], 'opacity', phase('skip') * (1 - reset));

    const inside = move('cancel') - move('restore') + move('returnInside');
    const returning = move('miss'),
      leave = move('next');
    const choice = step === 4 ? move('choose') : move('confirm');
    const flash = phase('flicker');
    const entrance = move('skip');
    const target = inset
      ? heading(inset)
      : leave
        ? next(leave)
        : step === 4
          ? confirm(choice)
          : entrance
            ? skip(entrance)
            : returning
              ? miss(returning)
              : choice
                ? confirm(choice)
                : cancel(inside);
    const dialog = inside - (step === 4 ? leave : returning);
    const light = step === 4 ? reset : (1 - flash) * (0.68 + 0.32 * Math.cos(flash * 6 * Math.PI)) + entrance;
    const span = lerp(width, 102 * scale, dialog);
    const tall = lerp(height, 48 * scale, dialog);
    const zoom = small ? 1 : 1.4;
    const ringWidth = lerp(span, 148 * zoom, inset);
    const ringHeight = lerp(tall, 49 * zoom, inset);
    const reach = Math.sin(Math.PI * (inside + choice + returning + leave + inset));
    shine(target, ringWidth, entrance && step === 3 ? 52 : ringHeight, light, 0.24 * Math.abs(reach));

    const opener = 'Remove Automata Hall, button';
    const cancelLine = 'Remove Automata Hall? Cancel';
    if (step === 0) speak(opener);
    if (step === 1) speak(cancelLine, inside);
    if (step === 2) speak(opener, 1 - inside);
    if (step === 3) {
      if (entrance) speak('Skip to content, link', entrance);
      else if (returning) speak('', 0);
      else speak(choice ? 'Remove, button' : cancelLine, inside);
    }
    if (step === 4) {
      if (inset) speak('My tour is empty, heading level 2', inset);
      else if (leave) speak('Remove Map Room, button', leave);
      else speak('Remove, button', choice);
    }
  };
}
