import { repeat } from './materials';
import { crystalEdge, pin, shadow } from './objects';

function health() {
  return `<g transform="translate(133 154)">
   <circle r="75" fill="#341c15" stroke="url(#bar)" stroke-width="10"/>
   <circle r="64" fill="url(#stock)" stroke="#ffe7a8" stroke-width="4"/>
   <path d="M-51 0A51 51 0 0 1-22-45" stroke="#af321e" stroke-width="13" fill="none"/>
   <path d="M22-45A51 51 0 0 1 51 0" stroke="#1a6656" stroke-width="13" fill="none"/>
   ${repeat(15, (i) => `<path d="M0-60v${i % 2 ? 7 : 13}" stroke="#3d2819" stroke-width="2" transform="rotate(${(i - 7) * 12})"/>`)}
   <g data-needle transform="rotate(58)">
     <path d="M-6 8L0-55 6 8Z" fill="#2a1816" stroke="#651f15" stroke-width="2"/>
   </g>
   <circle r="10" stroke="#422117" stroke-width="3" fill="url(#cast)"/>
   <text data-minutes y="35" fill="#361e10" font-size="25">0 min</text>
 </g>`;
}

function onCall() {
  return `<g transform="translate(277 107)">
   <path d="M-55 -22H0V0M-53 12L-20-22" fill="none" stroke="#242624" stroke-width="10"/>
   <path d="M-54 -25H0" stroke="url(#lip)" stroke-width="4"/>
   <path d="M-43 0H45L21-18H-23Z" fill="url(#zinc)" stroke="#1d3338" stroke-width="3"/>
   <g data-alarm>
    <circle cy="84" r="15" fill="url(#cast)" stroke="#41291b" stroke-width="4"/>
    <path d="M-48 75Q-34 58-33 34A33 33 0 0 1 33 34Q34 61 48 75Z" fill="url(#bar)" stroke="#593114" stroke-width="4"/>
    <path d="M-35 56Q0 61 35 56M-32 27Q0 32 32 27" fill="none" stroke="#8f4516" stroke-width="3"/>
    <ellipse cy="74" rx="52" ry="9" fill="url(#lip)" stroke="#643015" stroke-width="2"/>
   </g>
   <path data-ring visibility="hidden" d="M-48 12Q-65 34-49 53M-56 2Q-80 34-62 58M48 12Q65 34 49 53M56 2Q80 34 62 58" stroke="#ffe69c" stroke-width="4" fill="none"/>
   <g transform="translate(0 111)">
     <circle r="21" fill="#251811" stroke="url(#cast)" stroke-width="5"/>
     <g data-oncall opacity="0"><circle r="68" fill="url(#glow)"/><circle r="17" fill="#ffed63"/></g>
     <path d="M-6-17Q-10 0-6 17M6-17Q10 0 6 17M-18 0H18" fill="none" stroke="#833913" stroke-width="2"/>
   </g>
 </g>`;
}

function daybook() {
  return `<g transform="translate(271 291)">
  ${[2, 1, 0]
    .map(
      (i) => `<g data-page ${i < 2 ? 'visibility="hidden"' : ''}>
   <path d="M-42-41H41V43H-42Z" fill="#46281c" transform="translate(4 4)"/>
   <path d="M-42-41H41V43H-42Z" fill="#fff0cb" stroke="#652e19" stroke-width="2"/>
   <path d="M-42-41H41V-9H-42Z" fill="#903822"/>
   <text y="-16" fill="#ffedc0" font-size="20">Day</text>
   <text y="29" font-size="41" fill="#421c12">${i}</text>
  </g>`,
    )
    .join('')}
  <path d="M-33-49V-33M32-49V-33" stroke="url(#bar)" stroke-width="7"/>
 </g>`;
}

