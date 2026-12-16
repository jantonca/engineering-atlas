import { part, easeInOut } from '../../scripts/scenes';
import { at, rig, set, show, spring, write } from './scene';

export function migrate(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const tray = get('tray'),
    board = get('board'),
    holes = all('hole'),
    soil = all('soil'),
    tool = get('pencil-tool'),
    marks = all('pencil'),
    ticks = all('approval');
  const differences = get('differences'),
    wrong = get('wrong'),
    rejected = get('rejected');
  const totals = all('totals'),
    compares = all('compare'),
    answers = all('answer'),
    orders = all('order'),
    mismatch = all('bad'),
    bell = get('bell'),
    lock = get('lockout'),
    zone = get('zone');
  const old = all('local'),
    paper = all('paper'),
    levers = all('lever'),
    sources = all('source'),
    reads = all('read'),
    next = all('roll'),
    counters = all('counter');
  const edit = get('test-edit'),
    expect = get('expect'),
    reject = get('reject'),
    drawer = get('drawer'),
    replay = get('replay'),
    saved = all('saved');
  const rack = get('devices'),
    quiet = get('quiet'),
    versions = all('app'),
    lights = all('online');
  const routes = (key: string) => all(key).map((_, i) => path(key + i));
  const slots = routes('order'),
    failures = routes('bad'),
    checks = routes('saved');
  return (beat: number) => {
    const p = (a: number, b: number) => part(beat, a, b);
    const slide = (a: number, b: number) => easeInOut(p(a, b));
    const pass = p(1.03, 1.39),
      bad = p(1.39, 1.79) * 3,
      fix = beat >= 3.62;
    const rerun = beat >= 3.62,
      f = rerun ? p(3.62, 3.78) : p(3.31, 3.46);
    // Resolve moving tickets together, before any SVG writes trigger layout.
    const order = pass * 4;
    const slotPositions = slots.map((route) => route(order % 1));
    const misses = failures.map((route, i) => {
      const fraction = part(bad - i, 0, 1) * (1 - slide(3, 3.13));
      return { position: route(fraction), visible: fraction > 0 };
    });
    const replayPositions = checks.map((route, i) => {
      const fraction = part(f * 10 - i * 0.12, 0, 9.64);
      return { position: route((fraction * 10) % 1), visible: fraction > 0 && fraction < 1 };
    });
    const contact = spring(p(0.09, 0.36));
    set(tray, 'transform', at(0, 425 * slide(1, 1.17)));
    set(board, 'transform', at(0, -(small ? 76 : 49) * (1 - contact) - 30 * slide(0.37, 0.49)));
    const puff = p(0.16, 0.36);
    holes.forEach((hole, i) => {
      set(hole, 'transform', `scale(${spring(p(0.14, 0.26))})`);
      show(soil[i], puff > 0 && puff < 1);
      set(soil[i], 'transform', at(0, -31 * puff) + ` scale(${1 - puff})`);
    });
    set(
      tool,
      'transform',
      at(93 + 78 * slide(0.54, 0.62) + Math.sin(beat * 85) * 13, -7 - 310 * (1 - slide(0.33, 0.44) + slide(0.67, 0.8))),
    );
    show(tool, beat > 0.33 && beat < 0.8);
    marks.forEach((stroke, i) => {
      set(stroke, 'stroke-dashoffset', 1 - p(0.42 + i * 0.15, 0.54 + i * 0.15));
      set(ticks[i], 'transform', `scale(${spring(p(0.66 + i * 0.055, 0.83 + i * 0.055))})`);
    });

    const switchAt = [2.02, 2.33, 3.79];
    const retireAt = [4.23, 4.32, 4.72];
    const counts = [120, 34, 54];
    levers.forEach((lever, i) => {
      const t = switchAt[i],
        flip = spring(p(t, t + (i === 2 ? 0.1 : 0.26))),
        active = flip > 0.55;
      set(lever, 'transform', `rotate(${-41 + 82 * flip})`);
      write(sources[i], active ? 'Feed' : 'Local');
      set(paper[i], 'fill', active ? '#c8c6bd' : 'url(#stock)');
      const remove = slide(retireAt[i], retireAt[i] + 0.14);
      set(old[i], 'transform', at(-45 * remove, -(small ? 630 : 325) * remove) + ` rotate(${remove * -33})`);
      show(old[i], remove < 1);
      const count = Math.round(counts[i] * pass);
      const actual = count + (i === 2 ? Math.floor(bad) : 0);
      const number = beat < 4 ? actual : actual * (1 - p(4, i === 2 ? 4.47 : 4.2));
      write(reads[i], String(Math.ceil(number)));
      write(next[i], String(Math.max(0, Math.ceil(number) - 1)));
      set(counters[i], 'transform', at(0, -30 * (Math.ceil(number) - number)));

      const stage = p(1 + i * 0.025, 1.16 + i * 0.025);
      // Roll printed dates behind the window at full type size.
      const fold = pass < 1 ? Math.sin(order * Math.PI * 2) * 7 : 0;
      show(compares[i], stage > 0);
      set(compares[i], 'transform', at(0, fold - 51 * (1 - stage)));
      write(answers[i * 2 + 1], i === 2 && bad > 0.5 && !fix ? '8 Apr' : '9 Apr');
      write(answers[i * 2], remove > 0.5 ? '—' : '9 Apr');
      show(orders[i], pass > 0 && pass < 1);
      set(orders[i], 'transform', slotPositions[i]);
      const status = i === 2 && beat >= 3.78 ? 'Replay · 40 ✓' : `${count} ✓`;
      // Keep the failure strokes separate. Changing the cross glyph here forced expensive font fallback.
      if (i === 2) {
        const failed = bad >= 1 && beat < 3.78;
        set(totals[i], 'x', failed ? -30 : 0);
        show(differences, failed);
        write(wrong, String(Math.floor(bad)));
      }
      write(totals[i], beat < 1 ? 'Lookup' : status);
    });

    mismatch.forEach((ticket, i) => {
      set(ticket, 'transform', misses[i].position);
      show(ticket, misses[i].visible);
    });
    set(bell, 'transform', `rotate(${Math.sin(bad * Math.PI * 4) * 29})`);
    set(lock, 'transform', `scale(${spring(p(1.55, 1.78)) * (1 - slide(3.72, 3.8))})`);
    show(lock, beat > 1.55 && beat < 3.8);
    show(zone, beat > 2 && beat < 3.1);
    set(
      zone,
      'transform',
      at(280 * (1 - slide(2, 2.2) + slide(3, 3.1)), 0) + `rotate(${12 * (1 - spring(p(2, 2.38)))})`,
    );

    const replaced = beat >= 3.135;
    set(edit, 'transform', at(-550 * (1 - slide(3, 3.1) + slide(3.55, 3.63)), 0));
    show(edit, beat > 3 && beat < 3.63);
    write(expect, replaced ? '8 Apr · test ✓' : '9 Apr');
    set(expect, 'transform', at(0, Math.sin(Math.PI * p(3.1, 3.17)) * 10));
    show(reject, beat >= 3.5 && beat < 3.63);
    set(drawer, 'transform', at(0, 340 * (1 - slide(3.16, 3.32) + slide(4, 4.15))));
    // Four stacks of ten tickets, played through the same lookup on each run.
    const checked = Math.floor(f * 40);
    show(rejected, f === 1 && !rerun);
    set(replay, 'x', f === 1 && !rerun ? 50 : 78);
    write(replay, f === 1 ? (rerun ? '40 ✓' : '37 ✓') : `Replay · ${checked}`);
    saved.forEach((ticket, i) => {
      set(ticket, 'transform', replayPositions[i].position);
      show(ticket, replayPositions[i].visible);
    });

    set(rack, 'transform', at(0, 340 * (1 - slide(4.04, 4.19))));
    versions.forEach((version, i) => {
      const turn = i < 4 ? 1 : p(4.23 + (i - 4) * 0.12, 4.34 + (i - 4) * 0.12);
      set(version, 'transform', at(0, -7 * Math.sin(turn * Math.PI)));
      write(version, turn >= 0.5 ? 'v4.3' : 'v4.2');
      show(lights[i], turn >= 0.5);
    });
    const days = Math.floor(p(4.47, 4.7) * 14);
    write(
      quiet,
      beat < 4.285
        ? '2 kiosks need v4.3'
        : beat < 4.405
          ? '1 kiosk needs v4.3'
          : beat < 4.47
            ? '6 kiosks on v4.3'
            : `0 reads · ${days} ${days === 1 ? 'day' : 'days'}`,
    );
  };
}
