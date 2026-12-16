import { rig, set, show, at, spring, write } from './scene';
import { part, easeInOut } from '../../scripts/scenes';

export function decide(svg: SVGSVGElement) {
  const { get, all, small, path } = rig(svg);
  const feed = path('feed'),
    issue = path('ticket');
  const card = get('proposal'),
    comments = all('comment'),
    signal = get('signal'),
    cut = get('cut'),
    wind = get('wind');
  const cable = get('cable'),
    lines = get('lines'),
    wires = get('wires'),
    pipes = [...all('pipe'), get('bypass')];
  const wait = get('wait'),
    spin = get('spinner'),
    ready = get('ready'),
    sold = get('sold'),
    flag = get('flag'),
    queue = all('person');
  const publish = path('publish'),
    supplierVersion = get('publish');
  const capsules = all('capsule'),
    tin = get('tin'),
    lid = get('lid'),
    version = get('version'),
    promise = get('promise');
  const box = get('box'),
    test = all('test'),
    missing = get('missing'),
    stake = get('stake'),
    entries = all('entry'),
    threads = all('thread');
  return (beat: number) => {
    const p = (a: number, b: number) => part(beat, a, b);
    const rise = (a: number, b: number) => easeInOut(p(a, b));
    const send = p(3.32, 3.55);
    show(supplierVersion, send > 0 && send < 1);
    set(supplierVersion, 'transform', publish(send));
    const pin = spring(p(0, 0.4));
    set(card, 'transform', at(0, -271 * (1 - pin)) + ` rotate(${(1 - pin) * -11})`);
    comments.forEach((tag, i) => {
      const swing = spring(p(0.17 + i * 0.12, 0.54 + i * 0.12));
      show(tag, swing > 0);
      set(tag, 'transform', at(0, -133 * (1 - swing)) + `rotate(${(1 - swing) * 19 + (i - 1) * (small ? 1 : 2)})`);
    });
    const sag = rise(1, 1.25),
      gust = p(1, 1.35);
    const live = 1 - sag + rise(2, 2.11) - rise(2.29, 2.36) + rise(2.54, 2.62) - rise(3, 3.15);
    set(signal, 'opacity', live);
    show(cut, live < 0.5);
    show(wind, gust > 0 && gust < 1);
    set(wind, 'transform', at((small ? 440 : 1120) - (small ? 720 : 1400) * gust, small ? 106 : 184));
    show(lines, beat < 2.18);
    set(
      cable,
      'd',
      small ? `M219 82Q${222 - 153 * sag} ${98 + 319 * sag} 281 150` : `M407 125Q535 ${172 + 367 * sag} 642 150`,
    );
    for (const wire of [cable, wires]) set(wire, 'stroke-dashoffset', 1 - p(0.12, 0.52) + p(2, 2.17));
    show(ready, beat < 1.14);
    show(wait, beat >= 1.14 && beat < 2.4);
    set(spin, 'transform', `rotate(${p(1.14, 2.4) * 1080} 0 121)`);
    show(sold, beat >= 2.4 && beat < 2.84);
    show(flag, beat >= 2.84);
    queue.forEach((person, i) => {
      const enter = rise(1 + i * 0.1, 1.29 + i * 0.11),
        leave = rise(2.4 + i * 0.05, 2.71 + i * 0.05);
      const stride = Math.sin((enter + leave) * Math.PI * 7);
      const x = small ? 277 - 68 * i : 802 + 68 * i;
      set(
        person,
        'transform',
        at(
          x + (small ? -430 : 462) * (1 - enter) + (small ? 452 : 441) * leave,
          (small ? 476 : 459) + i * 7 - 5 * Math.abs(stride),
        ) + ` scale(${small ? -0.69 : 0.88} ${small ? 0.69 : 0.88})`,
      );
    });
    const install = rise(2, 2.11);
    for (const group of pipes) set(group, 'transform', `translate(0 ${-400 * (1 - install)})`);
    set(tin, 'transform', at(0, (1 - install) * 404));
    const v14 = p(2.11, 2.29),
      v15 = p(2.61, 2.84);
    [v14, v15].forEach((f, i) => {
      show(capsules[i], f > 0 && f < 1);
      set(capsules[i], 'transform', feed(f));
    });
    set(lid, 'transform', `rotate(${29 * (p(2.18, 2.26) - p(2.29, 2.36) + p(2.73, 2.8) - p(2.84, 2.89))} 57 -8)`);
    write(version, v15 === 1 ? 'v15' : v14 === 1 ? 'v14' : '—');
    const sale = rise(2.4, 2.55);
    show(promise, sale > 0);
    set(promise, 'transform', issue(sale) + ` scale(${small ? 0.68 : 0.88})`);
    set(box, 'transform', at(0, (1 - rise(3, 3.21)) * 400));
    test.forEach((ticket, i) => set(ticket, 'transform', at(0, 104 * (1 - rise(3.16 + i * 0.32, 3.34 + i * 0.32)))));
    set(missing, 'transform', at(0, (1 - rise(3.6, 3.81)) * 298));
    set(stake, 'transform', at(0, 351 * (1 - rise(4, 4.23))));
    entries.forEach((line, i) => {
      const t = p(4.1 + i * 0.05, 4.39 + i * 0.09);
      set(line, 'transform', at(-840 * (1 - Math.min(1, t * 2)), 0));
      set(threads[i], 'stroke-dashoffset', 1 - t);
    });
  };
}
