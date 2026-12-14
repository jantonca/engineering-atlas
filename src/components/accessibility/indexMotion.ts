import { easeInOut, lerp } from '../../scripts/scenes';
import { catalogue } from './cardIndex';
import { cue, parts, printer, route, set, spring, torch, write } from './scene';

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
    const count = cards.length;
    const front = Math.round(rotation);
    spokes.forEach((wheel) => set(wheel, 'transform', `rotate(${rotation * 26.47})`));
    // SVG paints in DOM order. Project onto seven permanent layers, back to front.
    cards
      .map((_, slot) => {
        // Slots turn edge-on at the back. Rebind only the slot crossing that seam.
        const relative = ((slot - (front % count) + count + 3) % count) - 3;
        const absolute = front + relative;
        const index = absolute < 0 ? ((absolute % count) + count) % count : absolute;
        // Seven positions wrap just beyond the visible half-cylinder.
        // The sign change in cos(angle) flips the outer leaf past the tangent.
        const angle = ((relative + front - rotation) * Math.PI) / 6.8;
        const depth = Math.cos(angle);
        const centre = relative === 0;
        const raised = centre ? lift : 0;
        const size = 0.59 + 0.39 * depth + raised * 0.07;
        const falling = centre && discard < 1;
        const y = Math.sin(angle) * 103 - 6 * raised + (falling ? discard ** 2 * 110 : 0);
        const stretch = depth * size * (centre ? 1 : 0.83);
        const opacity = centre && removed ? 0 : (0.58 + 0.42 * depth) * open;
        const tilt = Math.sin(angle) * 10;
        return { tilt, depth, index, centre, opacity, falling, y, size, stretch };
      })
      .sort((left, right) => left.depth - right.depth)
      .forEach(({ tilt, depth, index, centre, opacity, falling, y, size, stretch }, layer) => {
        const card = cards[layer];
        set(card, 'opacity', opacity * (falling ? 1 - discard : 1));
        set(card, 'transform', `translate(0 ${y * open}) skewX(${tilt}) scale(${size} ${stretch * open})`);
        const [id, title] = catalogue[index];
        set(card, 'data-object', 'obj-' + id);
        if (layer !== count - 1) {
          // The far edge recedes toward the axle. Exchange it with the near edge over the top.
          const top = 110 + tilt * 1.35,
            bottom = 110 - tilt * 1.35;
          set(leaves[layer], 'd', `M-${top} -32H${top}L${bottom} 32H-${bottom}Z`);
          return;
        }
        set(copy, 'opacity', +(centre && depth > 0.98 && open > 0.92));
        const initial = rotation < -0.5;
        write(name, initial ? ['Music box, 1883', 'Typewriter', 'Globe', 'Steam engine'][index % 4] : title);
        write(number, initial ? '1,200 objects' : `obj-${id}   ·   ${index + 1} of 38`);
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
  const shine = torch(svg);
  shine(new DOMPoint(input.e, input.f), 290 * scale, 61 * scale);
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
    const arrow = phase('arrows') * 9;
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
