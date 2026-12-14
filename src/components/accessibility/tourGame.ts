import { el } from '../../scripts/sim';
import { set, write } from './scene';

function lantern(surface: HTMLElement) {
  const light = surface.querySelector<HTMLElement>('.torch-cast')!;
  const pool = light.querySelector<HTMLElement>('.pool')!;
  const ray = light.querySelector<HTMLElement>('.ray')!;
  const follow = () => {
    const active = document.activeElement;
    if (!active || !surface.contains(active) || active.hasAttribute('data-press')) {
      light.style.opacity = '0';
      return;
    }
    const target = active.closest('[data-target]') ?? active;
    const frame = light.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    const left = box.left - frame.left,
      top = box.top - frame.top;
    const deltaX = left + box.width / 2,
      deltaY = top + box.height / 2 - frame.height;
    const angle = Math.atan2(deltaY, deltaX);
    const distance = Math.hypot(deltaX, deltaY);
    pool.style.width = box.width + 18 + 'px';
    pool.style.height = box.height + 18 + 'px';
    pool.style.transform = `translate(${left - 9}px,${top - 9}px)`;
    ray.style.transform = `rotate(${angle}rad) scaleX(${distance / 100})`;
    light.style.opacity = '1';
  };
  new ResizeObserver(follow).observe(surface);
  surface.addEventListener('focusin', follow);
  surface.addEventListener('focusout', () => queueMicrotask(follow));
}

// The room counts are part of the fictional booking page.
const rooms = [
  'Clock Gallery',
  'Clockwork Studio',
  'Orrery Room',
  'Automata Hall',
  'Map Room',
  'Music Box Room',
  'Classic Cars',
  'Clippers Room',
  'Carving Room',
  'Cabinet Room',
  'Crystal Room',
  'Cogs Room',
  'Computers Room',
  'Gear Room',
  'Engine Room',
  'Concert Room',
  'Piano Room',
  'Brass Room',
  'Typewriter Room',
  'Radio Room',
  'Workshop',
  'Toy Room',
  'Doll Room',
  'Print Room',
];

