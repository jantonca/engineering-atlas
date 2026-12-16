import { easeInOut, part } from '../../scripts/scenes';
import { balance, build, columns, support } from './balance';
import { at, rig, set, spring, show, write } from './scene';

function drop(t: number) {
  return t < 0.64 ? 1 - (t / 0.64) ** 2 : 0.065 * Math.sin((Math.PI * (t - 0.64)) / 0.36);
}

function stack(group: SVGElement, small: boolean, left: boolean) {
  const { disc, foot } = balance(small);
  const trails = group.querySelector('[data-fall]')!;
  const rows = [...group.querySelectorAll('[data-row]')];
  let previous = -1;
  return (rounds: number) => {
    if (rounds === previous) return;
    const fraction = rounds % 1;
    show(trails, fraction > 0 && fraction < 0.63);
    rows.forEach((row, i) => {
      show(row, i < rounds);
      if (i >= rounds) return;
      const t = Math.min(1, rounds - i);
      const base = i === 0 && left ? 0 : foot + (i - (left ? 1 : 0)) * disc;
      const y = -base - drop(t) * (small ? 20 : 36);
      set(row, 'transform', at(0, y));
      if (t < 0.63) set(trails, 'transform', at(0, y - (left && !i ? foot : disc)));
    });
    previous = rounds;
  };
}

export function weigh(svg: SVGSVGElement) {
  const { get, all, small, path } = rig(svg);
  const { cx, cy, arm, rod, swing, foot, disc } = balance(small);
  const [leftStack, rightStack] = all('stack');
  const copies = stack(leftStack, small, true),
    feed = stack(rightStack, small, false);
  const hoist = path('crate');
  const [localDays, feedDays] = all('days');
  const left = get('left'),
    right = get('right'),
    beam = get('beam'),
    pointer = get('pointer');
  const period = get('period'),
    date = get('date'),
    unit = get('unit'),
    tear = get('tear'),
    previous = get('previous');
  const bag = get('build'),
    base = get('support'),
    crate = get('crate'),
    trial = get('pilot'),
    tag = get('review'),
    lock = get('lock'),
    label = get('each'),
    outlines = all('range');

  return (beat: number) => {
    const p = (a: number, b: number) => part(beat, a, b);
    const first = p(0, 0.72) * 12,
      shared = p(1.22, 1.63) * 12,
      second = p(3.21, 3.83) * 12;
    const again = beat >= 3.2,
      forecast = beat >= 4.16;
    const load = forecast ? p(4.16, 4.32) * 6 : again ? second : first;
    const other = forecast ? p(4.24, 4.37) * 6 : again ? second : shared;
    const sack = forecast ? p(4.16, 4.25) : again ? 0 : p(1, 1.14);
    const upkeep = forecast ? p(4.18, 4.26) : again ? p(3.2, 3.29) : p(1.12, 1.23);
    const landed = (n: number) => Math.floor(n + 0.36);
    const a = columns.length * landed(load);
    const b = (sack >= 0.64 ? build : 0) + (upkeep >= 0.64 ? support : 0) + landed(other);
    const range = p(4.36, 4.49);
    write(localDays, range ? '24–80' : `${a} days`);
    write(feedDays, range ? '42–56' : `${b} days`);
    const turns = again ? second : first;
    const page = Math.ceil(turns),
      flip = turns % 1;
    write(period, forecast ? 'Forecast' : again ? 'Next season' : 'First season');
    write(date, forecast ? '6–20' : String(page));
    write(unit, page === 1 ? 'Change' : 'Changes');
    write(previous, String(Math.max(0, page - 1)));
    set(tear, 'opacity', flip > 0 && flip < 0.85 ? 1 : 0);
    set(tear, 'transform', at(-105 * flip, 90 * flip + 140 * flip * flip) + ` rotate(${-65 * flip} -60 -21)`);
    copies(load);
    feed(other);
    show(bag, sack > 0);
    show(base, upkeep > 0);
    show(label, other >= 5.7);
    for (const outline of outlines) set(outline, 'transform', `scale(1 ${range})`);

    // Carry the previous load over the rim and down to the bench before reusing its discs.
    const away = beat >= 4 ? (forecast ? 0 : p(4, 4.16)) : again ? 0 : p(3.035, 3.2);
    const slide = easeInOut(part(away, 0.12, 1)) * (small ? 248 : 530);
    const liftOff = -Math.sin(away * Math.PI) * (small ? 28 : 48) + easeInOut(part(away, 0.5, 1)) * 210;
    set(leftStack, 'transform', at(-slide, liftOff));
    set(rightStack, 'transform', at(slide, liftOff));
    set(bag, 'transform', at(slide, liftOff - drop(sack) * (small ? 63 : 104)));
    set(base, 'transform', at(0, -drop(upkeep) * 58));

    // Only the tilt includes customer harm. Both day counters stay at 48.
    const lift = easeInOut(p(2, 2.21)) * (1 - easeInOut(p(3, 3.13)));
    const harm = spring(p(2.21, 2.45)) * (1 - easeInOut(p(3, 3.07)));
    let tilt = (0.98 * first) / 12 - 0.57 * spring(p(1.09, 1.28)) - 0.14 * spring(p(1.19, 1.35)) - (0.27 * shared) / 12;
    if (again) tilt = -0.18 * spring(p(3.25, 3.38)) + (1.18 * second) / 12;
    if (beat >= 4) {
      // At six changes the feed costs more. At twenty, the copies cost more.
      tilt =
        1 -
        easeInOut(p(4, 4.14)) -
        0.89 * easeInOut(p(4.21, 4.34)) +
        1.78 * easeInOut(p(4.37, 4.51)) -
        1.26 * easeInOut(p(4.51, 4.61)) +
        0.37 * easeInOut(p(4.61, 4.69));
    }
    const dy = swing * (tilt + harm);
    const angle = -Math.asin(dy / arm),
      dx = Math.cos(angle) * arm;
    set(pointer, 'transform', `rotate(${(angle * 180) / Math.PI})`);
    set(beam, 'transform', `rotate(${(angle * 180) / Math.PI})`);
    set(left, 'transform', at(cx - dx, cy - rod + dy));
    set(right, 'transform', at(cx + dx, cy - rod - dy));
    const rest = cy - rod + dy - foot - 11 * disc - 5;
    set(
      crate,
      'transform',
      lift === 1
        ? at(cx - dx, rest)
        : at((arm - dx) * lift, dy * lift) + hoist(lift) + ` rotate(${-8 * Math.sin(lift * Math.PI)})`,
    );
    const pin = spring(p(4.67, 4.77)),
      review = spring(p(4.74, 4.88));
    set(lock, 'transform', at(60 * (1 - pin), -46 * (1 - pin)) + ` scale(${pin})`);
    set(trial, 'transform', at(227 * (1 - easeInOut(p(4.72, 4.85))), 0));
    set(tag, 'transform', `rotate(${(small ? 9 : -6) + 28 * (1 - review)}) scale(${review})`);
  };
}
