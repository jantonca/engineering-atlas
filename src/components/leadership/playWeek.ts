import { el } from '../../scripts/sim';
import { rig, show, set, write } from './scene';
import { checkedOrders, devices, legacy, matches } from './orders';
import { done, play, startWeek, type Action, type Week } from './week';

function draw(svg: SVGSVGElement, week: Week) {
  const { all, get } = rig(svg);
  const kiosk = week.readers[2];
  const mismatch = (kiosk.compared || kiosk.switched) && !week.fixed;
  week.readers.forEach(({ compared, switched, removed }, i) => {
    const checked = compared || switched;
    const bad = i === 2 && mismatch;
    const waiting = i === 2 && !week.updated;
    const count = bad ? matches[i] : checkedOrders(i);
    show(all('local')[i], !removed);
    write(all('read')[i], switched ? (waiting ? 'Live' : '0') : compared ? String(checkedOrders(i)) : '—');
    set(all('lever')[i], 'transform', `rotate(${switched ? 41 : -41})`);
    write(all('source')[i], switched ? 'Feed' : 'Local');
    show(all('compare')[i], checked);
    write(all('answer')[i * 2], removed ? '—' : '9 Apr');
    write(all('answer')[i * 2 + 1], bad ? '8 Apr' : '9 Apr');
    write(all('totals')[i], checked ? `${count} ✓` : 'Ready');
    set(all('totals')[i], 'x', bad ? -30 : 0);
  });
  write(get('quiet'), week.queued ? '14 days' : 'Hold');
  show(get('differences'), mismatch);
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

export function frostWeek(root: HTMLElement) {
  const plans = [startWeek(), startWeek()];
  let current = 0;
  const choices = root.querySelectorAll<HTMLButtonElement>('[data-plan]');
  const actions = root.querySelectorAll<HTMLButtonElement>('[data-action]');
  const message = root.querySelector<HTMLElement>('[role=status]')!;
  const log = root.querySelector<HTMLElement>('ul')!;
  function render(summary: string) {
    const week = plans[current];
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
    root.querySelectorAll<HTMLElement>('[data-controls]').forEach((group, i) => (group.hidden = i !== current));
    actions.forEach((button) => {
      const action = button.dataset.action as Action;
      if (action === 'replay') button.hidden = !week.readers[2].compared;
      button.setAttribute('aria-disabled', String(done(week, action, Number(button.dataset.station || 0))));
    });
    root.querySelectorAll<SVGSVGElement>('.art > svg').forEach((svg) => draw(svg, week));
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
      current = Number(plan);
      render('');
    } else if (action) {
      render(play(plans[current], action as Action, Number(station || 0)));
    } else {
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