export function tourGame(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const panel = get('.gallery-game');
  const dialog = get<HTMLDialogElement>('dialog');
  const broken = get<HTMLInputElement>('input[value="Broken"]');
  const fixed = get<HTMLInputElement>('input[value="Fixed"]');
  const filter = get<HTMLButtonElement>('button[data-filter]');
  const imitation = get('div[data-filter]');
  const search = get<HTMLInputElement>('[data-search]');
  const book = get('.book');
  const relight = get('[data-relight]');
  const status = get('[data-status]');
  const heard = get('[data-heard]');
  const list = get('.tour-list');
  const original = [...list.children];
  const found = new Set<string>();
  const completed = new Set<string>();
  let opener: HTMLButtonElement;
  let next: HTMLElement;
  let lastControl: HTMLElement;
  let awaitingLoss = false;
  let stepFree = false;
  let timer = 0;
  lantern(panel);
  lantern(dialog);

  function find(problem: string) {
    if (found.has(problem)) return;
    found.add(problem);
    get('[data-found-list]').append(el('li', 'finding', 'Found: ' + problem));
  }

  function announce(message: string) {
    if (!fixed.checked) return;
    write(status, message);
    write(heard, message);
  }

  function updateRooms() {
    clearTimeout(timer);
    const query = search.value.trim().toLowerCase();
    const count = rooms.filter(
      (room, index) => (!stepFree || index % 2 === 0) && room.toLowerCase().includes(query),
    ).length;
    const result = count + (count === 1 ? ' room' : ' rooms');
    write(get('[data-room-count]'), result);
    return result;
  }

  function toggle(on: boolean) {
    write(get('[data-result]'), '');
    stepFree = on;
    set(filter, 'aria-pressed', String(on));
    for (const node of [filter, imitation]) write(node.querySelector('span')!, on ? 'On' : 'Off');
    set(get('[data-arm]'), 'transform', `rotate(${on ? 43 : -43})`);
    set(get('[data-jewel]'), 'opacity', +on);
    return updateRooms();
  }

  function reset() {
    awaitingLoss = false;
    get('.recovery').hidden = true;
    get('.working').hidden = false;
    list.replaceChildren(...original);
    write(get('h4'), 'My tour');
    write(status, '');
    write(heard, 'Start with Tab.');
    search.value = '';
    imitation.hidden = fixed.checked;
    filter.hidden = broken.checked;
    toggle(false);
  }

  root.querySelectorAll('[name=tour-build]').forEach((build) => build.addEventListener('change', reset));
  get('[data-restart]').addEventListener('click', () => {
    completed.clear();
    found.clear();
    get('[data-found-list]').replaceChildren();
    get('[data-scan-result]').hidden = true;
    broken.checked = true;
    reset();
    search.focus();
  });
  search.addEventListener('input', () => {
    const result = updateRooms();
    write(heard, search.value || 'Search rooms, edit text');
    timer = window.setTimeout(
      () => announce(result + (search.value ? ' match “' + search.value + '”' : '')),
      450,
    );
  });

  root.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement;
    if (!panel.contains(target) && !dialog.contains(target)) return;
    if (!target.hasAttribute('data-press')) lastControl = target;
    clearTimeout(timer);
    const first = list.querySelector('button') ?? book;
    if (
      broken.checked &&
      ((target === first && event.relatedTarget === search) ||
        (target === search && event.relatedTarget === first))
    )
      find('a switch the keyboard can’t reach');

    const name = target.textContent?.trim().replace(/\s+/g, ' ') ?? '';
    if (target === filter)
      write(heard, 'Step-free only, toggle button, ' + (stepFree ? 'pressed' : 'not pressed'));
    else if (target === search) write(heard, search.labels![0].textContent!.trim() + ', edit text');
    else if (target.matches('h4')) write(heard, name + ', heading level 4');
    else if (target.matches('button')) write(heard, name + ', button');
  });
  for (const node of [filter, imitation])
    node.addEventListener('click', () => {
      const count = toggle(!stepFree);
      announce(`Step-free only, ${stepFree ? 'pressed' : 'not pressed'}. ${count}.`);
    });
  list.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (!button) return;
    opener = button;
    const buttons = [...list.querySelectorAll('button')];
    const index = buttons.indexOf(button);
    next = buttons[index + 1] ?? buttons[index - 1] ?? get('h4');
    write(get('#visit-confirm span'), button.dataset.remove!);
    // Some pointer users open the dialog without focusing its button first.
    button.focus();
    dialog.showModal();
    write(heard, get('#visit-confirm').textContent + ', dialog. Cancel, button');
  });
  get('[data-cancel]').addEventListener('click', () => dialog.close());
  get('[data-confirm]').addEventListener('click', () => {
    write(get('[data-result]'), '');
    const room = opener.dataset.remove!;
    awaitingLoss = broken.checked;
    opener.closest('li')!.remove();
    if (!list.children.length) write(get('h4'), 'My tour is empty');
    dialog.close();
    if (fixed.checked) {
      next.focus();
      announce(room + ' removed. ' + heard.textContent);
    } else checkLoss();
  });

  // Chrome can blur the removed opener's dialog after close() returns.
  // Wait for focus to settle so a normal handoff cannot count as a loss.
  dialog.addEventListener('focusout', () => queueMicrotask(checkLoss));
  function checkLoss() {
    if (!awaitingLoss || dialog.open || document.activeElement !== document.body) return;
    awaitingLoss = false;
    find('focus lost after Remove');
    get('.working').hidden = true;
    get('.recovery').hidden = false;
    relight.focus();
  }
  relight.addEventListener('click', () => {
    get('.working').hidden = false;
    get('.recovery').hidden = true;
    next.focus();
  });
  book.addEventListener('click', () => {
    const message = list.children.length
      ? 'Tour booked. Step-free only is ' + (stepFree ? 'on.' : 'off.')
      : 'Your tour is empty.';
    write(get('[data-result]'), message);
    announce(message);
    if (list.children.length) completed.add(fixed.checked ? 'fixed' : 'broken');
    get('[data-scan-result]').hidden = completed.size < 2;
  });

  const outside = () => (fixed.checked ? fixed : broken);
  const choices = [get('[data-cancel]'), get('[data-confirm]')];
  function advance(reverse: boolean) {
    const stops = dialog.open
      ? choices
      : [...panel.querySelectorAll<HTMLElement>('input,button')].filter((node) => !node.closest('[hidden]'));
    // The empty-state heading can receive programmatic focus between the filters and Book.
    if (document.activeElement === get('h4')) {
      (reverse ? (fixed.checked ? filter : search) : book).focus();
      return;
    }
    const index = stops.findIndex((node) => node === document.activeElement);
    const offset = index < 0 ? (reverse ? stops.length - 1 : 0) : index + (reverse ? -1 : 1);
    if (dialog.open) stops[(offset + stops.length) % stops.length].focus();
    else (stops[offset] ?? (reverse ? outside() : get('.keypad button'))).focus();
  }

  const keys = [...root.querySelectorAll<HTMLButtonElement>('[data-press]')];
  for (const key of keys) {
    // Keep the real control focused while operating the touch keyboard.
    key.addEventListener('mousedown', (event) => event.preventDefault());
    key.addEventListener('pointerdown', (event) => event.preventDefault());
    key.addEventListener('click', () => {
      const command = key.dataset.press;
      if (command === 'Tab' || command === 'Shift+Tab') advance(command === 'Shift+Tab');
      else if (command === 'Esc') dialog.open ? dialog.close() : outside().focus();
      else {
        // Keyboard activation of a keycap temporarily moves focus off the panel.
        if (document.activeElement === key && lastControl?.isConnected && !lastControl.closest('[hidden]')) {
          lastControl.focus();
        }
        if (
          document.activeElement instanceof HTMLButtonElement &&
          (panel.contains(document.activeElement) || choices.includes(document.activeElement))
        )
          document.activeElement.click();
        else if (document.activeElement === search && command === 'Space') {
          search.setRangeText(' ', search.selectionStart!, search.selectionEnd!, 'end');
          search.dispatchEvent(new Event('input'));
        }
      }
    });
  }
  root.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement;
    if (!panel.contains(target) && !dialog.contains(target)) return;
    const command =
      event.key === ' '
        ? 'Space'
        : event.key === 'Escape'
          ? 'Esc'
          : event.key === 'Tab' && event.shiftKey
            ? 'Shift+Tab'
            : event.key;
    const cap = keys.find((key) => key.dataset.press === command && dialog.contains(key) === dialog.open);
    if (cap) cap.classList.add('is-down');
    if (event.key === 'Tab' && dialog.open) {
      event.preventDefault();
      advance(event.shiftKey);
    } else if (event.key === 'Escape' && !dialog.open) {
      event.preventDefault();
      outside().focus();
    }
  });
  const release = () => keys.forEach((key) => key.classList.remove('is-down'));
  window.addEventListener('keyup', release);
  window.addEventListener('blur', release);
  reset();
}
