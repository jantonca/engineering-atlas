import { part, easeInOut } from '../../scripts/scenes';
import { rig, set, at, show, write } from './scene';
import { signals, station } from './line';
import { observationDays, teams, type Lamp } from './night';

const isOpen = (lift: number) => lift > 0.6;

export function railway(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const rail = path('rail'),
    cart = get('cart'),
    count = get('count'),
    trays = all('tray');
  const lamps = all('lamp'),
    marks = all('mark'),
    pins = all('pin'),
    locks = all('lock'),
    hooks = all('shackle');
  const stop = (index: number) => {
    const { x, y } = station(small, index);
    return rail(small ? y / 534 : x / 1080);
  };
  function move(transform: string, n: number, load = 0) {
    set(cart, 'transform', transform);
    write(count, String(n));
    trays.forEach((t, i) => show(t, i < load));
  }
  function light(i: number, state: Lamp, opening = 0) {
    const [colour, d] = signals[state];
    set(lamps[i], 'fill', colour);
    set(marks[i], 'd', d);
    set(pins[i], 'stroke', state === 'wired' || state === 'pass' ? '#72ffde' : '#f9b45d');
    if (teams[i].eligible) {
      const j = i > 5 ? i - 1 : i;
      set(locks[j], 'fill', isOpen(opening) ? '#ff7269' : '#feda87');
      set(hooks[j], 'd', `M-5 0V${-6 - 4 * opening}a5 5 0 0 1 10 0v${6 - 5 * opening}`);
    }
  }
  return { stop, move, light, cart };
}

