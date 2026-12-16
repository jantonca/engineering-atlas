// Order on the rail is delivery order. A lock belongs to the product, even
// where Nivrelle uses the shared Switch only for other settings.
export const wrappers = ['Portal', 'Dealer', 'App', 'Arc'];
export const teams = [...wrappers, 'Mile', 'Config', ...Array<string>(14).fill('')].map((name, i) => ({
  name,
  wrapper: i < wrappers.length,
  eligible: i !== 5,
  brand: i < 3 || i === 5 ? -1 : i === 3 || (i >= 13 && i < 17) ? 1 : i >= 17 ? 2 : 0,
  batch: i === 0 ? ('pilot' as const) : i < 6 ? ('five' as const) : ('rest' as const),
}));
export type Plan = 'change' | 'add';
export type Action =
  | 'screens'
  | 'break'
  | 'publish'
  | 'rewrite'
  | 'pair'
  | 'pilot'
  | 'five'
  | 'rest'
  | 'remove';
export const controls: Record<Plan, Action[]> = {
  change: ['screens', 'break'],
  add: ['publish', 'rewrite', 'pair', 'pilot', 'five', 'rest', 'remove'],
};
export const titles: Record<Action, string> = {
  screens: 'Run screenshot tests',
  break: 'Publish to all 20',
  publish: 'Publish 3.4.0',
  rewrite: 'Run the codemod',
  pair: 'Pair on a wrapper',
  pilot: 'Pilot owner portal',
  five: 'Send to the next 5',
  rest: 'Send to the remaining 14',
  remove: 'Remove onChange (4.0.0)',
};
export function start(plan: Plan) {
  return { plan, actions: [] as Action[], found: [] as string[], paired: 0 };
}
export type Night = ReturnType<typeof start>;
export function available(n: Night, a: Action) {
  return (
    controls[n.plan].includes(a) &&
    !n.actions.includes('break') &&
    !n.actions.includes('remove') &&
    (a === 'pair' ? n.paired < wrappers.length : !n.actions.includes(a)) &&
    (n.plan === 'change' || a === 'publish' || n.actions.includes('publish'))
  );
}
export type Lamp = 'off' | 'pass' | 'shipped' | 'fail' | 'direct' | 'wrapper' | 'wired' | 'waiting';
export function outcome(n: Night) {
  const did = (a: Action) => n.actions.includes(a);
  const end = did('break') || did('remove');
  return teams.map((t, i) => {
    const wired = t.wrapper ? i < n.paired : did('rewrite');
    const sent = did(t.batch);
    const moved = sent && wired;
    const failed = end && !moved && !t.wrapper;
    const open = end && !moved && t.wrapper;
    const lamp: Lamp = failed
      ? 'fail'
      : open
        ? 'shipped'
        : end || moved || did('screens')
          ? 'pass'
          : wired
            ? 'wired'
            : sent
              ? 'waiting'
              : 'off';
    return { wired, sent, moved, failed, open, lamp };
  });
}
export function act(n: Night, a: Action): Night {
  if (!available(n, a)) return n;
  const next = {
    ...n,
    actions: [...n.actions, a],
    paired: n.paired + Number(a === 'pair'),
    found: [...n.found],
  };
  const add = (s: string) => next.found.push(s);
  const bays = outcome(next);
  if (a === 'screens') add('✓ All 20 screenshots match');
  if (a === 'publish') add('✓ 3.4.0 keeps both callbacks');
  if (a === 'rewrite') add('✓ 16 direct callers rewired');
  if (a === 'pair') add('✓ ' + wrappers[n.paired] + ' rewired');
  if (a === 'pilot' || a === 'five' || a === 'rest') {
    if (a !== 'pilot' && !n.actions.includes('pilot') && !n.found.includes('⚠ Batch sent without a pilot'))
      add('⚠ Batch sent without a pilot');
    const group = bays.filter((_, i) => teams[i].batch === a);
    const old = group.filter((t) => !t.wired).length;
    const count = a === 'pilot' ? 'Pilot' : group.length + ' sent';
    add(
      old
        ? '⚠ ' + count + ' · ' + old + ' still on onChange'
        : a === 'pilot'
          ? '✓ Portal · pointer, keyboard, one save, reopened On'
          : '✓ ' + count + ' · new callback',
    );
  }
  if (a === 'remove' || a === 'break') {
    const failed = bays.filter((t) => t.failed).length;
    const open = teams.filter((_, i) => bays[i].open);
    if (failed) add('⚠ ' + failed + ' builds failed on upgrade');
    if (open.length)
      add(
        '✕ ' +
          open.length +
          (open.length === 1 ? ' product' : ' products') +
          ' saved the lock as off · ' +
          open.map((t) => t.name).join(', '),
      );
    if (!failed && !open.length) add('✓ 4.0.0 removed onChange after 0 calls');
  }
  return next;
}
