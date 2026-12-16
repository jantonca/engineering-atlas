import { post } from './objects';

function doors(x: number, y: number, scale: number) {
  return `<g data-doors transform="translate(${x} ${y}) scale(${scale})" opacity="0">
    ${[-1, 1]
      .map(
        (side) => `<g transform="translate(${side * 134} 0) scale(${-side} 1)">
      <g data-hinge>
        <path d="M0 -8V-153A134 134 0 0 1 134-287V-186M134-40V-8H0" fill="url(#pane)" fill-opacity=".38"
          stroke="url(#metal)" stroke-width="2"/>
        <path d="M6 -14V-153A126 126 0 0 1 128-280V-186M128-40V-14H6" fill="url(#depth)" fill-opacity=".42"
          stroke="#cffff7" stroke-opacity=".6"/>
        <path data-glint d="M10-121L124-241V-207L10-87ZM10-79L124-199V-190L10-70Z" fill="#faffff" opacity=".24"/>
        <path d="M0-13H134M0-187H134" stroke="url(#metal)" stroke-width="5"/>
        <rect x="103" y="-213" width="13" height="19" rx="6" fill="url(#metal)"/>
      </g>
    </g>`,
      )
      .join('')}
  </g>`;
}

// Coordinates refer to the decision card. In portrait the alcove opens over the whole hall.
export function alcove(x: number, y: number, scale: number, ropeY: number, ropeScale: number) {
  return `<rect data-dim width="100%" height="100%" fill="#020918" opacity="0"/>
    <g data-dialog transform="translate(${x} ${y}) scale(${scale})" opacity="0">
      <path d="M-146 104V-42a146 146 0 0 1 292 0V104Z" fill="#122632" stroke="url(#gilt)" stroke-width="9"/>
      <ellipse cy="-69" rx="120" ry="115" fill="url(#light)"/>
      <g transform="translate(0 -120)" stroke="url(#plate)" stroke-width="3" fill="none">
        <path d="M-64 0h42l22-22L22 0h42M-22 0L0 22 22 0"/>
        <circle r="8" fill="url(#knob)"/>
      </g>
      <rect x="-124" y="-73" width="248" height="153" rx="9" fill="#0008"/>
      <rect x="-124" y="-79" width="248" height="151" rx="7" fill="url(#paper)" stroke="url(#metal)" stroke-width="2"/>
      <g data-prompt font-weight="700" text-anchor="middle" fill="#302118" font-size="19">
        <text y="-44">Remove Automata Hall</text>
        <text y="-20">from your tour?</text>
        ${['Cancel', 'Remove']
          .map(
            (label, index) => `<g transform="translate(${index ? 57 : -57} 25)">
          <rect x="-47" y="-20" width="94" height="40" rx="6" fill="${index ? '#83263a' : '#183c45'}"/>
          <text y="6" fill="var(--ivory)" font-size="17">${label}</text>
        </g>`,
          )
          .join('')}
      </g>
    </g>
    ${doors(x, y + 107 * scale, scale)}
    <g data-barrier opacity="0" transform="translate(${x} ${ropeY}) scale(${ropeScale})">
      ${post(-316, 0, 105)}${post(316, 0, 105)}
      <g data-rope fill="none" stroke-linecap="round">
        <path stroke="#3d0c22" stroke-width="16"/>
        <path stroke="url(#velvet)" stroke-width="13"/>
        <path stroke="#ff9a88" stroke-opacity=".6" stroke-width="2" transform="translate(0 -4)"/>
      </g>
    </g>
    <path data-confirm d="M${x - 57 * scale} ${y + 25 * scale}h${114 * scale}" fill="none"/>`;
}
