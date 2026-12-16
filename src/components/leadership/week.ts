import { stations, checkedOrders, legacy, midnight, matches } from './orders';

export type Action = 'all' | 'compare' | 'switch' | 'remove' | 'replay' | 'update';
type Finding = { tone: 'good' | 'warn' | 'bad'; text: string };

export function startWeek() {
  return {
    readers: stations.map((name) => ({ name, compared: false, switched: false, removed: false })),
    updated: false,
    fixed: false,
    queued: false,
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
      return station.removed || (i === 2 && week.queued);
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
      return `Web and trade work. ${wrong}. ${outage}.`;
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
      // A frost week alone cannot prove two weeks without an old reader.
      if (kiosk && week.updated) {
        week.queued = true;
        return 'Removal scheduled after 14 days with no local reads.';
      }
      station.removed = true;
      if (kiosk) {
        add('bad', outage);
        return `${outage}. They need v4.3 to read the feed.`;
      }
      return `${station.name} now uses only the feed.`;
  }
}