export function growerHut(small: boolean) {
  return `<g transform="${small ? 'translate(17 -6) scale(.65)' : 'translate(4 11)'}">
  ${shadow(254, 344, 325, 32)}
  <path d="M18 70H504V342H18Z" fill="url(#wash)" stroke="#351b13" stroke-width="6"/>
  <path d="M504 70L533 44V310L504 345Z" fill="#34201e"/>
  <path d="M12 69L141 5L278 69Z" fill="url(#wash)" stroke="#4c2e22" stroke-width="7"/>
  <path d="M141 5H471L539 47L505 74H276Z" fill="var(--slate)" stroke="#1a2930" stroke-width="5"/>
  <path d="${repeat(8, (i) => `M${156 + i * 39} 9l${120 - i * 10} 55`)}" stroke="var(--steel)" stroke-width="4"/>
  <path d="M3 80L141 8L278 70H516L539 48M141 8H475L539 48" fill="none" stroke="var(--ice)" stroke-linejoin="round" stroke-width="10"/>
  ${crystalEdge(273, 72, 230, 18)}
  <circle cx="141" cy="45" r="18" fill="url(#pane)" stroke="var(--iron)" stroke-width="4"/>
  <path d="M141 29V62M125 45H158" stroke="var(--iron)" stroke-width="4"/>
  <path d="M30 340V82H226V342" fill="#123b39" stroke="#271718" stroke-width="8"/>
  <path d="M41 335V91H216V336M47 205V326H204V205" fill="none" stroke="#428173" stroke-width="5"/>
  <path d="M18 343H504M26 342L2 363H229L249 342" stroke="url(#zinc)" stroke-width="12"/>
  <path d="M32 102h50l-11 11H32M31 310h44l-15 11H31" fill="#27211d"/>
  <circle cx="198" cy="311" r="12" stroke="#462714" stroke-width="3" fill="url(#cast)"/>
  <path d="M361 173V96Q422 68 481 96V173Z" fill="url(#pane)" stroke="var(--iron)" stroke-width="8"/>
  <path d="M360 128H482M400 89V169M442 89V169" fill="none" stroke="var(--iron)" stroke-width="5"/>
  <path d="M350 171H491" stroke="url(#zinc)" stroke-width="13"/>
  ${health()}${onCall()}${daybook()}
  <g transform="translate(406 258) rotate(2)">
    <path d="M-87-72H89V80H-87Z" fill="#412317"/>
    <path d="M-90-74H86V57L66 74H-90Z" fill="url(#stock)" stroke="#632c1d" stroke-width="3"/>
    <path d="M-90-74H86V57L66 74H-90Z" fill="url(#fibres)"/>
    ${pin(-6, -66)}
    <text y="-35" font-size="22" fill="#371914">Feed cases</text>
    <path d="M-71-24H71" stroke="#743b21" stroke-dasharray="6 3" stroke-width="2"/>
    <text y="0" font-size="21" fill="#371914">Courier</text>
    <text y="26" font-size="21" fill="#371914">Kiosk delivery</text>
    <clipPath id="new-case"><rect data-ink x="-85" y="30" width="170" height="35"/></clipPath>
    <text clip-path="url(#new-case)" y="54" font-size="19" fill="#0f4638">Heated van ≥ −2 °C</text>
    <path data-quill visibility="hidden" d="M0 0L7-19 72-84 85-71 19-6Z" fill="url(#cast)" stroke="#4f2011" stroke-width="3"/>
  </g>
  <g transform="translate(130 258)">
    <path d="M-107-29L-92-40H92L107-29V27L93 36H-94L-107 27Z" fill="url(#lip)" stroke="#452316" stroke-width="4"/>
    <path d="M-89 0H89" stroke="#1b1415" stroke-linecap="round" stroke-width="14"/>
    <g fill="#2e170b" font-size="19"><text y="-14">Reviewed in</text><text y="27">2 working days</text></g>
    <circle cx="-98" r="4" fill="#643e1d"/><circle cx="98" r="4" fill="#643e1d"/>
  </g>
 </g>`;
}

export function submission(small: boolean) {
  const end = small ? [101.5, 161.7] : [134, 269];
  const paper = 'M-136-129H136V0H-136Z';
  return `<path data-route="post" d="M${small ? '126 409Q102 381 102 292' : '682 343C516 495 192 469 134 395'}L${end[0]} ${end[1]}" fill="none"/>
   <clipPath id="entry"><path d="M0 ${end[1]}H1080V534H0Z"/></clipPath>
   <g clip-path="url(#entry)"><g data-mail visibility="hidden"><g transform="scale(${small ? 0.555 : 0.815})">
     <path d="${paper}" fill="url(#stock)" stroke="#542812" stroke-width="4"/>
     <path d="${paper}" fill="url(#fibres)"/>
     <path d="M-136-129H136V-94H-136Z" fill="#144436"/>
     <g font-size="23" fill="#331a12"><text y="-104" fill="#fffbd6">Heated van</text>
       <text y="-68">3 example orders</text><text y="-41">Compatibility test</text><text y="-12">Trade + Mira</text></g>
   </g></g></g>`;
}
