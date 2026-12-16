import { play, el } from '../../scripts/sim';
import { easeInOut } from '../../scripts/scenes';
import { composition, rig, write, set, show } from './scene';
import { railway } from './delivery';
import { act, controls, available, start, teams, outcome, type Action, type Plan } from './night';

export function startGame(root: HTMLElement) {
  const get = (s: string) => root.querySelector<HTMLElement>(s)!;
  const plans = [...root.querySelectorAll<HTMLButtonElement>('[data-plan]')];
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-action]')];
  const results = get('[data-result]');
  const games = { change: start('change'), add: start('add') };
  let selected: Plan = 'change';
  let index = 0,
    load = 0,
    cancel = () => {};
  let bays = outcome(games[selected]);
  const draw = composition(root, (svg) => {
    const { light, stop, move } = railway(svg);
    const { get, all, small } = rig(svg);
    const faults = all('fault'),
      loop = get('loop'),
      lock = get('failed-lock');
    const version = get('version'),
      meter = get('meter'),
      display = get('display'),
      unit = get('unit');
    return (pos: number) => {
      const at = stop(pos);
      const n = games[selected];
      const did = (a: Action) => n.actions.includes(a);
      const failed = bays.filter((b) => b.failed).length,
        open = bays.filter((b) => b.open).length;
      const sent = bays.filter((b) => b.sent).length,
        wired = bays.filter((b) => b.wired).length;
      const moved = bays.filter((b) => b.moved).length;
      move(at, did('break') ? open : sent, load);
      bays.forEach((b, i) => light(i, b.lamp, b.open));
      faults.forEach((fault, i) => show(fault, bays[i].open));
      if (!small) {
        set(loop, 'd', 'M-49-7V-34a49 49 0 0 1 98 0v' + (open ? 0 : 27));
        show(lock, open > 0);
      }
      write(version, did('break') ? '3.3.0' : did('remove') ? '4.0.0' : did('publish') ? '3.4.0' : '3.2');
      const data =
        failed || open
          ? ['Build failures', String(failed), open ? '⚠ ' + open + ' shipped' : '0 open']
          : did('remove')
            ? ['Old calls', '0', 'Removed ✓']
            : wired || sent
              ? ['Rewired · ' + wired, String(moved), 'Migrated']
              : did('publish')
                ? ['Both pins', '0', 'Breaks']
                : did('screens')
                  ? ['Screenshots', '20', 'Passed ✓']
                  : ['Builds', '—', ''];
      [meter, display, unit].forEach((node, i) => write(node, data[i]));
      set(unit, 'fill', open ? '#ffc16a' : 'white');
      set(display, 'fill', failed || open ? '#ff9989' : '#a0f7e4');
    };
  });
  function render(message: string, batch?: Action) {
    cancel();
    const n = games[selected];
    bays = outcome(n);
    plans.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === selected)));
    get('[data-help]').hidden = selected !== 'add';
    buttons.forEach((b) => {
      const a = b.dataset.action as Action;
      b.hidden = !controls[selected].includes(a);
      const enabled = available(n, a);
      b.setAttribute('aria-disabled', String(!enabled));
      // Keep focus on the activated control, then Tab moves to the next available action.
      b.tabIndex = enabled ? 0 : -1;
    });
    plans.forEach((button) => {
      const panel = get('[data-found="' + button.dataset.plan + '"]');
      panel.hidden = button.dataset.plan !== selected || !n.found.length;
      if (!panel.hidden)
        panel.querySelector('ul')!.replaceChildren(
          ...n.found.map((s) => {
            const li = el('li', '', s);
            li.toggleAttribute('data-good', s.startsWith('✓'));
            return li;
          }),
        );
    });
    const stops = teams.flatMap((t, i) => (t.batch === batch ? [i] : []));
    const last = n.actions.findLast((a) => teams.some((t) => t.batch === a));
    const to = n.actions.includes('break') ? 3 : last ? teams.findLastIndex((t) => t.batch === last) : 0;
    const from = index;
    load = 0;
    if (stops.length || batch === 'break') {
      cancel = play(
        440,
        1,
        (time) => {
          const p = easeInOut(time / 440);
          load = Math.ceil((stops.length || 4) * (1 - p));
          index = from + p * (to - from);
          draw(index);
        },
        () => {},
      );
    } else draw((index = to));
    results.textContent = message;
    // Leave the focused control in view even with large type or a short screen.
    if (root.contains(document.activeElement) && matchMedia('(max-width:64rem)').matches) {
      const top = get('.art').getBoundingClientRect().top;
      const end = document.activeElement!.getBoundingClientRect().bottom;
      window.scrollBy({ top: Math.max(top - 64, end + 8 - innerHeight), behavior: 'instant' });
    }
  }
  plans.forEach((b) =>
    b.addEventListener('click', () => {
      selected = b.dataset.plan as Plan;
      render(games[selected].found.at(-1) ?? '');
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
    }),
  );
  get('[data-reset]').addEventListener('click', () => {
    games[selected] = start(selected);
    render('Plan reset.');
  });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const after = document.getElementById('review');
    if (after) {
      after.tabIndex = -1;
      after.focus();
    }
  });
  get('.panel').hidden = false;
  render('');
}
