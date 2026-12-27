import { reducedMotion } from '../../scripts/sim';
import { streets, type Street } from './lamps';
import { opacity, smooth } from './light';
import { Evening, evenings, duration, fading, outage } from './release';

export function playEvening(root: HTMLElement) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const roads = [...root.querySelectorAll<HTMLButtonElement>('[data-road]')];
  const lamps = [...root.querySelectorAll<HTMLElement>('[data-lamps]')];
  const choices = [...root.querySelectorAll<HTMLButtonElement>('[data-action]')];
  const actions = find('.actions'), count = find('strong'), reason = find('.reason');
  const header = find('header'), clock = find('time'), elapsed = find('.elapsed');
  const title = find('h3 span'), accent = find('h3 em'), status = find('[role="status"]');
  const daylight = find('[data-daylight]');
  const nav = document.querySelector<HTMLElement>('[data-localnav]');
  const order = evenings();
  let game = new Evening(order.next().value);
  let visible = false;
  let frame = 0, timer = 0, started = 0, spent = 0;

  // Keep the clock and the controls together. At high zoom only the focused control fits.
  function bringIntoView(target: HTMLElement) {
    if (root.offsetHeight <= window.innerHeight - (nav?.offsetHeight ?? 0)) {
      root.scrollIntoView({ block: 'end', behavior: 'instant' });
    } else {
      target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  root.addEventListener('focusin', event => {
    const target = event.target;
    if (game.step === 'choose' && target instanceof HTMLElement && target.matches(':focus-visible')) {
      bringIntoView(target);
    }
  });

  function showStreets() {
    const choosing = game.step === 'choose';
    const n = game.chosen.size;
    count.textContent = n + ' of 24 streets';
    count.hidden = !choosing;
    find<HTMLButtonElement>('[data-action=release]').disabled = !n;
    for (const road of roads) {
      const id = road.dataset.road as Street;
      road.disabled = !choosing;
      road.setAttribute('aria-pressed', String(game.chosen.has(id)));
      road.toggleAttribute('data-lit', game.light(id) !== 'off' || game.flagOff);
    }
    for (const tile of lamps) tile.dataset.light = game.light(tile.dataset.lamps as Street);
  }

  function updateTime() {
    const minutes = 30 + game.minutes;
    clock.textContent = 18 + Math.floor(minutes / 60) + ':' + String(minutes % 60).padStart(2, '0');
    elapsed.textContent = 'Dark for ' + duration(game.minutes);
  }

  function show(moveFocus = true) {
    const { step, flagOff } = game;
    const night = step !== 'choose' && step !== 'wait' && step !== 'dusk';
    root.dataset.step = step;
    root.toggleAttribute('data-night', night);
    root.toggleAttribute('data-tried', flagOff);
    opacity(daylight, night ? 0 : 1);
    showStreets();
    let buttons: string[] = [];
    let heading = '', emphasis = '';
    reason.replaceChildren();
    elapsed.hidden = !game.dark.length;
    if (night) updateTime();
    else clock.textContent = step === 'choose' ? '14:00' : '18:00';
    switch (step) {
      case 'choose':
        heading = 'Which streets get the new rule ';
        emphasis = 'first?';
        buttons = ['release'];
        break;
      case 'wait':
        heading = 'No errors. The new rule has yet to ';
        emphasis = 'run.';
        buttons = game.chosen.size === streets.length ? ['wait'] : ['wait', 'expand'];
        break;
      case 'dusk':
        break;
      case 'lit':
        heading = fading(game.chosen.size);
        break;
      case 'dark':
        heading = flagOff ? 'The flag is off. The streets are still ' : outage(game.dark.length).replace(/dark\.$/, '');
        emphasis = 'dark.';
        buttons = flagOff ? ['version'] : ['flag', 'version'];
        break;
      case 'flag':
        heading = 'Turning the flag off.';
        break;
      case 'version':
        heading = outage(game.dark.length);
        reason.textContent = 'Putting the last good version back, one street every 2 minutes.';
        break;
      case 'end': {
        const result = game.result();
        heading = result.title;
        reason.textContent = result.reason;
        if (result.next) {
          const next = document.createElement('b');
          next.textContent = result.next;
          reason.append(' ', next);
        }
        buttons = ['again'];
      }
    }
    title.textContent = heading;
    accent.textContent = emphasis;
    reason.hidden = !reason.textContent;
    for (const b of choices) b.hidden = !buttons.includes(b.dataset.action!);
    actions.hidden = !buttons.length;
    if (step !== 'choose' || moveFocus) {
      status.textContent = step === 'dusk' ? 'Waiting for dusk.' :
        [clock.textContent + '.', heading + emphasis, reason.textContent].join(' ');
    }
    if (moveFocus) {
      const target = step === 'choose' ? roads[0] : choices.find(b => !b.hidden) ?? header;
      bringIntoView(target);
      target.focus({ preventScroll: true });
    }
    spent = 0;
    resume();
  }

  // Only dusk needs frames. Waiting and repairs wake up once per game
  // minute, preserving the fraction of a minute left when the reader leaves.
  function advance() {
    const keepFocus = root.contains(document.activeElement);
    if (game.step === 'dusk') {
      game.night();
    } else if (game.step === 'lit') {
      game.finishFade();
    } else {
      const step = game.step;
      game.minute();
      if (step === game.step) {
        updateTime();
        if (step === 'version') {
          title.textContent = outage(game.dark.length);
          showStreets();
        }
        spent = 0;
        resume();
        return;
      }
    }
    show(keepFocus);
  }

  function sunset(now: number) {
    const t = Math.max(0, spent + now - started);
    if (t >= 3000) return advance();
    opacity(daylight, 1 - smooth(t, 0, 3000));
    const minute = '18:' + String(Math.floor(t / 100)).padStart(2, '0');
    if (clock.textContent !== minute) clock.textContent = minute;
    frame = requestAnimationFrame(sunset);
  }

  function resume() {
    if (document.hidden || !visible) return;
    started = performance.now();
    const { step } = game;
    if (step === 'dusk' || step === 'lit') {
      if (reducedMotion()) return advance();
      if (step === 'dusk') frame = requestAnimationFrame(sunset);
      else timer = window.setTimeout(advance, 2000 - spent);
    } else if (game.ticking) timer = window.setTimeout(advance, game.tickMs - spent);
  }

  function pause() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    if (started) spent += performance.now() - started;
    started = 0;
  }

  for (const road of roads) {
    road.addEventListener('click', () => {
      game.toggle(road.dataset.road as Street);
      showStreets();
      status.textContent = count.textContent;
    });
  }
  for (const b of choices) {
    b.addEventListener('click', () => {
      pause();
      switch (b.dataset.action) {
        case 'release': game.release(); break;
        case 'wait': game.dusk(false); break;
        case 'expand': game.dusk(true); break;
        case 'flag': game.repair('flag'); break;
        case 'version': game.repair('version'); break;
        case 'again': game = new Evening(order.next().value);
      }
      show();
    });
  }
  const observer = new IntersectionObserver(entries => {
    pause();
    visible = entries[entries.length - 1].isIntersecting;
    resume();
  });
  observer.observe(root);
  document.addEventListener('visibilitychange', () => {
    pause();
    resume();
  });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    pause();
    resume();
  });
  find('.roads').hidden = false;
  show(false);
}