export function deliver(svg: SVGSVGElement) {
  const { get, all, small } = rig(svg);
  const { stop, move, light, cart } = railway(svg);
  const plugs = all('plug');
  const read = get('read'),
    load = get('load'),
    stack = get('trays');
  const replay = get('replay'),
    messages = all('message'),
    patch = get('patch'),
    bolt = get('bolt'),
    missing = get('missing'),
    off = get('off');
  const scope = get('inventory'),
    totals = all('total'),
    search = get('search');
  const module = get('module'),
    jig = get('jig'),
    needle = get('needle'),
    press = get('press'),
    lead = get('lead'),
    direct = get('fixed'),
    manual = get('manual');
  const book = get('book'),
    pilot = get('pilot'),
    proof = all('proof'),
    record = get('record'),
    note = get('note'),
    drum = get('drum'),
    days = get('days'),
    checks = get('checks'),
    builds = get('builds'),
    passed = get('passed'),
    old = get('old'),
    retired = get('retired'),
    version = get('version');
  return (b: number) => {
    const e = (a: number, z: number) => easeInOut(part(b, a, z));
    const sweep = 19 * part(b, 1.06, 1.75);
    const wheels = 5 * e(3.25, 3.43) + 14 * e(3.59, 3.81);
    const cartAt = stop(wheels),
      beam = stop(sweep);
    function slide(el: Element, t: number) {
      show(el, Math.abs(t) < 1);
      set(el, 'transform', small ? at(t * 180, 0) : at(0, t * 272));
    }
    slide(replay, e(0.94, 1.12));
    messages.forEach((m, i) => {
      const t = e(0.01 + 0.06 * i, 0.19 + 0.06 * i);
      set(m, 'transform', small ? at(298, 90 + i * 132 + 36 * t) : at(210 + i * 250, 388 + 61 * t));
      show(m, b < 0.73 || (!i && b < 1.12));
    });
    const fail = e(0.22, 0.34) - e(0.68, 0.8);
    set(bolt, 'd', `M-17-5V-22a17 17 0 0 1 34 0v${17 - 18 * fail}`);
    write(read, b < 0.76 ? 'true.checked' : 'value.checked');
    write(missing, b < 0.76 ? 'undefined' : 'true');
    set(missing, 'fill', b < 0.76 ? '#ffac96' : '#9bffbe');
    show(missing, b > 0.22);
    show(off, isOpen(fail));
    set(patch, 'transform', at(small ? 296 : 514, (small ? 258 : 446) + 160 * (1 - e(0.68, 0.8))));
    show(patch, b >= 0.68 && b < 1.12);
    slide(scope, 1 - e(1, 1.16) + e(1.93, 2.1));
    set(search, 'transform', beam);
    const seen = Math.floor(sweep) + 1;
    write(totals[0], String(Math.max(0, seen - 4)));
    write(totals[1], String(Math.min(4, seen)));
    slide(module, 1 - e(1.98, 2.15));
    const slideIn = 1 - e(2, 2.115) + e(2.82, 2.98);
    show(jig, slideIn < 1);
    set(jig, 'transform', small ? at(300 * slideIn, 0) : at(1100 * slideIn, 0));
    const stroke = e(2.12, 2.245) - e(2.38, 2.5);
    set(press, 'transform', at(0, (1 - stroke) * (small ? 30 : 23)));
    set(needle, 'transform', `rotate(${-73 + 146 * stroke})`);
    const hand = part(b, 2.34, 2.8);
    const rewired = Math.floor(4 * hand);
    const place = station(
      small,
      [0, 1, 2].reduce((x, i) => x + easeInOut(part(hand, i * 0.25 + 0.19, i * 0.25 + 0.27)), 0),
    );
    const tap = Math.sin(Math.PI * ((hand * 4) % 1));
    show(lead, b >= 2.29 && b <= 2.91);
    const enter = 1 - e(2.29, 2.36) + e(2.8, 2.91);
    set(
      lead,
      'transform',
      small ? at(196 - 12 * tap, place.y + 35 - 180 * enter) : at(place.x + 28 - 320 * enter, 246 - 12 * tap),
    );
    write(direct, b >= 2.23 ? '16 direct' : '0 direct');
    write(manual, rewired + (rewired === 1 ? ' wrapper' : ' wrappers'));
    // Station zero is the pilot. Count each later bay as the wheels reach it.
    const sent = b < 3.09 ? 0 : Math.floor(wheels) + 1;
    show(cart, b >= 2.72);
    const transfer = e(2.78, 2.98);
    const end = station(small, 0);
    const x = small ? 298 : 293,
      y = small ? 96 : 349;
    show(load, b >= 2.78 && b < 3.07);
    set(
      load,
      'transform',
      at(x + (end.x - x) * transfer, y + (end.y - 26 - y) * transfer - 33 * Math.sin(Math.PI * transfer)) +
        ' scale(' +
        (1 - 0.33 * transfer) +
        ')',
    );
    set(stack, 'transform', at(0, 1.6 * Math.sin(Math.PI * wheels * 2)));
    const remaining = (sent === 0 ? 1 : sent < 6 ? 6 : teams.length) - sent;
    move(cartAt + at(0, -88 * (1 - e(2.72, 2.87))), sent, remaining);

    teams.forEach((t, i) => {
      let signal: Lamp = 'off';
      if (b >= 1 && i <= sweep) signal = t.wrapper ? 'wrapper' : 'direct';
      if (t.wrapper ? i < rewired : b >= 2.23) signal = 'wired';
      if (i < sent) signal = 'pass';
      const opening = t.name === 'Arc' ? fail : 0;
      if (isOpen(opening)) signal = 'shipped';
      const pressAt = t.wrapper ? 2.34 + (i + 1) * 0.115 : 2.23;
      const push = e(pressAt - 0.07, pressAt);
      set(plugs[i], 'transform', small ? at(18 - 9 * push, 0) : at(0, 25 - 13 * push));
      light(i, signal, opening);
    });
    // The book moves within the second tool well.
    const base = small ? at(298, 391) : at(782, 387);
    const turn = e(4, 4.075);
    set(book, 'transform', base + at(0, 262 * (1 - e(2.96, 3.12))));
    show(book, b >= 2.96);
    show(pilot, turn < 1);
    set(pilot, 'transform', at(0, turn * 220));
    proof.forEach((p, i) => show(p, b > 3.08 + i * 0.043));
    show(record, turn > 0);
    set(record, 'transform', at(0, (turn - 1) * 213));
    set(drum, 'transform', at(0, teams.length * 40 * (1 - e(4.065, 4.16))));
    const daysOff = Math.round(observationDays * part(b, 4.16, 4.34));
    write(days, daysOff + (daysOff === 1 ? ' day' : ' days'));
    set(checks, 'transform', at(0, 120 * (1 - e(4.34, 4.42))));
    const built = Math.floor(teams.length * part(b, 4.42, 4.56));
    write(builds, built + (built === 1 ? ' build' : ' builds'));
    show(passed, built === teams.length);
    const drop = e(4.59, 4.73);
    show(old, drop < 1);
    set(old, 'transform', at(0, 5 + drop * 530) + ` rotate(${drop * 70})`);
    show(retired, drop > 0.66);
    write(version, drop > 0.66 ? '4.0.0' : '3.4.0');
    set(note, 'transform', at(0, (1 - drop) * 250));
  };
}
