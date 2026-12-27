import { reducedMotion } from '../../scripts/sim';
import { openingLight } from './lamps';
import { lights, opacity, smooth } from './light';

const nightfall = (minute: number) => smooth(minute, 27, 86);

const time = (minute: number) => {
  const m = Math.round(minute);
  return `${17 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};

// All visual changes depend on one local time, including during rewind.
function picture(hero: HTMLElement) {
  const layers = (selector: string) => [...hero.querySelectorAll<HTMLElement | SVGElement>(selector)];
  const [day, sun, night, violet, gold, twilight, shadows, cloud, sunlit] = [
    '.day', '[data-sun]', '[data-night]', '[data-violet]', '[data-gold]', '[data-twilight]', '[data-shadows]',
    '[data-cloud]', '[data-sunlit]',
  ].map(selector => layers(selector)[0]);
  const windows = layers('.windows');
  const illuminate = lights(hero);
  const cast = layers('[data-cast]');

  return (minute: number, two: boolean) => {
    opacity(day, 1 - smooth(minute, 82, 88));
    const sunlight = 1 - smooth(minute, 6, 59);
    opacity(gold, sunlight);
    opacity(sunlit, sunlight);
    opacity(cloud, 1 - smooth(minute, 48, 93));
    opacity(violet, 1 - smooth(minute, 50, 94));
    opacity(twilight, smooth(minute, 85, 120));
    opacity(sun, 1 - smooth(minute, 51, 65));
    sun.style.transform = `translate(${minute * .14}%, ${minute * .48}%)`;
    opacity(night, nightfall(minute));
    opacity(shadows, .69 * (1 - smooth(minute, 37, 63)));
    if (minute < 64) {
      const stretch = `scaleX(${.54 + minute / 37})`;
      for (const shadow of cast) shadow.style.transform = stretch;
    }
    windows.forEach((node, i) => opacity(node, smooth(minute, 43 + i * 4, 51 + i * 4)));
    illuminate(street => openingLight(street, minute, two), smooth(minute, 48, 77));
  };
}

export async function evening(hero: HTMLElement) {
  const get = <T extends HTMLElement>(s: string) => hero.querySelector<T>(s)!;
  const status = get('[role="status"]');
  const clock = get('time');
  const pause = get<HTMLButtonElement>('[data-pause]');
  const release = get<HTMLButtonElement>('[data-rewind]');
  const compare = get('.compare');
  const choices = [...compare.querySelectorAll('button')];
  const slider = get<HTMLInputElement>('input');
  const first = get('.story > p');
  const result = get('.result');
  const draw = picture(hero);
  let two = false;
  let elapsed = 0;
  let running = false;
  let paused = false;
  let last = 0;
  let frame = 0;
  let held = false;
  const sunset = 7000;
  const hold = 1400;
  const rewind = 1000;
  const afterDusk = 2200;

  function show(minute: number) {
    draw(minute, two);
    const label = time(minute);
    if (clock.textContent !== label) clock.textContent = label;
    if (!compare.hidden) {
      slider.setAttribute('aria-valuetext', label);
      compare.style.setProperty('--night', `${nightfall(minute) * 100}%`);
    }
  }

  function setScope(announce: boolean) {
    first.hidden = two;
    result.hidden = !two;
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === Number(two))));
    if (announce) status.textContent = two ? result.textContent : first.textContent;
  }

  function finish(announce: boolean) {
    running = false;
    cancelAnimationFrame(frame);
    const moveFocus = hero.contains(document.activeElement);
    pause.hidden = true;
    release.hidden = true;
    compare.hidden = false;
    setScope(announce);
    slider.value = '120';
    show(120);
    if (moveFocus) choices[Number(two)].focus({ preventScroll: true });
  }

  function tick(now: number) {
    if (!running || paused || document.hidden) return;
    if (last) elapsed += now - last;
    last = now;
    const t = elapsed - (two ? rewind : 0);
    if (t < 0) {
      // Rewind from before dusk so the lights don't flash on before the replay.
      show(89 * (1 - smooth(elapsed, 0, rewind)));
    } else if (t < sunset) {
      show(90 * t / sunset);
    } else if (two) {
      if (t >= sunset + afterDusk) return finish(true);
      show(90 + 30 * (t - sunset) / afterDusk);
    } else {
      if (!held) {
        held = true;
        show(90);
      }
      if (t >= sunset + hold) {
        running = false;
        const moveFocus = document.activeElement === pause;
        pause.hidden = true;
        release.hidden = false;
        status.textContent = '18:30. All 24 streets stayed dark.';
        if (moveFocus) release.focus({ preventScroll: true });
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function resume() {
    last = 0;
    cancelAnimationFrame(frame);
    if (running && !paused && !document.hidden) frame = requestAnimationFrame(tick);
  }

  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-label', paused ? 'Resume sunset' : 'Pause sunset');
    pause.querySelector('path')!.setAttribute('d', paused ? 'M3 1L13 7 3 13Z' : 'M3 2h2.5v10H3zM8.5 2H11v10H8.5z');
    resume();
  });
  document.addEventListener('visibilitychange', resume);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
    if (event.matches && compare.hidden) finish(false);
  });
  release.addEventListener('click', () => {
    two = true;
    running = true;
    elapsed = 0;
    release.hidden = true;
    pause.hidden = false;
    pause.focus({ preventScroll: true });
    status.textContent = 'Replaying the evening with the release limited to two streets.';
    resume();
  });
  choices.forEach((button, i) => button.addEventListener('click', () => {
    if (two === Boolean(i)) return;
    two = Boolean(i);
    setScope(true);
    show(slider.valueAsNumber);
  }));
  slider.addEventListener('input', () => show(slider.valueAsNumber));

  if (reducedMotion()) return finish(false);
  show(0);
  try {
    await Promise.all([...hero.querySelectorAll('img')].map(img => img.decode()));
  } catch {
    // If a plate fails to load, don't offer a comparison with missing lights.
    show(120);
    return;
  }
  if (!compare.hidden) return;
  running = true;
  pause.hidden = false;
  resume();
}
