// One recorded scenario. Times are seconds after 12:00:00 on the same clock.
export const outage = { start:5, end:65, accessChecked:66, editsSent:68, duration:76 };
export const samples = [
  { at:0, jobs:11, sequence:409 },
  { at:4, jobs:12, sequence:410 },
  { at:67, jobs:7, sequence:419 },
];
export const edits = [
  { at:18, ack:71, id:'E01' },
  { at:42, ack:74, id:'E02' },
];
export const clock = (t:number) => `12:${String(Math.floor(t / 60)).padStart(2,'0')}:${String(t % 60).padStart(2,'0')}`;

export function inspectOffline(t:number) {
  const sample = samples.filter(s => s.at <= t).at(-1)!;
  const recorded = edits.filter(edit => edit.at <= t);
  const pending = recorded.filter(edit => t < edit.ack);
  const lastAck = recorded.filter(edit => edit.ack <= t).at(-1);
  const disconnected = t >= outage.start && t < outage.end;
  const stale = t >= outage.start && sample.at < outage.end;
  let journal = 'All edits confirmed';
  if (disconnected) journal = pending.length ? 'Saved locally' : 'Ready for offline edits';
  else if (pending.length) {
    if (t < outage.accessChecked) journal = 'Checking write access';
    else if (t < outage.editsSent) journal = 'Write access confirmed';
    else journal = 'Waiting for the server to confirm';
  }
  return {
    sample, pending:pending.length, time:clock(t),
    link:disconnected ? 'Disconnected' : 'Connected',
    freshness:stale ? 'Stale snapshot' : 'Snapshot received',
    age:t - sample.at, journal,
    acknowledgement:lastAck ? `${lastAck.id} at ${clock(lastAck.ack)}` : 'None in this trace',
  };
}
