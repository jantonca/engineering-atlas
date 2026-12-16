import { easeInOut, part } from '../../scripts/scenes';
import { balance, build, columns, pilot, support } from './balance';
import { at, rig, set, spring, write } from './scene';

// A shallow drop, one rebound, then exact contact with the last disc.
function drop(t: number) {
  return t < 0.64 ? 1 - (t / 0.64) ** 2 : 0.084 * Math.sin((Math.PI * (t - 0.64)) / 0.36);
}

function stack(group: SVGElement, small: boolean, left: boolean) {
  const { disc, foot } = balance(small);
  const rows = [...group.querySelectorAll('[data-row]')];
  let previous = -1;
  return (rounds: number, compression: number) => {
    if (rounds === previous && compression === 0) return;
    rows.forEach((row, i) => {
      if (i >= rounds) {
        set(row, 'opacity', 0);
        return;
      }
      const t = Math.min(1, rounds - i);
      const base = i === 0 && left ? 0 : foot + (i - (left ? 1 : 0)) * disc * (1 - compression * 0.45);
      set(row, 'opacity', part(t, 0, 0.27));
      set(row, 'transform', at(0, -base - drop(t) * (small ? 55 : 89)));
    });
    previous = compression ? -1 : rounds;
  };
}

export function weigh(svg: SVGSVGElement) {
  const { get, all, small, path } = rig(svg);
  const { cx, cy, arm, rod, swing, tagX, foot, disc } = balance(small);
  const [leftStack, rightStack] = all('stack');
  const copies = stack(leftStack, small, true),
    feed = stack(rightStack, small, false);
  const hoist = path('crate');
  const [, rightName] = all('pan-name');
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
    tag = get('review');

  return (beat: number) => {
    const p = (a: number, b: number) => part(beat, a, b);
    const first = p(0, 0.72) * 12,
      shared = p(1.28, 1.82) * 12,
      second = p(3.14, 3.86) * 12;
    const again = beat >= 3.13,
      forecast = beat >= 4.08;
    const lowToHigh = p(4.225, 4.412);
    const range = 6 + 14 * lowToHigh;
    const settle = p(4.54, 4.64),
      review = p(4.645, 4.861);
    const empty = p(3, 3.13) * (1 - p(3.13, 3.18));
    const ghost = p(4, 4.08) * (1 - p(4.08, 4.14));
    const opacity = (1 - empty) * (1 - ghost) * (1 - settle) * (forecast ? 0.76 : 1);
    const load = forecast ? range : again ? second : first;
    const other = forecast ? range : again ? second : shared;
    const sack = forecast ? p(4.08, 4.15) : again ? 0 : p(1, 1.18);
    const upkeep = again ? p(3.13, 3.24) : p(1.14, 1.28);
    const landed = (n: number) => Math.floor(n + 0.36);
    const a = columns.length * landed(load);
    const b = (sack >= 0.64 ? build : 0) + (upkeep >= 0.64 ? support : 0) + landed(other);
    write(rightName, settle > 0.65 ? 'Web pilot' : 'One feed');
    write(localDays, settle > 0.65 ? '' : `${a} days`);
    write(feedDays, settle > 0.65 ? `${pilot} days` : `${b} days`);

    const turns = again ? load : beat < 1.28 ? first : shared;
    const page = forecast ? landed(turns) : Math.ceil(turns);
    const flip = turns % 1;
    write(period, forecast ? 'Forecast' : again ? 'Next season' : 'First season');
    write(date, settle > 0.5 ? '6–20' : String(page));
    write(unit, page === 1 ? 'Change' : 'Changes');
    write(previous, String(Math.max(0, page - 1)));
    set(tear, 'opacity', forecast || flip === 0 ? 0 : 1 - part(flip, 0.45, 0.96));
    set(
      tear,
      'transform',
      at(-72 * flip, 49 * flip + 66 * flip * flip) + ` rotate(${-15 * flip} -100 -21) skewX(${-flip * 18})`,
    );

    const compression = forecast ? part(range, 12, 20) : 0;
    copies(load, compression);
    feed(other, compression);
    for (const stack of [leftStack, rightStack]) set(stack, 'opacity', opacity);
    set(bag, 'opacity', opacity * part(sack, 0, 0.28));
    set(bag, 'transform', at(0, -drop(sack) * 110 - 100 * settle) + ` rotate(${drop(sack) * 10})`);
    set(base, 'opacity', part(upkeep, 0, 0.26));
    set(base, 'transform', at(0, -drop(upkeep) * 70));
    set(trial, 'opacity', part(review, 0, 0.25));
    set(trial, 'transform', at(0, -drop(review) * 105));

    // Only the tilt includes non-financial harm. Both day counters stay at 48.
    const lift = easeInOut(p(2, 2.45)) * (1 - easeInOut(p(3.07, 3.205)));
    const harm = spring(p(2.45, 2.83)) * (1 - spring(p(3, 3.07)));
    let tilt = (0.98 * first) / 12 - 0.57 * spring(p(1.09, 1.33)) - 0.14 * spring(p(1.22, 1.46)) - (0.27 * shared) / 12;
    tilt += 0.035 * Math.sin(2 * Math.PI * turns) * Math.sin((Math.PI * turns) / 12);
    if (again) tilt = -0.18 * spring(p(3.16, 3.31)) + (1.18 * second) / 12;
    if (beat >= 4) {
      // At 12 changes the pans meet again. Dampen the swing into the pilot.
      const tip = range < 12 ? (range - 12) / 6 : (range - 12) / 8;
      const swingBack = spring(p(4.03, 4.22));
      tilt =
        (1 + (tip * 0.92 - 1) * swingBack - 0.25 * Math.sin(p(4.45, 4.58) * Math.PI)) * (1 - spring(p(4.56, 4.85)));
    }
    const dy = swing * (tilt * (1 - empty) + harm);
    const angle = -Math.asin(dy / arm);
    const dx = Math.cos(angle) * arm;
    set(pointer, 'transform', `rotate(${(angle * 180) / Math.PI})`);
    set(beam, 'transform', `rotate(${(angle * 180) / Math.PI})`);
    set(left, 'transform', at(cx - dx, cy - rod + dy));
    set(right, 'transform', at(cx + dx, cy - rod - dy));
    // Once the crate lands, its support moves with the left knife edge.
    const rest = cy - rod + dy - foot - 11 * disc - 5;
    set(crate, 'transform', lift === 1 ? at(cx - dx, rest) : hoist(lift) + ` rotate(${-8 * Math.sin(lift * Math.PI)})`);
    set(tag, 'opacity', part(review, 0.29, 0.57));
    set(
      tag,
      'transform',
      at(cx + Math.cos(angle) * tagX, cy + Math.sin(angle) * tagX) + ` rotate(${-6 + 44 * (1 - spring(review))})`,
    );
  };
}
