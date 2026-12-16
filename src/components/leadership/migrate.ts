import { matches, midnight, savedCount, savedStacks, checkedOrders, legacy, replayTotal } from './orders';
import { part, easeInOut, easeOut } from '../../scripts/scenes';
import { at, rig, set, show, spring, write } from './scene';

export function migrate(svg: SVGSVGElement) {
  const { get, all, path, small } = rig(svg);
  const channels = all('channel'),
    tacks = all('tack'),
    pencil = get('edit-pencil'),
    crossed = all('replay-fail'),
    correction = get('correction');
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
    trace = all('trace');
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
    quiet = all('quiet'),
    exception = get('exception'),
    versions = all('app'),
    lights = all('online');
  const routes = (key: string) => all(key).map((_, i) => path(key + i));
  const slots = routes('order'),
    failures = routes('bad'),
    checks = routes('saved');
  return (beat: number) => {
    const p = (a: number, b: number) => part(beat, a, b);
    const slide = (a: number, b: number) => easeInOut(p(a, b));
    const pass = p(1.01, 1.27),
      bad = p(1.27, 1.61) * midnight,
      fix = beat >= 3.64;
    const rerun = beat >= 3.64,
      f = rerun ? p(3.64, 3.78) : p(3.26, 3.42);
    // Resolve moving tickets together, before any SVG writes trigger layout.
    const order = pass * 4;
    const slotPositions = slots.map((route) => route(order % 1));
    const misses = failures.map((route, i) => {
      const fraction = part(bad - i, 0, 1);
      return { position: route(fraction), visible: fraction > 0 };
    });
    const replayPositions = checks.map((route, i) => {
      // Start with the stack nearest the slot so tickets don't overtake one another.
      const delay = (checks.length - 1 - i) * 0.012;
      const fraction = part(f - delay, 0, 1 - (checks.length - 1) * 0.012);
      return { position: route((fraction * savedStacks[i]) % 1), visible: fraction > 0 && fraction < 1 };
    });
    const contact = spring(p(0.09, 0.36));
    set(tray, 'transform', at(0, 425 * slide(1, 1.17)));
    set(board, 'transform', at(-850 * slide(0.24, 0.42), -(small ? 56 : 43) * (1 - contact) - 25 * slide(0.24, 0.32)));
    channels.forEach((channel, i) =>
      set(channel, 'stroke-dashoffset', 1 - (i < 5 ? p(0.32, 0.48) : p(0.48, 0.61)) + p(1, 1.08)),
    );
    const puff = p(0.16, 0.36);
    holes.forEach((hole, i) => {
      set(hole, 'transform', `scale(${spring(p(0.14, 0.26))})`);
      show(soil[i], puff > 0 && puff < 1);
      set(soil[i], 'transform', at(0, -31 * puff) + ` scale(${1 - puff})`);
    });
    set(
      tool,
      'transform',
      at(93 + 78 * slide(0.54, 0.62) + Math.sin(beat * 85) * 13 + 456 * (1 - slide(0.33, 0.44) + slide(0.67, 0.8)), -7),
    );
    show(tool, beat > 0.33 && beat < 0.8);
    marks.forEach((stroke, i) => {
      set(stroke, 'stroke-dashoffset', 1 - p(0.42 + i * 0.15, 0.54 + i * 0.15));
      set(ticks[i], 'transform', `scale(${spring(p(0.66 + i * 0.055, 0.83 + i * 0.055))})`);
    });

    // Matching ordinary orders doesn't cover heated vans. Trade stays local until decision 4.
    const tie = p(2, 2.24);
    show(exception, tie > 0);
    set(exception, 'transform', `rotate(${12 * Math.sin(12 * tie) * (1 - tie) ** 2}) scale(${easeOut(tie)})`);

    levers.forEach((lever, i) => {
      const trade = i === 1;
      const flip = trade ? 0 : spring(i === 0 ? p(2.02, 2.28) : p(3.79, 3.89));
      const active = flip > 0.55;
      set(lever, 'transform', `rotate(${-41 + 82 * flip})`);
      write(sources[i], active ? 'Feed' : 'Local');
      set(paper[i], 'opacity', active ? 1 : 0);
      const lastRead = i === 0 ? 4.14 : 4.34;
      const retire = i === 0 ? 4.49 : 4.69;
      const remove = trade ? 0 : slide(retire, retire + 0.14);
      if (!trade) {
        const days = Math.floor(p(lastRead, lastRead + 0.23) * 14);
        write(quiet[i], days ? `${days} ${days === 1 ? 'day' : 'days'}` : 'Hold');
        // In the stacked view, clear the shelf before falling past trade’s calendar.
        const drop = small ? at(-160 * remove, 115 * remove ** 2) : at(-48 * remove, 480 * remove);
        set(old[i], 'transform', drop + ` rotate(${remove * -33})`);
        const unpin = slide(retire - 0.04, retire);
        set(tacks[i], 'transform', small ? at(-102 * unpin, -30 * unpin) : at(0, -172 * unpin));
        show(old[i], remove < 1);
      }
      const count = Math.round(matches[i] * pass);
      const actual = count + (i === 2 ? Math.floor(bad) : 0);
      const early = 1 + Math.floor((matches[i] - 1) * p(0, 1.27));
      const number = beat < 4 || trade ? Math.max(early, actual) : checkedOrders(i) * (1 - p(4, lastRead));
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
      const status = i === 2 && fix ? (beat >= 3.78 ? replayTotal : 'Store time') : `${count} ✓`;
      // Keep the failure strokes separate. Changing the cross glyph here forced expensive font fallback.
      if (i === 2) {
        const failed = bad >= 1 && !fix;
        set(totals[i], 'x', failed ? -30 : 0);
        show(differences, failed);
        write(wrong, String(Math.floor(bad)));
      }
      write(totals[i], beat < 1 ? 'Lookup' : status);
    });

    const flip = (i: number) => Math.cos(Math.PI * slide(2 + i * 0.04, 2.16 + i * 0.04));
    mismatch.forEach((ticket, i) => {
      const face = flip(i);
      set(ticket, 'transform', misses[i].position + ` scale(1 ${Math.max(0, face)})`);
      show(ticket, misses[i].visible && face > 0);
    });
    trace.forEach((ticket, i) => {
      const back = -flip(i);
      show(ticket, back > 0 && beat < 3.13);
      set(ticket, 'transform', at(0, 180 * slide(3, 3.13)) + ` scale(1 ${Math.max(0, back)})`);
    });
    set(bell, 'transform', `rotate(${Math.sin(bad * Math.PI * 4) * 29})`);
    set(lock, 'transform', `scale(${spring(p(1.45, 1.64)) * (1 - slide(3.72, 3.8))})`);
    show(lock, beat > 1.45 && beat < 3.8);

    const replaced = beat >= 3.135;
    set(edit, 'transform', at((small ? -550 : 690) * (1 - slide(3, 3.1) + slide(4, 4.13)), 0));
    show(edit, beat > 3 && beat < 4.13);
    write(expect, replaced ? '8 Apr · test ✓' : '9 Apr');
    set(expect, 'transform', at(0, Math.sin(Math.PI * p(3.1, 3.17)) * 10));
    const stroke = p(3.08, 3.22);
    set(
      pencil,
      'transform',
      at(-85 + 142 * stroke, -14 + 5 * Math.sin(28 * stroke) - 280 * (1 - slide(3.025, 3.09) + slide(3.21, 3.27))),
    );
    set(pencil, 'opacity', beat > 3.025 && beat < 3.27 ? 1 : 0);
    set(reject, 'stroke-dashoffset', 1 - p(3.51, 3.59));
    set(correction, 'opacity', fix ? 1 : 0);
    crossed.forEach((ticket, i) => {
      const extend = slide(3.37 + i * 0.03, 3.44 + i * 0.03) - slide(3.61, 3.68);
      show(ticket, extend > 0);
      set(ticket, 'transform', at(0, 100 * (1 - extend)));
    });
    set(drawer, 'transform', at(0, 340 * (1 - slide(3.16, 3.32) + slide(4, 4.15))));
    // Both runs use the same saved tickets.
    const checked = Math.floor(f * savedCount);
    show(rejected, f === 1 && !rerun);
    set(replay, 'x', f === 1 && !rerun ? 50 : 78);
    write(replay, f === 1 ? `${rerun ? savedCount : savedCount - midnight} ✓` : `Replay · ${checked}`);
    saved.forEach((ticket, i) => {
      set(ticket, 'transform', replayPositions[i].position);
      show(ticket, replayPositions[i].visible);
    });

    set(rack, 'transform', at(0, 340 * ((small ? 1 : 1 - slide(1, 1.19) + slide(3, 3.12)) - slide(4.04, 4.16))));
    versions.forEach((version, i) => {
      const update = i - (versions.length - legacy);
      const turn = update < 0 ? 1 : p(4.15 + update * 0.09, 4.23 + update * 0.09);
      set(version, 'transform', at(0, -7 * Math.sin(turn * Math.PI)));
      write(version, turn >= 0.5 ? 'v4.3' : 'v4.2');
      show(lights[i], turn >= 0.5);
    });
  };
}
