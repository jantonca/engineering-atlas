import { el, play, reducedMotion } from '../../scripts/sim';
import { at, clockwork, set } from './scene';

// A teaching model, never a sanitizer. A template has inert contents even for
// resource-bearing nodes. Keep the wrapper closed only by our own end tag.
// Only text and the names of the simulated removals leave the detached tree.
function inspectNote(value: string) {
  const source = value.replace(/<\/template/gi, '&lt;/template');
  const doc = new DOMParser().parseFromString(`<template>${source}</template>`, 'text/html');
  const content = doc.querySelector('template')!.content;
  const removed = new Set<string>();
  let active = false;
  for (const node of content.querySelectorAll('*')) {
    if (!['b', 'i', 'a'].includes(node.localName)) removed.add(node.localName);
    for (const attr of node.attributes) {
      const handler = /^on[a-z]/i.test(attr.localName);
      const url =
        ['href', 'src', 'action', 'formaction'].includes(attr.localName) &&
        /^javascript:/i.test(attr.value.replace(/[\t\n\r]/g, '').trim());
      if (handler || url) active = true;
      if (url) removed.add('javascript: URL');
      else if (node.localName !== 'a' || attr.name !== 'href' || !/^https:\/\//i.test(attr.value))
        removed.add(attr.name);
    }
  }
  return {
    active,
    text: content.textContent?.trim() || '',
    bold: !!content.querySelector('b'),
    removed: [...removed].join(', '),
  };
}

function fresh() {
  return {
    note: '',
    line: 'GET /api/bookings/48211',
    preview: '',
    bold: false,
    sent: '',
    key: '',
    response: '',
    deadline: 0,
    used: false,
    active: false,
    log: new Set<string>(),
  };
}

export function playRoom(root: HTMLElement) {
  const get = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const note = get<HTMLTextAreaElement>('textarea'),
    line = get<HTMLInputElement>('#hotel-path');
  const hand = get<SVGGElement>('[data-wind]'),
    token = get<SVGGElement>('[data-token]');
  const fingers = clockwork(hand);
  const timer = get('[data-clock]');
  const builds = { Broken: fresh(), Fixed: fresh() };
  let fixed = false,
    state = builds.Broken;
  let stop = () => {},
    interval: number | undefined;
  const record = (issue: string, fix: string) => state.log.add(fixed ? 'Fixed: ' + fix : 'Found: ' + issue);

  function tick() {
    const left = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    timer.hidden = !state.used;
    timer.textContent = left
      ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} remaining`
      : 'Expired';
    if (!left) {
      window.clearInterval(interval);
      set(token, 'opacity', 0);
    }
  }
  function paint(animate = false) {
    stop();
    window.clearInterval(interval);
    get('[data-preview]').textContent = state.preview;
    get('[data-preview]').style.fontWeight = state.bold ? '750' : '400';
    const board = get<SVGTextElement>('[data-board-note]');
    board.textContent = state.preview ? [...state.preview].slice(0, 12).join('') : 'Welcome';
    if (board.getComputedTextLength() > 185 || [...state.preview].length > 12)
      board.textContent = 'Note received';
    get('[data-sent]').textContent = state.sent;
    get('[data-key]').textContent = state.key;
    get('[data-response]').textContent = state.response;
    const log = get('[data-found]');
    log.toggleAttribute('data-fixed', fixed);
    log.replaceChildren(...[...state.log].map((s) => el('li', '', s)));
    const stolen = !fixed && state.deadline > Date.now();
    set(hand, 'opacity', Number(stolen));
    set(get('[data-welcome]'), 'opacity', Number(!stolen));
    set(token, 'opacity', Number(stolen));
    if (stolen) {
      const pose = (p: number) => {
        fingers(p, p, Math.min(1, p * 1.9));
        const fall = Math.max(0, (p - 0.48) / 0.52);
        set(token, 'opacity', Math.min(1, fall * 4));
        set(token, 'transform', at(-27 * (1 - fall), -80 * (1 - fall * fall)));
      };
      if (animate && !reducedMotion()) stop = play(850, 1, pose, () => {});
      else pose(1);
    }
    tick();
    if (stolen) interval = window.setInterval(tick, 1000);
  }
  function select() {
    state = fixed ? builds.Fixed : builds.Broken;
    note.value = state.note;
    line.value = state.line;
    paint();
  }
  for (const radio of root.querySelectorAll<HTMLInputElement>('[name=hotel-build]')) {
    radio.addEventListener('change', () => {
      state.note = note.value;
      state.line = line.value;
      fixed = radio.value === 'Fixed';
      select();
    });
  }
  for (const chip of root.querySelectorAll<HTMLButtonElement>('[data-chip]')) {
    chip.addEventListener('click', () => {
      const value = note.value.trim();
      const part = chip.dataset.chip;
      const next =
        part === 'bold'
          ? `<b>${value || 'Late arrival'}</b>`
          : [value, part === 'plain' ? 'Late arrival' : '<img src=x onerror="…">'].filter(Boolean).join(' ');
      if (next.length <= note.maxLength) note.value = next;
      else get('[data-sent]').textContent = 'Shorten the note first.';
    });
  }
  get('[data-note]').addEventListener('submit', (event) => {
    event.preventDefault();
    const scan = inspectNote(note.value);
    state.preview = scan.text;
    state.bold = scan.bold;
    state.sent = note.value.trim() ? 'Delivered to the desk.' : 'Add a message first.';
    if (fixed && scan.removed) state.sent = 'Removed ' + scan.removed + '.';
    if (scan.active) {
      state.active = true;
      record('the note ran on the desk screen', 'the note stayed text');
      if (!fixed) {
        state.sent = 'The simulated desk ran the note. An access card fell into your pocket.';
        state.deadline = Date.now() + 60 * 60 * 1000;
        state.used = false;
        state.key = '';
      }
    }
    paint(scan.active);
  });
  get('[data-use]').addEventListener('click', () => {
    if (!state.active) state.key = 'Empty pocket. Try the image in a note first.';
    else if (!fixed && state.deadline <= Date.now()) state.key = '401 · Token expired.';
    else {
      state.key = fixed
        ? 'HttpOnly cookie: nothing to copy.'
        : '200 · Guest list · 412 — You · 413 — Ada Chen';
      state.used = !fixed;
      record('a stolen token works elsewhere', 'nothing to steal');
    }
    paint();
  });
  get('[data-request]').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = /^GET\s+\/api\/bookings\/(\d+)$/.exec(line.value.trim())?.[1];
    if (id === '48212') {
      state.response = fixed
        ? '404 · Booking unavailable.'
        : '200 · Room 413 · Ada Chen · a•••@example.com · card ending 0417 · 3 nights';
      record('another guest’s invoice', 'the server checked the owner');
    } else
      state.response =
        id === '48211'
          ? '200 · Room 412 · Your booking.'
          : id
            ? '404 · Booking unavailable.'
            : 'Use GET /api/bookings/ followed by a number.';
    paint();
  });
  get('[data-reset]').addEventListener('click', () => {
    builds.Broken = fresh();
    builds.Fixed = fresh();
    fixed = false;
    get<HTMLInputElement>('[value=Broken]').checked = true;
    select();
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      document.querySelector<HTMLElement>('#map')?.focus();
    }
  });
  window.addEventListener('pagehide', () => {
    stop();
    window.clearInterval(interval);
  });
  window.addEventListener('pageshow', () => paint());
  get('[data-fallback]').hidden = true;
  get('[data-game]').hidden = false;
  select();
}
