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
  // Only the exercise's missing asset can fail here. Never load a URL or
  // interpret the handler body. The image chip uses an ellipsis as a stand-in.
  const failedImage = [...content.querySelectorAll('img[src="x"][onerror]')].some(
    (image) =>
      !image.hasAttribute('srcset') && !image.closest('picture') && !!image.getAttribute('onerror')?.trim(),
  );
  for (const node of content.querySelectorAll('*')) {
    if (!['b', 'i', 'a'].includes(node.localName)) removed.add(node.localName);
    for (const attr of node.attributes) {
      const url =
        ['href', 'src', 'action', 'formaction'].includes(attr.localName) &&
        /^javascript:/i.test(attr.value.replace(/[\t\n\r]/g, '').trim());
      if (url) removed.add('javascript: URL');
      else if (node.localName !== 'a' || attr.name !== 'href' || !/^https:\/\//i.test(attr.value))
        removed.add(attr.name);
    }
  }
  return {
    failedImage,
    text: content.textContent?.trim() || '',
    bold: !!content.querySelector('b'),
    removed: [...removed].join(', '),
  };
}

function fresh() {
  return {
    view: 'desk',
    note: '',
    line: 'GET /api/bookings/48211',
    preview: '',
    bold: false,
    sent: '',
    key: '',
    response: '',
    deadline: 0,
    failedImage: false,
    log: new Set<string>(),
  };
}

