import { easeInOut, lerp } from '../../scripts/scenes';
import { cardNumber, cardOutline, catalogue, lastMatch, projectCards } from './cardIndex';
import { cue, parts, printer, route, set, spring, write } from './scene';

const timeline = {
  type: [0, 0.39],
  discard: [0.03, 0.32],
  spin: [0.23, 0.72],
  frame: [4, 4.09],
  stale: [4.135, 4.36],
  slack: [4.36, 4.61],
  point: [1, 1.62],
  read: [1.1, 1.48],
  retreat: [2, 2.45],
  shut: [2.25, 2.66],
  reopen: [3, 3.18],
  aim: [3.15, 3.39],
  enter: [3.43, 3.83],
  close: [3.54, 3.8],
  resume: [4, 4.12],
  arrows: [4.1, 4.73],
  repair: [5, 5.42],
} as const;

function roller(svg: SVGSVGElement) {
  const drum = svg.querySelector('[data-drum]')!;
  const cards = [...drum.querySelectorAll('[data-slot]')];
  const leaves = drum.querySelectorAll('[data-leaf]');
  const spokes = svg.querySelectorAll('[data-spokes]');
  const copy = drum.querySelector('[data-copy]')!;
  const name = copy.querySelector('[data-title]')!;
  const number = copy.querySelector('[data-number]')!;
  let previous = '';
  return (rotation: number, lift: number, open: number, discard: number, removed: boolean) => {
    const state = [rotation, lift, open, discard, removed].join('/');
    if (previous === state) return;
    previous = state;
    spokes.forEach((wheel) => set(wheel, 'transform', `rotate(${rotation * 26.47})`));
    projectCards(rotation, lift, open, discard, removed)
      .forEach(({ index, opacity, transform, tilt, readable }, layer) => {
        const card = cards[layer];
        set(card, 'opacity', opacity);
        set(card, 'transform', transform);
        const [id, title] = catalogue[index];
        set(card, 'data-object', 'obj-' + id);
        if (layer !== cards.length - 1) {
          set(leaves[layer], 'd', cardOutline(tilt));
          return;
        }
        set(copy, 'opacity', +readable);
        const initial = rotation < -0.5;
        write(name, initial ? ['Music box, 1883', 'Typewriter', 'Globe', 'Steam engine'][index % 4] : title);
        write(number, initial ? '1,200 objects' : cardNumber(index));
      });
  };
}

export function indexMotion(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'window',
    'ghost',
    'thread',
    'total',
    'closed',
    'vacant',
    'flight',
    'chosen',
    'pointer',
    'tag',
    'reference',
    'expanded',
    'query',
    'dial',
  ]);
  const small = svg.hasAttribute('data-portrait');
  const input = svg.querySelector<SVGGElement>('[data-input]')!.transform.baseVal.consolidate()!.matrix;
  const scale = input.a;
  const copy = obj.chosen.querySelector('[data-copy]')!;
  const fly = route(obj.flight),
    rotate = roller(svg),
    speak = printer(svg);
  return (step: number, time: number) => {
    const progress = step + time;
    const phase = (name: keyof typeof timeline) => cue(progress, timeline[name]);
    const open =
      1 -
      easeInOut(phase('shut')) +
      easeInOut(phase('reopen')) -
      easeInOut(phase('close')) +
      easeInOut(phase('resume'));
    set(obj.closed, 'opacity', Math.max(0, 1 - open * 3));
    const arrow = phase('arrows') * lastMatch;
    const offset = Math.floor(arrow) + easeInOut(arrow % 1);
    const spin = 7 * easeInOut(phase('spin'));
    const rotation = spin - 7 + offset;
    const point =
      spring(phase('point')) -
      spring(phase('retreat')) +
      spring(phase('aim')) -
      phase('close') +
      phase('resume');
    // Slot zero passes behind the drum on the fourth press, taking obj-0412 out of the window.
    const recycled = offset >= 3.5;
    const broken = step === 4 && recycled;
    const loose = phase('slack') * (1 - phase('repair'));
    const reach = phase('stale') * (1 - phase('repair'));
    set(obj.window, 'opacity', phase('frame'));
    write(obj.ghost, recycled ? 'obj-0412' : '…');
    const endX = Number(obj.thread.dataset.x);
    const endY = Number(obj.thread.dataset.y);
    const bend = small ? 184 : 209;
    const droop = loose * (small ? 61 : 84);
    const threadEnd = lerp(6, endY, reach);
    const anchor = lerp(bend, endX, reach);
    set(obj.thread, 'opacity', Math.min(1, reach * 3));
    const thread =
      `M143 120 Q${bend} ${118 + droop} ${bend} 6` +
      ` Q${bend} ${threadEnd - droop * 0.25} ${anchor} ${threadEnd}`;
    set(obj.thread, 'd', thread);
    const swing = point * (1 - phase('stale') + spring(phase('repair')));
    const flight = easeInOut(phase('enter'));
    rotate(rotation, point, open, phase('discard'), flight > 0 && step === 3);
    set(obj.pointer, 'transform', `rotate(${99 - 58 * swing})`);
    set(obj.dial, 'transform', `rotate(${spin * 46 + offset * 23})`);
    // In portrait the card passes over the nameplate en route to the clip.
    const transfer = step === 3 && small ? flight : 0;
    const tag = Math.min(1, Math.max(0, point * 3 - 1.5));
    set(obj.tag, 'opacity', tag * Math.max(0, 1 - transfer * 9));
    set(copy, 'opacity', Math.max(0, 1 - Math.min(transfer, 1 - transfer) * 9));
    set(obj.total, 'opacity', Math.max(0, 1 - point * 3));
    write(obj.total, spin < 6.5 ? '1,200 objects' : '38 matches');
    const active = Math.round(offset);
    // The bug is a stale reference. It never tracks the intermediate highlights.
    const id = catalogue[step === 4 ? 0 : active][0];
    const verdict = broken ? '✕ ' : step === 5 ? '✓ ' : '';
    write(obj.reference, `${verdict}aria-activedescendant="obj-${id}"`);
    set(obj.reference, 'style', broken ? 'fill:#841827' : 'fill:#302116');
    write(obj.expanded, `aria-expanded="${open > 0.5}"`);
    write(obj.query, 'clo'.slice(0, Math.ceil(phase('type') * 3)));

    set(obj.vacant, 'opacity', +(flight === 0));
    const location = fly(flight);
    const size = lerp(scale * 1.05, small ? 1 : 1.52, flight);
    set(obj.chosen, 'opacity', +(flight > 0));
    set(
      obj.chosen,
      'transform',
      `translate(${location.x} ${location.y}) rotate(${-15 * Math.sin(flight * Math.PI)}) scale(${size})`,
    );
    const first = 'Mantel clock, 1790, 1 of 38';
    if (step === 0) speak('clo'.slice(0, Math.ceil(phase('type') * 3)));
    if (step === 1) speak(first, phase('read'));
    if (step === 2) speak('Collapsed');
    if (step === 3) speak(flight ? 'Mantel clock added' : first, phase('aim'));
    if (step === 4) speak('', 0);
    if (step === 5) speak(`${catalogue[active][1]}, ${active + 1} of 38`, phase('repair'));
  };
}
