import { stations, checkedOrders, legacy, midnight, matches } from './orders';

export type Action = 'all' | 'compare' | 'switch' | 'remove' | 'replay' | 'update';
type Finding = { tone: 'good' | 'warn' | 'bad'; text: string };

export function startWeek() {
  return {
    readers: stations.map((name) => ({ name, compared: false, switched: false, removed: false })),
    updated: false,
    fixed: false,

    found: [] as Finding[],
  };
}

export type Week = ReturnType<typeof startWeek>;

export function done(week: Week, action: Action, i: number) {
  const station = week.readers[i];
  switch (action) {
    case 'compare':
      return station.compared || station.removed;
    case 'all':
    case 'switch':
      return station.switched;
    case 'update':
      return week.updated;
    case 'replay':
      return week.fixed || !station.compared;
    case 'remove':
      return station.removed;
  }
}

export function play(week: Week, action: Action, i = 0) {
  const station = week.readers[i];
  const kiosk = i === 2;
  if (done(week, action, i)) return '';
  const wrong = `${midnight} orders promised on a hold night`;
  const outage = `${legacy} kiosks stopped selling`;
  const add = (tone: Finding['tone'], text: string) => week.found.push({ tone, text });
  switch (action) {
    case 'all':
      for (const reader of week.readers) reader.switched = reader.removed = true;
      add('bad', wrong);
      add('bad', outage);
      return `Web and trade serve 9 April. ${wrong}. ${outage}.`;
    case 'compare':
      station.compared = true;
      return kiosk
        ? `Kiosks · ${matches[i]} matches. ${midnight} midnight orders differ.`
        : `${station.name} · ${matches[i]} matches.`;
    case 'switch':
      station.switched = true;
      if (kiosk && !week.fixed) {
        add('bad', wrong);
        return `${wrong}. Contact dispatch before shipping.`;
      }
      if (!station.compared) {
        const warning = `Switched ${station.name.toLowerCase()} without evidence`;
        add('warn', warning);
        return warning + '.';
      }
      const success = `${station.name} switched after ${checkedOrders(i)} matches`;
      add('good', success);
      return success + '.';
    case 'replay':
      week.fixed = true;
      return `UTC gave the previous day. Use store time. All ${checkedOrders(i)} match.${station.switched ? ' Check the promises already made.' : ''}`;
    case 'update':
      week.updated = true;
      return `Both v4.2 kiosks now run v4.3.`;
    case 'remove':
      if (!station.switched) return `Switch ${station.name.toLowerCase()} first. The app still needs this calendar.`;
      if (kiosk && !week.updated)
        return `${legacy} v4.2 kiosks still read this copy. Update them before starting the 14-day check.`;
      station.removed = true;
      return `${station.name} · 14 days pass with zero local reads. Old calendar removed.`;
  }
}
