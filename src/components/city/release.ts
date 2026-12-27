import { streets, type Repair, type Street } from './lamps.ts';

export type Condition = 'rule' | 'good' | 'oldest' | 'clock';
type Step = 'choose' | 'wait' | 'dusk' | 'lit' | 'dark' | Repair | 'end';

export function* evenings(): Generator<Condition> {
  let last: Condition = 'rule';
  yield last;
  const bag: Condition[] = ['good', 'oldest', 'clock'];
  for (;;) {
    if (!bag.length) bag.push('rule', 'good', 'oldest', 'clock');
    const choices = bag.filter(item => item !== last);
    last = choices[Math.floor(Math.random() * choices.length)];
    bag.splice(bag.indexOf(last), 1);
    yield last;
  }
}

export const duration = (n: number) => n + (n === 1 ? ' minute' : ' minutes');
export const outage = (n: number) => n + (n === 1 ? ' street is dark.' : ' streets are dark.');
export const fading = (n: number) => n + (n === 1 ? ' street fades in.' : ' streets fade in.');

export class Evening {
  readonly condition: Condition;
  readonly chosen = new Set<Street>();
  step: Step = 'choose';
  minutes = 0;
  flagOff = false;
  private failed: Street[] = [];
  private repairStart = 0;
  private restored = 0;

  constructor(condition: Condition) {
    this.condition = condition;
  }

  toggle(street: Street) {
    if (this.step !== 'choose') return;
    if (!this.chosen.delete(street)) this.chosen.add(street);
  }

  release() {
    if (this.step === 'choose' && this.chosen.size) this.step = 'wait';
  }

  dusk(everywhere: boolean) {
    if (this.step !== 'wait') return;
    if (everywhere) streets.forEach(id => this.chosen.add(id));
    this.step = 'dusk';
  }

  night() {
    if (this.step !== 'dusk') return;
    this.failed = streets.filter(id => this.condition === 'clock' ||
      (this.chosen.has(id) && (this.condition === 'rule' || (this.condition === 'oldest' && id === 'pass'))));
    this.step = this.failed.length ? 'dark' : 'lit';
  }

  finishFade() {
    if (this.step === 'lit') this.step = 'end';
  }

  get dark() {
    return this.failed.slice(this.restored);
  }

  light(id: Street) {
    if (this.step === 'choose' || this.step === 'wait' || this.step === 'dusk') return 'off';
    const index = this.failed.indexOf(id);
    if (index >= 0) return index < this.restored ? 'switch' : 'off';
    return this.chosen.has(id) ? 'fade' : 'switch';
  }

  repair(method: Repair) {
    if (this.step !== 'dark' || (this.flagOff && method === 'flag')) return;
    this.step = method;
    this.repairStart = this.minutes;
  }

  // Stop the decision clock after an hour. A repair still
  // takes its full time, even if the reader started it at the limit.
  get ticking() {
    return (this.step === 'dark' && this.minutes < 60) || this.step === 'version' || this.step === 'flag';
  }

  get tickMs() {
    // Show the first street at normal speed, then compress the remaining
    // 46 minutes of a city-wide repair into about 13 seconds.
    return this.step === 'version' && this.restored > 0 ? 280 : 1000;
  }

  minute() {
    if (!this.ticking) return;
    this.minutes++;
    if (this.step === 'flag') {
      this.flagOff = true;
      if (this.condition === 'clock') {
        this.step = 'dark';
        return;
      }
      this.restored = this.failed.length;
    }
    if (this.step === 'version') this.restored = Math.floor((this.minutes - this.repairStart) / 2);
    if (this.restored === this.failed.length) this.step = 'end';
  }

  result() {
    const n = this.failed.length;
    const all = this.chosen.size === streets.length;
    if (!n) {
      const reason = this.condition === 'oldest'
        ? 'The oldest lamps never ran the new rule. The fault is still there.'
        : all ? 'The new rule worked this time. You can’t tell whether you tested enough or got lucky.'
          : 'The new rule worked in the streets you chose. Try a few more tomorrow.';
      return { title: 'All 24 streets lit up.', reason };
    }
    const version = !this.flagOff || this.condition === 'clock';
    const subject = n === 1 ? '1 street was' : n === 24 ? 'All 24 streets were' : n + ' streets were';
    const title = subject + ' dark for ' + (version && n > 1 ? 'up to ' : '') + duration(this.minutes) + '.';
    if (this.condition === 'clock') {
      return { title, reason: 'The flag controls one rule, but every lamp lost the clock both rules need.',
        next: 'Next time, install the new version in a few streets first, too.' };
    }
    if (this.condition === 'oldest') {
      const reason = all ? 'Only the oldest lamps failed. Trying that street first would have shown the fault.'
        : 'The oldest lamps showed the fault before you gave the new rule to the whole city.';
      return { title, reason };
    }
    const scope = all ? 'The broken rule ran everywhere. Two streets would have shown the same mistake.'
      : 'The rest of the city kept the old rule. With the flag on everywhere, all 24 streets would have gone dark.';
    const repair = version ? 'The old version took ' + duration(2 * n) + ' to reach ' +
      (n === 1 ? 'that street' : 'the last street') + '. Turning the flag off takes 1 minute.' : '';
    return { title, reason: version ? repair : scope };
  }
}
