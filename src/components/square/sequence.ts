import { call, late, onTime, quiet, quick, seconds, shower, slow, threshold } from './counts.ts';
import { time } from './gather.ts';

export const budgetStarts = [0,.19,.43,.64,.82];
export const alertStarts = [0,.24,.48,.65,.80];

export function wait(beat: number, t: number) {
  const lateTap = beat === 1;
  const duration = lateTap ? late : quick;
  const start = lateTap ? .13 : .23;
  const end = lateTap ? .54 : .41;
  const elapsed = Math.floor(Math.max(0,Math.min(1,(t-start)/(end-start))) * duration);
  const result = elapsed === duration && onTime(duration) ? 'Good tap'
    : elapsed >= seconds ? 'Miss' : 'Waiting';
  return {elapsed, duration, result, start, end};
}

export function arrival(beat: number, t: number) {
  const total = [slow,shower,shower,quiet,shower][beat].misses;
  const start = [.14,.14,.07,.18,.1][beat];
  const end = [.55,.56,.52,.45,.42][beat];
  const progress = Math.min(1,Math.max(0,(t-start)/(end-start)));
  const count = Math.floor(total * progress + 1e-9);
  const recent = beat === 1 || (beat === 4 && t < .63);
  const ringing = call(count, recent ? count : 0);
  const vibration = ringing && beat === 1
    ? 6*Math.sin((count-threshold)*2.5)*(total-count)/(total-threshold) : 0;
  return { count, total, progress, start, end, ringing, vibration, day: Math.min(3,1+Math.floor(progress*3)) };
}

export const budgetTime = (p: number) => time(p,budgetStarts);
export const alertTime = (p: number) => time(p,alertStarts);
