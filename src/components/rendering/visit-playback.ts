import { visits } from '../../lessons/rendering/visit';
import { play, reducedMotion } from '../../scripts/sim';

export function initVisit(root: HTMLElement) {
  const transport = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const station = root.querySelector<HTMLElement>('[data-station]')!;
  const signal = root.querySelector<HTMLElement>('[data-cargo]')!;
  const packet = root.querySelector<HTMLElement>('[data-packet]')!;
  const select = root.querySelector<HTMLSelectElement>('[data-step-select]')!;
  const note = root.querySelector<HTMLElement>('[data-note]')!;
  const announcement = root.querySelector<HTMLElement>('[data-announcement]')!;
  const scores = [...root.querySelectorAll<HTMLElement>('[data-beats]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let route = visits[0];
  let index = route.firstHTML;
  let position = index;
  let paused = false;
  let stop: (() => void) | undefined;

  function stopPlayback() {
    stop?.();
    stop = undefined;
    delete root.dataset.playing;
    transport.textContent = paused ? 'Resume visit' : 'Play visit';
  }

  function show(next: number, announce = false) {
    index = next;
    const beat = route.beats[next];
    root.dataset.mode = route.id;
    root.dataset.screen = beat.screen;
    root.dataset.working = beat.label.toLowerCase();
    station.textContent = route.station;
    note.textContent = beat.note;
    packet.hidden = !beat.cargo;
    select.value = String(next);
    signal.textContent = beat.cargo ?? '';
    packet.style.setProperty('--travel', '50%');

    for (const score of scores) {
      score.hidden = score.dataset.beats !== route.id;
      if (score.hidden) continue;
      score.querySelectorAll<HTMLButtonElement>('button').forEach((button, i) =>
        button.setAttribute('aria-pressed', String(i === next))
      );
    }
    if (announce) announcement.textContent = beat.label + '. ' + beat.note;
  }

  function run() {
    const start = paused ? position : 0;
    const end = route.beats.length - 1;
    paused = false;
    stopPlayback();
    if (reducedMotion()) {
      position = end;
      show(end, true);
      return;
    }
    root.dataset.playing = '';
    transport.textContent = 'Pause visit';
    show(Math.floor(start));
    // Leave enough time to follow each handoff. No teaching beat represents a latency budget.
    stop = play((end - start) * 1250, 1, (elapsed) => {
      position = Math.min(end, start + elapsed / 1250);
      const next = Math.floor(position);
      if (next !== index) show(next);
      const fraction = position - next;
      const beat = route.beats[next];
      if (!beat.direction) return;
      let travel = beat.direction === 'back' ? 1 - fraction : fraction;
      if (beat.direction === 'roundtrip') {
        travel = Math.abs(1 - 2 * fraction);
        const cargo = fraction < .5 ? 'GET' : beat.cargo!;
        if (signal.textContent !== cargo) signal.textContent = cargo;
      }
      packet.style.setProperty('--travel', travel * 100 + '%');
    }, () => {
      stopPlayback();
      show(end, true);
    });
  }

  function fillStepSelect() {
    select.replaceChildren(...route.beats.map((beat, i) => new Option((i + 1) + ' · ' + beat.label, String(i))));
  }

  function inspect(step: number) {
    position = step;
    paused = step > 0 && step < route.beats.length - 1;
    stopPlayback();
    if (paused) transport.textContent = 'Continue';
    show(step, true);
  }

  root.addEventListener('change', (event) => {
    if (event.target === select) {
      inspect(Number(select.value));
      return;
    }
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const next = visits.find(item => item.id === input.value);
    if (!next) return;
    paused = false;
    stopPlayback();
    route = next;
    fillStepSelect();
    position = next.firstHTML;
    if (reducedMotion()) show(next.firstHTML, true);
    else run();
  });

  root.addEventListener('click', (event) => {
    const button = event.target instanceof Element && event.target.closest('button');
    if (!button) return;
    if (button === transport) {
      if (!stop) return run();
      paused = true;
      stopPlayback();
      announcement.textContent = 'Paused. ' + note.textContent;
    } else if (button.dataset.beat !== undefined) {
      inspect(Number(button.dataset.beat));
    }
  });

  motion.addEventListener('change', () => {
    if (!motion.matches || !stop) return;
    paused = false;
    stopPlayback();
    position = route.firstHTML;
    show(position, true);
  });
  fillStepSelect();
  show(index);
  root.dataset.ready = '';
}
