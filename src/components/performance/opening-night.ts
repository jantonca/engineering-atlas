import { traces } from '../../lessons/performance/traces';

const total = (durations: number[]) => durations.reduce((sum, duration) => sum + duration, 0);
const paint = traces.paint.choices;
const response = traces.response.choices;

export const fixes = [
  { id: 'cue', label: 'Write in the backdrop cue' },
  { id: 'weight', label: 'Lighten the backdrop' },
  { id: 'yield', label: 'Pause between chair batches' },
  { id: 'tape', label: 'Tape out the sign’s space' },
  { id: 'next', label: 'Prerender the next act' },
] as const;
export type Fix = typeof fixes[number]['id'];
export type Metrics = { lcp: number; inp: number; cls: number };

export const nights = [
  {
    name: 'Fast phones',
    baseline: { lcp: 2500, inp: 240, cls: .12 },
    cue: 850,
    weight: 250,
    yield: 130,
    next: { route: 'The predicted route', standard: 1800, prepared: 450 },
  },
  {
    name: 'Slower phones',
    baseline: { lcp: total(paint[0].times), inp: total(response[0].times), cls: .12 },
    cue: total(paint[0].times) - total(paint[2].times),
    weight: total(paint[0].times) - total(paint[1].times),
    yield: response[0].times[0] - response[2].times[0],
    next: { route: 'A different route', standard: 3200, prepared: 3200 },
  },
] as const;

export const limits: Metrics = { lcp: 2500, inp: 200, cls: .1 };
export const metrics = ['lcp', 'inp', 'cls'] as const;
export type Metric = typeof metrics[number];

export function model(night: typeof nights[number], selected: ReadonlySet<Fix>): Metrics {
  return {
    lcp: night.baseline.lcp - (selected.has('cue') ? night.cue : 0) - (selected.has('weight') ? night.weight : 0),
    inp: night.baseline.inp - (selected.has('yield') ? night.yield : 0),
    cls: selected.has('tape') ? 0 : night.baseline.cls,
  };
}

export function formatMetric(metric: Metric, value: number) {
  if (metric === 'lcp') return `${(value / 1000).toFixed(2)} s`;
  if (metric === 'inp') return `${value} ms`;
  return value.toFixed(2);
}
