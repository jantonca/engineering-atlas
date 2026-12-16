// Order on the rail is delivery order. A lock belongs to the product, even
// where Nivrelle uses the shared Switch only for other settings.
export const wrappers = ['Portal', 'Dealer', 'App', 'Arc'];
export const observationDays = 14;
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
  | 'observe'
  | 'verify'
  | 'remove';
export const controls: Record<Plan, Action[]> = {
  change: ['screens', 'break'],
  add: ['publish', 'rewrite', 'pair', 'pilot', 'five', 'rest', 'observe', 'verify', 'remove'],
};
export const titles: Record<Action, string> = {
  screens: 'Run screenshot tests',
  break: 'Publish to all 20',
  publish: 'Publish 3.4.0',
  rewrite: 'Run the codemod',
  pair: 'Pair on a wrapper',
  pilot: 'Pilot owner portal',
  five: 'Send to the next 5',
  rest: 'Send to the last 14',
  observe: `Check ${observationDays} days of calls`,
  verify: 'Search & build',
  remove: 'Remove onChange',
};
export function start(plan: Plan) {
  return { plan, actions: [] as Action[], found: [] as string[], paired: 0, pilotPassed: false };
}
export type Night = ReturnType<typeof start>;
export function available(n: Night, a: Action) {
  const did = (action: Action) => n.actions.includes(action);
  if (!controls[n.plan].includes(a) || did('break') || did('remove')) return false;
  if (n.plan === 'add' && !did('publish')) return a === 'publish';
  if (a === 'pair') return n.paired < wrappers.length;
  // Pairing starts with the portal. Rewiring it cannot retroactively test the new handler.
  if (a === 'pilot') return !did('pilot') || (n.paired > 0 && !n.pilotPassed);
  if (a === 'observe') return !did(a) && n.pilotPassed && outcome(n).every((b) => b.moved);
  // A caller that passes both props can still depend on the silent one.
  if (a === 'verify') return did('observe') && !did(a);
  // Leave the early-removal failure playable. A clean release needs evidence.
  if (a === 'remove') return did('verify') || outcome(n).some((b) => !b.moved);
  return !did(a);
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
    // 3.3.0 calls the handler with the wrong payload. 4.0.0 never calls it.
    const open = did('break') && t.wrapper;
    const unsaved = did('remove') && !moved && t.wrapper;
    const lamp: Lamp = failed
      ? 'fail'
      : open || unsaved
        ? 'shipped'
        : end || moved || did('screens')
          ? 'pass'
          : wired
            ? 'wired'
            : sent
              ? 'waiting'
              : 'off';
    return { wired, sent, moved, failed, open, unsaved, lamp };
  });
}
export function act(n: Night, a: Action): Night {
  if (!available(n, a)) return n;
  const next = {
    ...n,
    actions: [...n.actions, a],
    paired: n.paired + Number(a === 'pair'),
    pilotPassed: n.pilotPassed || (a === 'pilot' && n.paired > 0),
    found: [...n.found],
  };
  const add = (s: string) => next.found.push(s);
  const bays = outcome(next);
  if (a === 'screens') add('✓ All 20 screenshots match');
  if (a === 'publish') add('✓ 3.4.0 keeps both callbacks');
  if (a === 'rewrite') add('✓ 16 direct callers rewired');
  if (a === 'pair') add('✓ ' + wrappers[n.paired] + ' rewired');
  if (a === 'pilot' || a === 'five' || a === 'rest') {
    if (a !== 'pilot' && !n.pilotPassed && !n.actions.includes('five') && !n.actions.includes('rest'))
      add('⚠ Batch sent without a pilot of the new callback');
    const group = bays.filter((_, i) => teams[i].batch === a);
    const old = group.filter((t) => !t.wired).length;
    const count = a === 'pilot' ? 'Pilot' : group.length + ' sent';
    add(
      old
        ? a === 'pilot'
          ? '⚠ Portal still uses onChange. Pair on its wrapper and retest.'
          : '⚠ ' + count + ' · ' + old + ' still on onChange'
        : a === 'pilot'
          ? '✓ Portal · pointer, keyboard, one save, reopened On'
          : '✓ ' + count + ' · new callback',
    );
  }
  if (a === 'observe') add(`✓ All ${teams.length} products reported 0 old calls for ${observationDays} days`);
  if (a === 'verify') add(`✓ 0 onChange references · All ${teams.length} products build against 4.0.0`);
  if (a === 'remove' || a === 'break') {
    const failed = bays.filter((t) => t.failed).length;
    const affected = teams.filter((_, i) => bays[i].open || bays[i].unsaved);
    if (failed) add('⚠ ' + failed + ' builds failed on upgrade');
    if (affected.length) {
      const names = affected.map((t) => t.name).join(', ');
      add(
        a === 'break'
          ? `✕ ${affected.length} products saved the lock as off · ${names}`
          : `✕ ${names} · No handler ran. Off wasn’t saved. The lock stays On.`,
      );
    }
    if (a === 'remove' && n.actions.includes('verify'))
      add(`✓ 4.0.0 removed onChange after ${observationDays} days at 0 calls`);
  }
  return next;
}
