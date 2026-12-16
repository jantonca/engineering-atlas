import { drawing, repeat, gradient, down } from './materials';
import { workshop } from './objects';
import { car, driver, finishes } from './cars';
import { fixture, card, handset, housing } from './bench';
import { amber } from './palette';

export const position = (small: boolean) =>
  small
    ? { x: 10, y: 7, s: 1, phoneX: 85, phoneY: 123, arcX: 156, arcY: 443 }
    : { x: 22, y: 8, s: 1.62, phoneX: 155, phoneY: 245, arcX: 731, arcY: 391 };

function comparison() {
  return `<rect x="-71" y="-53" width="142" height="106" rx="8" fill="url(#rubber)" stroke="url(#edge)" stroke-width="4"/>
 <text font-size="14" fill="#f8f6ec" y="-28">Web · Arc</text>
 <rect x="-62" y="-22" width="124" height="68" rx="6" fill="none" stroke="${amber}" stroke-width="2"/>
 <text font-size="13" class="setting" textLength="111" lengthAdjust="spacingAndGlyphs" fill="white" y="-4">Lock when I walk away</text>
 <rect x="-31" y="6" width="62" height="30" rx="8" fill="#01837c" stroke="#86e7ec"/>
 <circle cx="15" cy="21" r="10" fill="white"/>
 <path d="M-23 19l6 6 8-10" fill="none" stroke="white" stroke-width="3"/>`;
}

function morning(small: boolean) {
  const { arcX, arcY } = position(small);
  const w = small ? 380 : 1080,
    h = small ? 534 : 520;
  const profile = small ? '275 127' : '516 129';
  const save = small ? 'M85 151C103 261 256 251 275 192' : 'M155 290.36C171 472 506 339 516 215';
  const read = small
    ? 'M275 192Q342 278 196 324'
    : 'M516 215H566Q590 215 590 191V123Q590 63 669 63Q793 63 801 204';
  const route = save + read;
  return `<defs>${gradient('morning', ['var(--dawn)', 'var(--east)', 'var(--haze)'], down)}</defs>
 <g data-yard>
  <rect width="${w}" height="${h - 137}" fill="url(#morning)"/>
  <circle cx="${w - 34}" cy="86" r="47" fill="var(--sun)"/>
  <path d="M0 ${h - 235}${repeat(8, () => `l${w / 8}-55v55`)}V${h - 124}H0Z" fill="var(--ridge)"/>
  <path d="M0 ${h - 162}H${w}" stroke="#e4e8c3" stroke-width="8" stroke-dasharray="27 13"/>
  <path d="M0 ${h - 135}H${w}V${h}H0Z" fill="url(#floor)"/>
  <path d="M0 ${h - 94}H${w}M0 ${h - 46}H${w}" stroke="#fae8ab" stroke-width="3"/>
  <g transform="translate(${profile})">
   <path d="M-61-54H-16L-2-68H47L61-53V61H-61Z" fill="url(#enamel)" stroke="#1b2330" stroke-width="4"/>
   <path d="M-53-44H53V50H-53Z" fill="#102536"/>
   <circle cy="-18" r="13" fill="#a8eddf"/><path d="M-23 13Q0-18 23 13Z" fill="#a8eddf"/>
   <text y="36" font-size="15" fill="#fff">Profile</text>
   <path data-saved d="M28-15l7 7 13-20" fill="none" stroke="#91ffad" stroke-width="5"/>
  </g>
  <g transform="translate(${arcX} ${arcY}) scale(${small ? 1 : 1.8})">
    ${car(1)}
    <text y="41" font-size="17" fill="#fff" stroke="#172031" stroke-width="5" paint-order="stroke">Oriel Arc</text>
    <g transform="translate(-46 -95)">
      <path data-latch d="M-14-8v-19a14 14 0 0 1 28 0v19" fill="none" stroke="#161d29" stroke-width="10"/>
      <rect x="-24" y="-11" width="48" height="36" rx="5" fill="#ffcc5f" stroke="#19172a" stroke-width="3"/>
      <circle cy="2" r="5" fill="#302337"/><path d="M0 2v11" stroke="#302337" stroke-width="5"/>
      <path data-locked d="M29-5l8 9 17-22" stroke="#6af7c1" stroke-width="6" stroke-linecap="round" fill="none"/>
    </g>
  </g>
  <path data-route="save" d="${save}" fill="none"/><path data-route="read" d="${read}" fill="none"/><path d="${route}" stroke="#16313d" stroke-width="7" fill="none"/>
  <path d="${route}" stroke="#73f5d8" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
  <g data-walker transform="translate(${small ? '338 464' : '1024 414'})">${driver()}</g>
 </g>`;
}

export function testRig(small: boolean) {
  const { x, y, s, phoneX, phoneY } = position(small);
  return drawing(
    small ? 'rig-p' : 'rig-w',
    finishes +
      `
  <g data-bench visibility="hidden">
   ${workshop(small)}
   <g transform="translate(${x} ${y}) scale(${s})">
    ${fixture()}
    ${housing()}
   </g>
   <path data-cable d="" stroke="#071831" stroke-width="10" fill="none"/>
   <path data-cable d="" stroke="#63f0cd" stroke-width="3" fill="none"/>
   <g data-card>${card()}</g>
   <g data-comparison>${comparison()}</g>
  </g>
  ${morning(small)}
  <g data-handset transform="translate(${phoneX} ${phoneY}) scale(${s})">${handset()}</g>
    <g data-value transform="translate(${small ? '196 324' : '801 204'})">
   <path d="M-27-22H22L27-15V22H-27Z" fill="#004f49" stroke="#a9f8cd" stroke-width="2"/>
   <text y="5" font-size="15" fill="white">On</text>
  </g>
`,
  );
}
