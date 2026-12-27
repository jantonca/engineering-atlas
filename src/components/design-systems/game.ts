import { play, el } from '../../scripts/sim';
import { easeInOut } from '../../scripts/scenes';
import { composition, rig, write, set, show } from './scene';
import { railway } from './delivery';
import {
  act,
  controls,
  available,
  start,
  teams,
  outcome,
  titles,
  observationDays,
  type Action,
  type Plan,
  type Night,
} from './night';

function meter(n: Night, bays: ReturnType<typeof outcome>, days: number) {
  const failed = bays.filter((b) => b.failed).length;
  const open = bays.filter((b) => b.open).length;
  const unsaved = bays.filter((b) => b.unsaved).length;
  const wired = bays.filter((b) => b.wired).length;
  const moved = bays.filter((b) => b.moved).length;
  if (failed || open || unsaved)
    return ['Build failures', String(failed), open ? '⚠ ' + open + ' shipped' : unsaved + ' unsaved'];
  if (n.actions.includes('verify')) return ['0 references', String(teams.length), 'Builds ✓'];
  if (n.actions.includes('observe')) return ['0 old calls', String(days), 'Days'];
  if (moved === teams.length)
    return [n.pilotPassed ? 'Check calls' : 'Retest portal', String(moved), 'Migrated'];
  if (n.actions.at(-1) === 'pilot')
    return ['Portal pilot', n.pilotPassed ? '1' : '!', n.pilotPassed ? 'Save ✓' : 'Old handler'];
  if (wired || bays.some((b) => b.sent)) return ['Rewired · ' + wired, String(moved), 'Migrated'];
  if (n.actions.includes('publish')) return ['Both pins', '0', 'Breaks'];
  if (n.actions.includes('screens')) return ['Screenshots', '20', 'Passed ✓'];
  return ['Builds', '—', ''];
}

// A tap need not move browser focus. Keep the lamps and latest result with the button when they fit.
function followAction(root: HTMLElement, button: HTMLButtonElement) {
  button.focus({ preventScroll: true });
  const art = root.querySelector('.art')!.getBoundingClientRect();
  const latest = root.querySelector('[data-found]:not([hidden]) li');
  const bottom =
    latest?.getBoundingClientRect().bottom ?? root.querySelector('.actions')!.getBoundingClientRect().bottom;
  const control = button.getBoundingClientRect();
  const inset = document.querySelector('[data-localnav]')?.getBoundingClientRect().height ?? 0;
  // At high zoom even the controls can be taller than the viewport. Respect the page's scroll padding.
  if (bottom - control.top > innerHeight - inset - 20) {
    button.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    return;
  }
  if (art.top < inset + 6 || bottom > innerHeight - 6) {
    const offset = Math.max(art.top - inset - 10, bottom - innerHeight + 10);
    window.scrollBy({ top: offset, behavior: 'instant' });
  }
}

