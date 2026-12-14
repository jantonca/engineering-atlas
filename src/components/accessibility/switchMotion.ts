import { easeInOut, part } from '../../scripts/scenes';
import { cue, parts, printer, route, set, spring, torch, write } from './scene';

const timeline = {
  click: [0.04, 0.48],
  filter: [0.1, 0.64],
  cloth: [0, 0.6],
  fade: [0.61, 1],
  engrave: [0.11, 0.7],
  patch: [0, 0.26],
  dim: [0, 0.16],
  tab: [0.16, 0.52],
  pass: [0.21, 0.54],
  land: [0.06, 0.44],
  speak: [0.12, 0.43],
  blocked: [0.46, 0.95],
  pulse: [0.5, 0.67],
  impact: [0.64, 0.95],
  stagger: 0.05,
  cardTurn: 0.45,
  down: [0, 0.24],
  up: [0.4, 1],
  space: [0.2, 0.47],
  enter: [0.58, 0.85],
  off: [0.32, 0.48],
  back: [0.6, 0.76],
  expand: [0.34, 0.51],
  narrow: [0.62, 0.83],
} as const;

function press(time: number) {
  return cue(time, timeline.down) * (1 - spring(cue(time, timeline.up)));
}

export function switchMotion(svg: SVGSVGElement) {
  const obj = parts(svg, [
    'ring',
    'walk',
    'land',
    'arm',
    'on',
    'jewel',
    'state',
    'letters',
    'sweep',
    'cloth',
    'plain',
    'aria',
    'button',
    'tab',
    'keys',
    'enter',
    'ambient',
    'shade',
    'rim',
    'impact',
    'pulse',
    'warm',
  ]);
  const keys = [...svg.querySelectorAll('[data-key]')];
  const cards = [...svg.querySelectorAll('[data-card]')];
  const width = (obj.letters as SVGRectElement).width.baseVal.value;
  const walk = route(obj.walk),
    approach = route(obj.land);
  const shine = torch(svg),
    speak = printer(svg);
  const small = svg.hasAttribute('data-portrait');

  return (step: number, time: number) => {
    const slide = step === 0 ? 0 : step === 1 ? easeInOut(cue(time, timeline.cloth)) : 1;
    set(obj.cloth, 'opacity', 1 - cue(slide, timeline.fade));
    set(obj.cloth, 'transform', `translate(${-slide * width} ${74 * slide ** 2}) skewY(${-20 * slide})`);
    set(obj.plain, 'opacity', +(step < 3));
    set(obj.aria, 'opacity', +(step === 3));
    // Both versions expose the same pressed button. Only the native one handles the keys here.
    set(obj.button, 'opacity', +(step >= 3));
    const reveal = step === 1 ? cue(time, timeline.engrave) : step === 3 ? cue(time, timeline.patch) : 1;
    const edge = (width * Math.floor(reveal * 28)) / 28;
    set(obj.letters, 'width', edge);
    set(obj.sweep, 'opacity', 0.63 * Math.sin(Math.PI * reveal));
    set(obj.sweep, 'transform', `translate(${edge - width / 2} 0)`);

    const dim = step < 2 ? 0 : step === 2 ? cue(time, timeline.dim) : 1;
    const pass = step === 2 ? easeInOut(cue(time, timeline.pass)) : 1;
    const land = step < 3 ? 0 : step === 3 ? easeInOut(cue(time, timeline.land)) : 1;
    set(obj.ambient, 'opacity', dim);
    set(obj.shade, 'opacity', dim * (1 - land));
    set(obj.rim, 'opacity', land);
    set(obj.warm, 'opacity', land);
    // The middle stud marks a skipped control. Only the two endpoints catch the light.
    const light = Math.abs(Math.cos(Math.PI * pass)) ** 10;
    const span = (small ? 124 : 182) * light * (1 - land) + (small ? 240 : 360) * land;
    const height = (small ? 44 : 52) * (1 - land) + (small ? 180 : 276) * land;
    shine(
      land ? approach(land) : walk(pass),
      Math.max(24, span),
      height,
      dim * light,
      0.28 * Math.sin(Math.PI * (pass + 1 - land)),
    );
    // The beam travels between studs. The outline belongs only to a resting control.
    set(obj.ring, 'opacity', +(pass === 0 || pass === 1) * +(land === 0 || land === 1));
    set(obj.tab, 'opacity', +(step === 2));
    set(obj.keys, 'opacity', +(step >= 3));
    set(obj.enter, 'opacity', +(step === 4));
    const pulse = cue(time, timeline.pulse);
    set(obj.pulse, 'opacity', step === 3 ? Math.sin(Math.PI * pulse) : 0);
    set(obj.pulse, 'stroke-dasharray', pulse + ' 1');
    set(obj.impact, 'opacity', step === 3 ? Math.sin(Math.PI * cue(time, timeline.impact)) : 0);
    const space = step === 3 ? cue(time, timeline.blocked) : cue(time, timeline.space);
    const enter = cue(time, timeline.enter);
    [cue(time, timeline.tab), space, enter].forEach((phase, index) =>
      set(keys[index], 'transform', `translate(0 ${13 * press(phase)})`),
    );

    // Space activates on release, Enter on keydown. Keep the click handler in all builds.
    const off = step === 4 ? cue(time, timeline.off) : 0;
    const back = step === 4 ? cue(time, timeline.back) : 0;
    const on = step === 0 ? spring(cue(time, timeline.click)) : 1 - spring(off) + spring(back);
    const pressed = on >= 0.5;
    set(obj.arm, 'transform', `rotate(${-43 + 86 * on})`);
    set(obj.jewel, 'opacity', +pressed);
    write(obj.on, pressed ? 'On' : 'Off');
    write(obj.state, pressed ? 'Pressed' : 'Not pressed');
    const flip =
      step === 0
        ? cue(time, timeline.filter)
        : step === 4
          ? 1 - cue(time, timeline.expand) + cue(time, timeline.narrow)
          : 1;
    cards.forEach((card, index) => {
      const angle =
        (part(flip, index * timeline.stagger, index * timeline.stagger + timeline.cardTurn) * Math.PI) / 2;
      set(card, 'transform', `scale(${Math.cos(angle).toFixed(3)} 1)`);
    });
    const message = 'Step-free only, toggle button, ' + (pressed ? 'pressed' : 'not pressed');
    if (step === 1) speak('Step-free only', cue(time, timeline.speak));
    else if (step >= 3) speak(message, land);
    else speak('', 0);
  };
}
