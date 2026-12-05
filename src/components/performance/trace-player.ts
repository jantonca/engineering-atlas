import { traces, traceTime, type TraceKind } from '../../lessons/performance/traces';
import { play } from '../../scripts/sim';

export function mountTrace(root: HTMLElement) {
  const kind = root.dataset.kind as TraceKind;
  const trace = traces[kind];
  const format = (ms: number) => traceTime(kind, ms);
  const range = root.querySelector<HTMLInputElement>('input[type=range]')!;
  const button = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const cursor = root.querySelector<HTMLElement>('[data-cursor]')!;
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const clock = root.querySelector('output')!;
  const result = root.querySelector<HTMLElement>('[data-result]')!;
  const note = root.querySelector<HTMLElement>('[data-note]')!;
  const segments = root.querySelectorAll<HTMLElement>('[data-segment]');
  const durations = root.querySelectorAll<HTMLElement>('[data-duration]');
  const replay = button.textContent!;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };
  let choice = trace.choices[0];
  let total = Number(range.max);
  let stop: (() => void) | undefined;

  function draw(ms: number) {
    let boundary = 0;
    const phase = choice.times.findIndex(duration => ms < (boundary += duration));
    const description = trace.states[phase] ?? trace.end;
    if (stage.textContent !== description) stage.textContent = description;
    durations.forEach((duration, i) => duration.parentElement!.classList.toggle('current', i === phase));
    cursor.style.left = `${ms / trace.scale * 100}%`;
    range.value = String(ms);
    range.setAttribute('aria-valuetext', format(ms) + ', ' + description);
    clock.value = format(ms);
  }
  function pause() {
    stop?.();
    stop = undefined;
    const ended = Number(range.value) >= total;
    if (motion.matches) button.textContent = ended ? 'Inspect first phase' : 'Next phase';
    else button.textContent = ended ? replay : 'Continue trace';
  }
  function select(index: number) {
    pause();
    choice = trace.choices[index];
    total = choice.times.reduce((sum, ms) => sum + ms, 0);
    range.max = String(total);
    result.textContent = format(total);
    choice.times.forEach((ms, i) => {
      segments[i].style.width = `${ms / trace.scale * 100}%`;
      durations[i].textContent = format(ms);
    });
    note.textContent = choice.note;
    draw(total);
    pause();
  }
  const radios = root.querySelectorAll<HTMLInputElement>('input[type=radio]');
  radios.forEach(radio => radio.addEventListener('change', () => select(Number(radio.value)), options));
  select(Number([...radios].find(radio => radio.checked)?.value ?? 0));
  range.addEventListener('input', () => { pause(); draw(Number(range.value)); }, options);
  button.addEventListener('click', () => {
    if (stop) { pause(); return; }
    const offset = Number(range.value) >= total ? 0 : Number(range.value);
    if (motion.matches) {
      let boundary = 0;
      const nextPhase = choice.times.map(ms => (boundary += ms)).find(end => end > offset) ?? total;
      draw(Number(range.value) >= total ? 0 : nextPhase);
      pause();
      return;
    }
    draw(offset);
    button.textContent = 'Pause trace';
    stop = play(total - offset, trace.slow, t => draw(offset + t), () => {
      stop = undefined;
      button.textContent = replay;
    });
  }, options);
  motion.addEventListener('change', pause, options);
  root.querySelectorAll<HTMLElement>('[data-controls]').forEach(control => { control.hidden = false; });
  return () => { pause(); events.abort(); };
}