export function startGame(root: HTMLElement) {
  const get = (s: string) => root.querySelector<HTMLElement>(s)!;
  const plans = [...root.querySelectorAll<HTMLButtonElement>('[data-plan]')];
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-action]')];
  const results = get('[data-result]');
  const games = { change: start('change'), add: start('add') };
  let selected: Plan = 'change';
  let index = 0,
    load = 0,
    days = 0,
    cancel = () => {};
  let bays = outcome(games[selected]);
  const draw = composition(root, (svg) => {
    const { light, stop, move } = railway(svg);
    const { get, all, small } = rig(svg);
    const faults = all('fault').map((group) => ({
      group,
      cross: group.querySelector('[data-cross]')!,
      label: group.querySelector('text')!,
    }));
    const loop = get('loop'),
      lock = get('failed-lock');
    const version = get('version'),
      header = get('meter'),
      display = get('display'),
      unit = get('unit');
    return (pos: number) => {
      const at = stop(pos);
      const n = games[selected];
      const did = (a: Action) => n.actions.includes(a);
      const open = bays.filter((b) => b.open).length;
      const unsaved = bays.some((b) => b.unsaved);
      move(at, did('break') ? open : bays.filter((b) => b.sent).length, load);
      bays.forEach((b, i) => light(i, b.lamp, Number(b.open)));
      faults.forEach(({ group, cross, label }, i) => {
        show(group, bays[i].open || bays[i].unsaved);
        set(cross, 'display', bays[i].open ? 'inline' : 'none');
        write(label, bays[i].open ? 'Off' : 'On');
        set(label, 'fill', bays[i].open ? '#ff9484' : '#ffda8b');
      });
      if (!small) {
        set(loop, 'd', 'M-49-7V-34a49 49 0 0 1 98 0v' + (open ? 0 : 27));
        show(lock, open > 0 || unsaved);
        const label = lock.querySelector('text')!;
        write(label, open ? '✕ Off' : 'Still On');
        set(label, 'fill', open ? '#ff7f74' : '#ffda8b');
      }
      write(version, did('break') ? '3.3.0' : did('remove') ? '4.0.0' : did('publish') ? '3.4.0' : '3.2');
      const data = meter(n, bays, days);
      [header, display, unit].forEach((node, i) => write(node, data[i]));
      set(unit, 'fill', open || unsaved ? '#ffc16a' : 'white');
      set(display, 'fill', bays.some((b) => b.failed) || data[1] === '!' ? '#ff9989' : '#a0f7e4');
    };
  });
  function render(message: string, action?: Action) {
    cancel();
    const n = games[selected];
    bays = outcome(n);
    plans.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === selected)));
    buttons.forEach((b) => {
      const a = b.dataset.action as Action;
      b.hidden = !controls[selected].includes(a);
      const enabled = available(n, a);
      if (a === 'pilot')
        write(b, n.actions.includes('pilot') && !n.pilotPassed ? 'Retest portal' : titles.pilot);
      b.setAttribute('aria-disabled', String(!enabled));
      // Keep focus on the activated control, then Tab moves to the next available action.
      b.tabIndex = enabled ? 0 : -1;
    });
    get('[data-help]').hidden = selected !== 'add';
    plans.forEach((button) => {
      const panel = get('[data-found="' + button.dataset.plan + '"]');
      panel.hidden = button.dataset.plan !== selected || !n.found.length;
      if (!panel.hidden)
        panel.querySelector('ul')!.replaceChildren(
          ...n.found.toReversed().map((s) => {
            const li = el('li', '', s);
            li.toggleAttribute('data-good', s.startsWith('✓'));
            return li;
          }),
        );
    });
    const delivery = teams.filter((t) => t.batch === action);
    const retest = action === 'pilot' && n.actions.indexOf('pilot') !== n.actions.lastIndexOf('pilot');
    const last = n.actions.findLast((a) => teams.some((t) => t.batch === a));
    const to = n.actions.includes('break') ? 3 : last ? teams.findLastIndex((t) => t.batch === last) : 0;
    const from = index;
    load = 0;
    days = n.actions.includes('observe') ? observationDays : 0;
    if (action === 'observe') {
      // Review a completed reporting window, with no real-time wait to unlock removal.
      cancel = play(
        700,
        1,
        (time) => {
          days = Math.floor((observationDays * time) / 700);
          index = to;
          draw(index);
        },
        () => {},
      );
    } else if (delivery.length || action === 'break') {
      cancel = play(
        440,
        1,
        (time) => {
          const p = easeInOut(time / 440);
          load = retest ? 0 : Math.ceil((delivery.length || 4) * (1 - p));
          index = from + p * (to - from);
          draw(index);
        },
        () => {},
      );
    } else draw((index = to));
    results.textContent = message;
  }
  plans.forEach((b) =>
    b.addEventListener('click', () => {
      selected = b.dataset.plan as Plan;
      render(games[selected].found.at(-1) ?? '');
      followAction(root, b);
    }),
  );
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const action = b.dataset.action as Action;
      const prev = games[selected];
      const next = act(prev, action);
      if (next === prev) return;
      games[selected] = next;
      render(next.found.slice(prev.found.length).join('. '), action);
      followAction(root, b);
    }),
  );
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]')!;
  reset.addEventListener('click', () => {
    games[selected] = start(selected);
    render('Plan reset.');
    followAction(root, reset);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const heading = document.getElementById('review-title');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.closest('.ref-head')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  get('.panel').hidden = false;
  render('');
}
