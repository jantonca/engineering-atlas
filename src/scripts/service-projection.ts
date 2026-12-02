import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fields, traceDuration } from '../lessons/frontend-system-design/experiments';

gsap.registerPlugin(ScrollTrigger);

const spread = document.querySelector<HTMLElement>('#request')!;
const board = spread.querySelector<HTMLElement>('.service-figure')!;
const get = (selector: string) => board.querySelector<SVGElement>(selector)!;
const desk = get('[data-desk]');
const grid = get('[data-timing-grid]');
const stylus = get('[data-stylus]');
const responseLanes = get('[data-html-lanes]');
const htmlPaths = board.querySelectorAll<SVGPathElement>('[data-html-ready]');
const stackCaption = board.querySelector<HTMLElement>('[data-pose="stack"]')!;
const chartCaption = board.querySelector<HTMLElement>('[data-pose="chart"]')!;
const plates = [...board.querySelectorAll<SVGGElement>('[data-service]')].map(group => ({
  field:fields.find(field => field.read === group.dataset.service)!,
  progress: 0,
  row:Number(group.dataset.row), end:Number(group.dataset.duration),
  surface:group.querySelector('[data-surface]')!,
  print:group.querySelector('[data-print]')!,
  ink:group.querySelector('rect[data-ink]')!,
  thickness:group.querySelector('.edge')!.nextElementSibling!,
  edge:group.querySelector('.edge')!,
  legend:group.querySelector('[data-legend]')!,
  leaders:group.querySelectorAll('[data-leader]'),
  detail:group.querySelector('[data-field-value]')!,
  duration:group.querySelector('.duration')!,
}));
const ease = gsap.parseEase('sine.inOut');
const between = gsap.utils.interpolate;
const clamp = gsap.utils.clamp(0,1);
let pose = 0;
let clock = Number(spread.querySelector<HTMLInputElement>('#trace-time')!.value);

// Keep the four corners of each printed sheet attached to the same SVG surface as
// it rotates into its measured bar. The clock only changes ink inside that surface.
function draw() {
  for (const plate of plates) {
    const { row, end } = plate;
    const t = ease(clamp(pose * 1.18 - row * .085));
    plate.progress = t;
    const part = (a: number, b: number) => between(a,b,t);
    const width = 354 * end / traceDuration;
    plate.surface.setAttribute('transform', `matrix(${part(1.08,width/236)} ${part(-.29,0)} ${part(.80,0)} ${part(.52,.22)} ${part(76,145)} ${part(121+95*row,100+52*row)})`);
    plate.print.setAttribute('opacity', String(clamp(1-t*1.8)));
    for (const edge of [plate.edge, plate.thickness]) edge.setAttribute('opacity',String(1-t));
    // Labels arc below their own sheet, clear of the ink while they cross sides.
    plate.legend.setAttribute('transform', `translate(${part(422,16)} ${part(101+95*row,118+52*row)+Math.sin(Math.PI*t)*57})`);
    for (const line of plate.leaders) line.setAttribute('opacity',String(clamp(1-t*4)));
    plate.detail.setAttribute('opacity',String(clamp(1-t*2.9)));
    plate.duration.setAttribute('opacity',String(clamp((t-.82)*6)));
  }
  responseLanes.setAttribute('opacity',String(clamp((pose-.66)*3)));
  desk.setAttribute('opacity',String(clamp(1-pose*1.8)));
  grid.setAttribute('opacity',String(clamp((pose-.50)*2)));
  stylus.setAttribute('opacity',String(clamp((pose-.87)*8)));
  stackCaption.hidden = pose >= .60;
  chartCaption.hidden = !stackCaption.hidden;
  drawClock();
}
function drawClock() {
  for (const plate of plates) {
    const fraction = Math.min(clock / plate.end, 1);
    plate.ink.setAttribute('width', String(236 * between(1, fraction, plate.progress)));
  }
  for (const path of htmlPaths) path.style.strokeDashoffset = String(1 - Math.min(clock/Number(path.dataset.htmlReady),1));
  stylus.setAttribute('transform',`translate(${145+354*clock/traceDuration} 0)`);
}
function condition() {
  const selected = spread.querySelector<HTMLInputElement>('[name="cutaway-condition"]:checked')!.value;
  for (const plate of plates) plate.detail.textContent = plate.field.responses.find(r => r.modes.split(' ').includes(selected))!.shown;
}
spread.addEventListener('change',condition);
spread.addEventListener('trace-clock',event => {
  clock = (event as CustomEvent<number>).detail;
  drawClock();
});
condition();
gsap.matchMedia().add({ motion:'(prefers-reduced-motion:no-preference)', still:'(prefers-reduced-motion:reduce)' }, ({conditions}) => {
  const render = (trigger:ScrollTrigger) => { pose = conditions?.motion ? trigger.progress : Number(trigger.progress >= .5); draw(); };
  ScrollTrigger.create({ trigger:board, start:'top 95%', end:'top 35%', invalidateOnRefresh:true, onUpdate:render, onRefresh:render });
});
