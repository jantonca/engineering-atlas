import { repeat } from './materials';
import { crystalEdge, pin, shadow } from './objects';

function health() {
  return `<g transform="translate(105 105)">
   <circle r="75" fill="#341c15" stroke="url(#bar)" stroke-width="10"/>
   <circle r="64" fill="url(#stock)" stroke="#ffe7a8" stroke-width="4"/>
   <path d="M-51 0A51 51 0 0 1-22-45" stroke="#af321e" stroke-width="13" fill="none"/>
   <path d="M22-45A51 51 0 0 1 51 0" stroke="#1a6656" stroke-width="13" fill="none"/>
   ${repeat(15, (i) => `<path d="M0-60v${i % 2 ? 7 : 13}" stroke="#3d2819" stroke-width="2" transform="rotate(${(i - 7) * 12})"/>`)}
   <g data-needle transform="rotate(58)">
     <path d="M-6 8L0-55 6 8Z" fill="#2a1816" stroke="#651f15" stroke-width="2"/>
   </g>
   <circle r="10" stroke="#422117" stroke-width="3" fill="url(#cast)"/>
   <text y="32" font-size="19" fill="#311b11">Health</text>
   <rect x="-61" y="48" width="122" height="39" rx="7" fill="#183431" stroke="url(#lip)" stroke-width="5"/>
   <text data-minutes y="75" fill="#ffedb0" font-size="23">0 min</text>
 </g>`;
}

function onCall() {
  return `<g transform="translate(251 44)">
   <path d="M-43 0H45L21-18H-23Z" fill="url(#zinc)" stroke="#1d3338" stroke-width="3"/>
   <g data-alarm>
    <circle cy="84" r="15" fill="url(#cast)" stroke="#41291b" stroke-width="4"/>
    <path d="M-48 75Q-34 58-33 34A33 33 0 0 1 33 34Q34 61 48 75Z" fill="url(#bar)" stroke="#593114" stroke-width="4"/>
    <path d="M-35 56Q0 61 35 56M-32 27Q0 32 32 27" fill="none" stroke="#8f4516" stroke-width="3"/>
    <ellipse cy="74" rx="52" ry="9" fill="url(#lip)" stroke="#643015" stroke-width="2"/>
   </g>
   <path data-ring visibility="hidden" d="M-48 12Q-65 34-49 53M-56 2Q-80 34-62 58M48 12Q65 34 49 53M56 2Q80 34 62 58" stroke="#ffe69c" stroke-width="4" fill="none"/>
   <path d="M-58 112H57V149H-58Z" fill="#132d31" stroke="url(#cast)" stroke-width="4"/>
   <circle cx="-38" cy="130" r="11" fill="#39251b" stroke="#895631" stroke-width="2"/>
   <g data-oncall opacity="0"><circle cx="-38" cy="130" r="47" fill="url(#glow)"/><circle cx="-38" cy="130" r="11" fill="#ffef74"/></g>
   <text x="11" y="137" font-size="19" fill="#fff4d4">On call</text>
 </g>`;
}

export function growerHut(small: boolean) {
  return `<g transform="${small ? 'translate(1 3) scale(.706)' : 'translate(9 16)'}">
   ${shadow(261, 300, 319, 37)}
   <path d="M10 0H506L533-16V267L506 295H10Z" fill="#2a1c18"/>
   <path d="M10 0H506V296H10Z" fill="url(#wash)" stroke="var(--knot)" stroke-width="6"/>
   <path d="M17 0V286M499 0V286M320 0V287" stroke="url(#plank)" stroke-width="10"/>
   <path d="M20 8V280M496 8V280M321 8V279" stroke="#f8c387" stroke-width="2"/>
   <path d="M5 3H510L538-17M9 289H510" stroke="url(#zinc)" stroke-width="16"/>
   ${crystalEdge(15, 13, 482, 22)}
   ${health()}${onCall()}
   <g transform="translate(410 90)">
    <path d="M-78-52H79V84H-78Z" fill="#492e20"/>
    <path d="M-77-57H73V77H-77Z" fill="url(#stock)" stroke="#71401c" stroke-width="3"/>
    <path d="M-77-57H73V77H-77Z" fill="url(#fibres)"/>
    ${pin(-6, -50)}
    <text y="-19" font-size="20" fill="#24191a">Feed covers</text>
    <path d="M-70-10H67" stroke="#703c20" stroke-width="2" stroke-dasharray="4 3"/>
    <text y="14" font-size="20" fill="#352119">Courier</text>
    <text y="38" font-size="19" fill="#352119">Kiosk delivery</text>
    <clipPath id="new-case"><rect x="-77" y="45" width="151" height="33"/></clipPath>
    <g clip-path="url(#new-case)"><g data-heated><rect x="-76" y="45" width="149" height="32" fill="#103c36"/>
      <text y="67" font-size="18" fill="#fff5d3">Van ≥ −2 °C</text></g></g>
   </g>
   <rect x="334" y="185" width="149" height="73" rx="8" fill="#1a302d" stroke="url(#bar)" stroke-width="7"/>
   <text x="408" y="213" font-size="19" fill="#ffde98">Review</text><text data-day x="408" y="243" font-size="26" fill="#fff7c9">Day 2</text>
   <path d="M32 206H301V271H32Z" fill="#103337" stroke="url(#bar)" stroke-width="6"/>
   <text x="166" y="232" fill="#fff1c1" font-size="19">Review in 2 working days</text>
   <rect x="41" y="240" width="251" height="23" rx="10" fill="url(#lip)"/>
   <path d="M52 251H280" stroke="#15141b" stroke-width="11" stroke-linecap="round"/>
 </g>`;
}

export function submission(small: boolean) {
  const end = small ? [118, 180] : [175, 267];
  return `<path data-route="post" d="M${small ? '-106 449 Q80 496 112 427' : '-165 386 Q66 491 172 393'}L${end[0]} ${end[1]}" fill="none"/>
   <clipPath id="entry"><path d="M0 ${end[1]}H1080V534H0Z"/></clipPath>
   <g clip-path="url(#entry)"><g data-mail visibility="hidden"><g transform="scale(${small ? 0.66 : 1})">
     <path d="M-111-129H111V0H-111Z" fill="url(#stock)" stroke="#542812" stroke-width="4"/>
     <path d="M-111-129H111V0H-111Z" fill="url(#fibres)"/>
     <path d="M-111-129H111V-94H-111Z" fill="#144436"/>
     <g font-size="21" fill="#331a12"><text y="-104" fill="#fffbd6">Heated van</text>
       <text y="-68">3 example orders</text><text y="-41">Compatibility test</text><text y="-12">Trade + Mira</text></g>
   </g></g></g>`;
}
