import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const guide = document.querySelector<HTMLElement>('.full-width-guide');
if (guide) {
  const media = gsap.matchMedia();

  const connect = () => {
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      sideBySide: '(min-width: 48rem) and (min-height: 37rem)',
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const lamp = guide.querySelector<SVGSVGElement>('.lamp-plate')!;
      const race = guide.querySelector<SVGSVGElement>('.race .sketch')!;
      const model = guide.querySelector<SVGSVGElement>('.cutaway .catalog svg')!;
      const layers = guide.querySelector<SVGSVGElement>('.request-notes svg')!;
      const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
      intro.fromTo('.opening h1 span', { '--ink-gap': '100%' }, {
        '--ink-gap': '0%', duration: .52, stagger: .16,
      }).from(lamp.querySelectorAll('.light-beam'), {
        scaleY: .08, opacity: .15, svgOrigin: '133 110', duration: .38,
      }, .35);

      // Trace the two field annotations before the pointer reaches Buy.
      const catalog = gsap.timeline({
        scrollTrigger: { trigger: lamp, start: 'clamp(top 77%)', end: 'bottom 28%', scrub: true },
      });
      catalog.fromTo(lamp.querySelectorAll('.annotation-ink'), {
        strokeDasharray: 1, strokeDashoffset: 1,
      }, { strokeDashoffset: 0, duration: .55, stagger: .28, ease: 'none' })
        .from(lamp.querySelector('.lamp-pointer'), { x: 26, y: 15, duration: .42 }, .48);

      const routes = race.querySelectorAll('.connection');
      gsap.fromTo(routes, { strokeDasharray: 1, strokeDashoffset: 1 }, {
        strokeDashoffset: 0, stagger: .18, ease: 'none',
        scrollTrigger: { trigger: race, start: 'clamp(top 80%)', end: 'bottom 30%', scrub: true },
      });

      // Draw the hinged frame first. The original brass colour settles into the shade last.
      const parts = model.querySelectorAll('path, circle');
      const sketch = gsap.timeline({
        scrollTrigger: { trigger: model, start: 'top 97%', end: 'bottom 62%', scrub: true },
      });
      sketch.fromTo(parts, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: .12 }, {
        strokeDashoffset: 0, duration: .55, stagger: .026, ease: 'none',
      }).to(parts, { fillOpacity: 1, duration: .34, stagger: .022 }, .45);

      const unfold = gsap.timeline({
        scrollTrigger: { trigger: layers, start: 'top 93%', end: 'bottom 61%', scrub: true },
        defaults: { ease: 'power1.inOut' },
      });
      unfold.from(layers.querySelector('[data-layer="shared-catalog"]'), { y: 42, duration: .8 }, 0)
        .from(layers.querySelector('[data-layer="checkout-check"]'), { y: -42, duration: .8 }, .16);

      // In the sticky spread the ink reaches each layer at its own paragraph.
      // On a phone all three marks draw while the figure itself is on screen.
      const notes = layers.closest<HTMLElement>('[data-request-notes]')!;
      const sections = [...notes.querySelectorAll<HTMLElement>('.notes-copy > section')];
      const margin = layers.querySelector<SVGGElement>('[data-margin-trace]')!;
      const ink = margin.querySelector<SVGPathElement>('[data-margin-ink]')!;
      const tip = margin.querySelector<SVGCircleElement>('circle')!;
      const length = ink.getTotalLength();
      const sideBySide = conditions.sideBySide;
      let middle = .5;
      gsap.set(margin, { attr: { visibility: 'visible' } });
      gsap.set(ink, { strokeDasharray: 1, strokeDashoffset: 1 });
      const mark = (t: number) => {
        const distance = t < middle ? .5 * t / middle : .5 + .5 * (t - middle) / (1 - middle);
        const at = ink.getPointAtLength(distance * length);
        ink.style.strokeDashoffset = String(1 - distance);
        tip.setAttribute('cx', String(at.x));
        tip.setAttribute('cy', String(at.y));
      };
      ScrollTrigger.create({
        trigger: sideBySide ? sections[0] : layers,
        endTrigger: sideBySide ? sections[2] : layers,
        start: sideBySide ? 'top 39%' : 'top 87%',
        end: sideBySide ? 'top 39%' : 'bottom 45%',
        onRefresh: self => {
          if (sideBySide) {
            const [first, next, last] = sections.map(el => el.getBoundingClientRect().top);
            middle = (next - first) / (last - first);
          }
          mark(self.progress);
        },
        onUpdate: self => mark(self.progress),
      });

      let active = true;
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
      return () => { active = false; };
    }, guide);
  };

  connect();
  window.addEventListener('pagehide', () => media.revert());
  window.addEventListener('pageshow', e => { if (e.persisted) connect(); });
}
