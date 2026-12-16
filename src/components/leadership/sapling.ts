import { gradient, repeat, slant } from './materials';
import { shadow } from './objects';

function shoot(x: number, y: number, angle: number, size: number) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
  <path d="M0 0Q1-40 17-75" fill="none" stroke="#75863a" stroke-width="5"/>
  ${[-1, 1, -1, 1, 0]
    .map(
      (
        side,
        i,
      ) => `<g transform="translate(${[0, 2, 6, 10, 15][i]} ${-12 - i * 14}) rotate(${side * 53}) scale(${1 - i * 0.081})">
    <path d="M0 0Q-39-27-4-71Q31-40 0 0" fill="url(#leaf)" stroke="#203f2e" stroke-width="2"/>
    <path d="M0 0Q-9-39-4-71Q31-40 0 0" fill="#244c31" opacity=".46"/>
    <path d="M0 0Q-6-28-4-65M-4-23l-10-12M-4-35l12-12" stroke="#bfd777" stroke-width="2" fill="none"/>
  </g>`,
    )
    .join('')}
 </g>`;
}

function tie(i: number) {
  return `<g transform="translate(-24 ${-271 + 93 * i})"><g data-tie visibility="hidden">
  <path d="M-39-9Q-6-3 36-13L37 9Q5 17-39 10Z" fill="#922a1e" stroke="#541e1a" stroke-width="3"/>
  <path d="M-37-5Q-12 0 35-9M-37 4Q-4 10 35 1" stroke="#ffc35e" stroke-width="5" fill="none"/>
  <g data-loop transform="rotate(-8)">
    <path d="M0 0C-40-59-45 7 0 0C43-47 35 17 0 0L24 36M0 0Q-21 21-26 31" fill="none" stroke="#662119" stroke-width="10"/>
    <path d="M0 0C-40-59-45 7 0 0C43-47 35 17 0 0L24 36M0 0Q-21 21-26 31" fill="none" stroke="#ff9352" stroke-width="6"/>
    <circle r="9" fill="#ffb753" stroke="#752d1b" stroke-width="3"/>
  </g>
 </g></g>`;
}

export function sapling(small: boolean) {
  return `<g transform="${small ? 'translate(333 434) scale(.8 .934)' : 'translate(955 424)'}">
   ${gradient('leaf', ['#d0db7a', '#83ad5e', '#44835a', '#1a523d'], slant)}
   ${shadow(-17, 55, 131, 23)}
   <path d="M-92-3L-69 62Q-20 79 42 62L57-5" fill="url(#pot)" stroke="#51261a" stroke-width="4"/>
   <path d="M-97-10V13Q-36 40 61 14V-10Z" fill="url(#pot)" stroke="#692719" stroke-width="4"/>
   <ellipse cx="-18" cy="-11" rx="77" ry="16" fill="#301b16" stroke="#fc9f66" stroke-width="6"/>
   <ellipse cx="-18" cy="-10" rx="68" ry="11" fill="url(#fleck)"/>
   <g data-cane transform="translate(0 -560)">
     <path d="M-61-7V-358H-42V-7Z" fill="url(#bar)" stroke="#602f16" stroke-width="3"/>
     ${repeat(6, (i) => `<path d="M-63 ${-354 + i * 61}q10 5 23 0" fill="none" stroke="#78441e" stroke-width="6"/>`)}
     <ellipse cx="-52" cy="-358" rx="10" ry="4" fill="#ffed9f"/>
   </g>
   <g data-tree>
     <path d="M-18-6C15-119-31-234 5-361C-4-250 32-80 14-5Z" fill="#6c4527" stroke="#3c2920" stroke-width="4"/>
     <path d="M-8-6Q8-65-2-207L0-319" stroke="#d3a457" stroke-width="5" fill="none"/>
     ${shoot(2, -124, 49, small ? 0.49 : 0.92)}
     ${shoot(1, -208, -58, small ? 0.72 : 1.06)}
     ${shoot(0, -251, 26, small ? 0.59 : 1)}
     ${shoot(1, -304, -36, small ? 0.82 : 0.99)}
     ${shoot(2, -312, 6, small ? 0.88 : 0.79)}
   </g>
   ${repeat(3, tie)}
 </g>`;
}