export function playRoom(root: HTMLElement) {
  const get = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const note = get<HTMLTextAreaElement>('textarea'),
    line = get<HTMLInputElement>('#hotel-path');
  const error = get('#hotel-note-error');
  const figure = get('figure');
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
    timer.hidden = !state.deadline;
    timer.textContent = left
      ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} remaining`
      : 'Expired';
    if (!left) {
      window.clearInterval(interval);
      set(token, 'opacity', 0);
    }
  }
  function paint(animate = false, dropCard = false) {
    stop();
    window.clearInterval(interval);
    get('[data-preview]').textContent = state.preview;
    get('[data-preview]').style.fontWeight = state.bold ? '750' : '400';
    const board = get<SVGTextElement>('[data-board-note]');
    const imageLabel = fixed ? 'Image removed' : 'Broken image';
    board.textContent = state.preview || (state.failedImage ? imageLabel : 'Welcome');
    board.style.fontWeight = state.bold ? '820' : '500';
    if (board.getComputedTextLength() > 240) {
      let short = [...board.textContent].slice(0, 16);
      do {
        board.textContent = short.join('') + '…';
        short.pop();
      } while (short.length && board.getComputedTextLength() > 240);
    }
    get('[data-sent]').textContent = state.sent;
    get('[data-key]').textContent = state.key;
    get('[data-response]').textContent = state.response;
    const log = get('[data-found]');
    log.toggleAttribute('data-fixed', fixed);
    log.replaceChildren(...[...state.log].map((s) => el('li', '', s)));
    const ran = !fixed && state.failedImage;
    const stolen = state.deadline > Date.now();
    const show = (sel: string, on: boolean) => set(get(sel), 'opacity', Number(on));
    // The phone scrolls back to the illustration. Mirror the current result
    // there and leave its live region with the control for keyboard users.
    const pocket = state.view === 'pocket';
    get('figcaption').textContent = pocket ? state.key : state.view === 'desk' ? state.sent : state.response;
    const pass = pocket && stolen,
      room = state.view === '413',
      corridor = pass || room;
    show('[data-desk]', !corridor);
    show('[data-corridor]', corridor);
    show('[data-office]', pass);
    show('[data-pass]', pass);
    get('[data-plaque]').textContent = pass ? 'Front desk' : '413';
    show('[data-ornament]', !ran);
    set(board, 'transform', at(0, ran ? -21 : 0));
    const pose = (p: number) => {
      const open = Math.min(1, Math.max(0, (p - 0.32) * 1.6));
      const allowed = pass || !fixed;
      show('[data-green]', allowed && p >= 0.32);
      show('[data-red]', !allowed && p >= 0.32);
      set(get('[data-pass]'), 'transform', at(-115 * (1 - open), 140 * (1 - open)));
      set(
        get('[data-other]'),
        'transform',
        allowed ? `scale(${1 - 0.985 * open} 1) skewY(${open * 9})` : at(4 * Math.sin(p * 38) * (1 - p), 0),
      );
      set(hand, 'opacity', ran ? Math.min(1, p * 5) : 0);
      if (ran) fingers(p, p, Math.min(1, p * 1.9));
      const fall = dropCard ? Math.max(0, (p - 0.48) / 0.52) : 1;
      set(token, 'opacity', stolen ? Math.min(1, fall * 4) : 0);
      set(token, 'transform', at(29 * (1 - fall), -94 * (1 - fall * fall)));
    };
    if (animate && !reducedMotion())
      stop = play(
        850,
        1,
        (ms) => pose(ms / 850),
        () => {},
      );
    else pose(1);
    if (
      animate &&
      matchMedia('(max-width: 48rem) and (pointer: coarse)').matches &&
      !root.querySelector(':focus-visible')
    )
      figure.scrollIntoView({ block: 'center', behavior: 'instant' });
    tick();
    if (stolen) interval = window.setInterval(tick, 1000);
  }
  function clearError() {
    error.textContent = '';
    note.removeAttribute('aria-invalid');
  }
  note.addEventListener('input', clearError);
  function select() {
    clearError();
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
      clearError();
      const value = note.value.trim();
      const part = chip.dataset.chip;
      const next =
        part === 'bold'
          ? `<b>${value || 'Late arrival'}</b>`
          : [value, part === 'plain' ? 'Late arrival' : '<img src=x onerror="…">'].filter(Boolean).join(' ');
      if (next.length <= note.maxLength) note.value = next;
      else error.textContent = 'Shorten the note first.';
    });
  }
  get('[data-note]').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      note.setAttribute('aria-invalid', 'true');
      error.textContent = 'Add a message first.';
      error.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      return;
    }
    clearError();
    state.view = 'desk';
    const scan = inspectNote(note.value);
    state.preview = scan.text;
    state.bold = scan.bold;
    state.sent = 'Delivered to the desk.';
    state.failedImage = scan.failedImage;
    state.key = '';
    // The note controls the hand. A copied card keeps the original token's expiry.
    const now = Date.now();
    const hasCard = state.deadline > now;
    const dropCard = !fixed && scan.failedImage && !hasCard;
    if (scan.removed) {
      state.sent = scan.failedImage ? '' : 'Unsafe markup: would need review.';
      if (fixed) state.sent += (state.sent ? ' ' : '') + 'Removed ' + scan.removed + '.';
    }
    if (scan.failedImage) {
      record('the note ran on the desk screen', 'the note stayed text');
      if (!fixed) {
        state.sent = dropCard
          ? 'The simulated desk ran the note. An access card fell into your pocket.'
          : 'The simulated desk ran the note again. The same card keeps its original expiry.';
        if (dropCard) state.deadline = now + 60 * 60 * 1000;
      }
    } else if (hasCard) {
      state.sent += ' Editing the note doesn’t revoke the stolen card.';
    }
    paint(true, dropCard);
  });
  get('[data-use]').addEventListener('click', () => {
    const attempted = fixed ? state.failedImage : state.deadline > 0;
    if (!attempted) state.key = 'Empty pocket. Try the image in a note first.';
    else if (!fixed && state.deadline <= Date.now()) state.key = '401 · Token expired.';
    else {
      state.key = fixed
        ? 'Empty pocket. HttpOnly keeps the session cookie out of script. The desk uses SameSite=Strict.'
        : '200 · Guest list · 412 — You · 413 — Ada Chen';
      record('a stolen token works elsewhere', 'nothing to steal');
    }
    state.view = 'pocket';
    paint(true);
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
    state.view = id === '48212' ? '413' : 'booking';
    paint(id === '48212');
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
      const review = document.querySelector<HTMLElement>('#review')!;
      review.tabIndex = -1;
      review.focus();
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
