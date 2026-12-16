import { motion } from '../../scripts/scenes';

export function passLight(root: HTMLElement, head: HTMLElement) {
  if (!motion()) return;
  // After the notes the wristband lamp sits on the interview quote's top rule.
  if (root.matches('.say, .room-game')) {
    const relay = document.createElement('span');
    relay.className = 'relay';
    relay.dataset.band = '';
    relay.setAttribute('aria-hidden', 'true');
    root.append(relay);
  }
  const light = document.createElement('span');
  light.className = 'handoff';
  light.setAttribute('aria-hidden', 'true');
  root.append(light);
  // Start at the actual wrist, even if the reader paused before the tap.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      const lamp = [...root.querySelectorAll('[data-band]')].find((el) => el.getBoundingClientRect().width);
      if (!lamp) return;
      const band = lamp.getBoundingClientRect();
      const box = root.getBoundingClientRect();
      const target = head.querySelector('b, .eyebrow')!.getBoundingClientRect();
      const x = band.left + band.width / 2 - box.left,
        y = band.top + band.height / 2 - box.top;
      const dx = target.left + target.width / 2 - box.left,
        dy = target.top + target.height / 2 - box.top;
      light.animate(
        [
          { transform: `translate(${x}px,${y}px)`, opacity: 1 },
          { transform: `translate(${dx}px,${dy}px)`, opacity: 0.93, offset: 0.83 },
          { transform: `translate(${dx}px,${dy}px) scale(2)`, opacity: 0 },
        ],
        { duration: 380, easing: 'cubic-bezier(.3,.15,.22,1)' },
      );
      observer.disconnect();
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  observer.observe(head);
}
