import { part, easeInOut } from '../../scripts/scenes';
import { el, reducedMotion } from '../../scripts/sim';
import { rig, show, set, write } from './scene';
import { checkedOrders, devices, legacy, matches, midnight } from './orders';
import { done, play, startWeek, unresolved, type Action, type Week } from './week';

function draw(svg: SVGSVGElement, week: Week) {
  const { all, get } = rig(svg);
  const kiosk = week.readers[2];
  const mismatch = unresolved(week);
  week.readers.forEach(({ compared, switched, removed }, i) => {
    const checked = compared || switched;
    const bad = i === 2 && mismatch;
    const waiting = i === 2 && !week.updated;
    const count = bad ? matches[i] : checkedOrders(i);
    show(all('local')[i], !removed);
    write(all('read')[i], switched && waiting ? 'Live' : compared ? String(checkedOrders(i)) : '—');
    set(all('lever')[i], 'transform', `rotate(${switched ? 41 : -41})`);
    write(all('source')[i], switched ? 'Feed' : 'Local');
    show(all('compare')[i], compared);
    const served = all('served')[i];
    show(served, switched && !compared);
    write(served, bad ? 'Hold · 8 Apr' : '9 Apr');
    write(all('answer')[i * 2], removed ? '—' : '9 Apr');
    write(all('answer')[i * 2 + 1], bad ? '8 Apr' : '9 Apr');
    write(all('totals')[i], compared ? `${count} ✓` : checked ? (bad ? `${midnight} orders ✕` : 'Served ✓') : 'Ready');
    set(all('totals')[i], 'x', bad && compared ? -30 : 0);
  });

  show(get('differences'), mismatch && kiosk.compared);
  all('expected').forEach((text) => write(text, kiosk.compared ? '9 Apr ✓' : 'Promised'));
  all('bad').forEach((ticket) => show(ticket, mismatch));
  all('app').forEach((version, i) => {
    const old = i >= devices - legacy && !week.updated;
    const down = kiosk.removed && old;
    write(version, old ? 'v4.2' : 'v4.3');
    set(all('screen')[i], 'fill', down ? '#030509' : '#0f3137');
    show(all('online')[i], !old && (week.updated || kiosk.switched));
    show(all('down')[i], down);
  });
}

// A removal advances the simulation past frost week. Replay the observation
// period on the local calendar, even when the reader skipped comparison.
function retirement(svg: SVGSVGElement, i: number) {
  const { all, small } = rig(svg);
  const local = all('local')[i],
    read = all('read')[i],
    roll = all('roll')[i],
    counter = all('counter')[i],
    label = all('quiet')[i],
    pin = all('tack')[i];
  return (progress: number | null) => {
    const p = progress ?? 0;
    if (progress !== null) {
      show(local, p < 1);
      write(roll, '0');
      if (p >= 0.24) write(read, '0');
    }
    set(counter, 'transform', `translate(0 ${p >= 0.24 ? 0 : -30 * part(p, 0, 0.24)})`);
    const days = Math.floor(part(p, 0.24, 0.63) * 14);
    write(label, days ? `${days} ${days === 1 ? 'day' : 'days'}` : 'Hold');
    set(pin, 'transform', `translate(0 ${-145 * part(p, 0.77, 0.84)})`);
    const drop = easeInOut(part(p, 0.82, 1));
    set(local, 'transform', `translate(${-58 * drop} ${(small ? 710 : 550) * drop}) rotate(${-29 * drop})`);
  };
}

export function frostWeek(root: HTMLElement) {
  const plans = [startWeek(), startWeek()];
  let current = 0;
  const choices = root.querySelectorAll<HTMLButtonElement>('[data-plan]');
  const actions = root.querySelectorAll<HTMLButtonElement>('[data-action]');
  const message = root.querySelector<HTMLElement>('[role=status]')!;
  const log = root.querySelector<HTMLElement>('ul')!;
  const views = [...root.querySelectorAll<SVGSVGElement>('.art > svg')];
  const exits = plans[0].readers.map((_, i) => views.map((svg) => retirement(svg, i)));
  const running = new Map<number, number>();
  let frame = 0;
  function progress(i: number, now: number) {
    const start = running.get(i);
    const p = start === undefined ? null : part(now, start, start + 1920);
    exits[i].forEach((pose) => pose(p));
    if (p === 1) running.delete(i);
  }
  function tick(now: number) {
    running.forEach((_, i) => progress(i, now));
    frame = running.size ? requestAnimationFrame(tick) : 0;
  }
  function render(summary: string) {
    const week = plans[current];
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
    root.querySelectorAll<HTMLElement>('[data-controls]').forEach((group, i) => (group.hidden = i !== current));
    actions.forEach((button) => {
      const action = button.dataset.action as Action;
      if (action === 'replay') button.hidden = !week.readers[2].compared && !week.readers[2].switched;
      button.setAttribute('aria-disabled', String(done(week, action, Number(button.dataset.station || 0))));
    });
    views.forEach((svg) => draw(svg, week));
    exits.forEach((_, i) => progress(i, performance.now()));
    if (!frame && running.size) frame = requestAnimationFrame(tick);
    log.replaceChildren(
      ...week.found.map(({ tone, text }) => {
        const item = el('li', tone);
        item.append(el('b', '', { good: '✓', bad: '✕', warn: '⚠' }[tone]), document.createTextNode(' ' + text));
        return item;
      }),
    );
    log.hidden = !week.found.length;
    message.textContent = summary;
  }
  root.addEventListener('click', (e) => {
    const button = (e.target as Element).closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const { plan, action, station } = button.dataset;
    if (plan !== undefined) {
      if (current === Number(plan)) return;
      running.clear();
      current = Number(plan);
      render('');
    } else if (action) {
      const i = Number(station || 0);
      const week = plans[current];
      const result = play(week, action as Action, i);
      // Cutting off live v4.2 readers causes an immediate outage, with no quiet period.
      if (action === 'remove' && week.readers[i].removed && (i !== 2 || week.updated) && !reducedMotion())
        running.set(i, performance.now());
      render(result);
    } else {
      running.clear();
      plans[current] = startWeek();
      render('Plan reset.');
    }
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      document.getElementById('week-end')!.focus();
    }
  });
  render('');
  root.hidden = false;
}
