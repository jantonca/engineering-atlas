import { canopy } from './stations';
import { shadow, tray } from './objects';

export function wifi(small: boolean) {
  return `<g transform="${small ? 'translate(346 48) scale(.67)' : 'translate(962 104)'}">
    <path d="M-9 0H9V340H-9Z" fill="url(#bar)" stroke="#482a24" stroke-width="3"/>
    <path d="M-41 0L-26-44H25L41 0V31H-41Z" fill="#152733" stroke="url(#cast)" stroke-width="6"/>
    <path d="M-26 38H26V68H-26Z" fill="#152733"/>
    <text y="60" fill="#fff6cd" font-size="19">Wi-Fi</text>
    <path d="M-27-18Q0-40 27-18M-17-7Q0-22 17-7M-9 4Q0-4 9 4" stroke="#647583" fill="none" stroke-width="6"/>
    <circle cy="15" r="5" fill="#627583"/>
    <g data-signal opacity="0">
      <circle r="80" fill="url(#glow)"/>
      <path d="M-27-18Q0-40 27-18M-17-7Q0-22 17-7M-9 4Q0-4 9 4" stroke="#fff3a1" fill="none" stroke-width="6"/>
      <circle cy="15" r="5" fill="#fffbc7"/>
    </g>
    <path data-cut d="M-26 21L28-31" stroke="#ff8161" stroke-linecap="round" stroke-width="8"/>
  </g>`;
}

export function kiosk(small: boolean) {
  return `${small ? canopy(207, 132, 145, 225) : canopy(517, 108, 251, 358)}
   <g transform="${small ? 'translate(281 148) scale(.68)' : 'translate(641 145)'}">
    ${shadow(0, 308, 141, 24)}
    <path d="M-86 293L-52 276H99L76 296v12H-86Z" fill="url(#zinc)" stroke="#193039" stroke-width="4"/>
    <path d="M-62 289V92H65V289Z" fill="url(#verdigris)" stroke="#112835" stroke-width="5"/>
    <path d="M65 289l20-17V90L65 103" fill="#162835"/>
    <path d="M-40 237H46M-40 248H46M-40 259H46M-40 270H46" stroke="#09171b" stroke-width="5"/>
    <path d="M-85 0L-68-13H105L86 2" fill="url(#zinc)"/>
    <path d="M86 2L105-13V164L86 184" fill="#173746"/>
    <path d="M94 41V135" stroke="#638488" stroke-width="4" stroke-dasharray="3 3"/>
    <rect x="-91" width="180" height="190" rx="15" fill="url(#zinc)" stroke="#192636" stroke-width="4"/>
    <rect x="-89" y="2" width="176" height="183" rx="13" fill="url(#fleck)" stroke="#d9f0f3" stroke-width="3"/>
    <rect x="-79" y="12" width="156" height="132" rx="8" fill="#0e252c" stroke="#08151f" stroke-width="4"/>
    <path d="M-72 21H39L-72 60Z" fill="#8ffff8" opacity=".14"/>
    <text y="41" fill="#a8e6d6" font-size="20">Kiosk</text>
    <g data-ready visibility="hidden"><use href="#sprig" transform="translate(0 100) scale(.95)"/>
      <path d="M-43 118H43" stroke="#ffdc8a" stroke-width="24" stroke-linecap="round"/>
      <text y="125" fill="#342019" font-size="20">Order</text></g>
    <g data-wait visibility="hidden" fill="#ffd592" font-size="20">
      <text y="74">Waiting for</text><text y="98">calendar…</text>
      <path data-spinner d="M-12 121a12 12 0 1 1 12 12" fill="none" stroke="#ffd076" stroke-width="5"/>
    </g>
    <g data-sold visibility="hidden"><path d="M-20 67L-6 83 23 54" stroke="#91ecc1" fill="none" stroke-width="8"/>
      <text y="111" font-size="21" fill="#c3f8d7">Sale saved</text></g>
    <g data-flag fill="#ffdf95" font-size="20">
      <path d="M-21 82V51l41 9-41 11" fill="#ec8754" stroke="#ffc46c" stroke-width="3"/>
      <text y="105">Flag for</text><text y="127">dispatch</text></g>
    <path d="M-63 166H61" stroke="url(#lip)" stroke-width="24" stroke-linecap="round"/>
    <path d="M-60 166H58" stroke="#161820" stroke-width="10" stroke-linecap="round"/>
    <circle cx="-69" cy="166" r="3" fill="#ffef92"/>
   </g>`;
}

export function customer(i: number) {
  const coat = ['#3a786a', '#a34932', '#2d536e', '#9d6834'][i];
  return `${shadow(0, 0, 55, 10)}
    <path d="M-12-67L-14-5H-30M15-58L20-5H8" stroke="#162532" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M-24-94Q-8-124 20-100L32-35H-26Z" fill="${coat}" stroke="#112131" stroke-width="3"/>
    <path d="M-19-91L-19-44M20-89L24-60" stroke="#ffecc4" opacity=".45" stroke-width="3"/>
    <path d="M-22-127Q-24-100-1-102L13-119V-135Z" fill="${i % 2 ? '#b66645' : '#f1ae76'}"/>
    <path d="M-24-123Q-24-152 9-145Q25-139 19-113Z" fill="${coat}" stroke="#122438" stroke-width="3"/>
    <path d="M-25-96Q-6-86 15-95" stroke="#f9cb70" stroke-width="8"/>
    <circle cx="-16" cy="-114" r="2.5" fill="#281b20"/>
    <path d="M7-87L-10-66-44-78" stroke="${coat}" stroke-width="17" fill="none"/>
    <circle cx="-44" cy="-78" r="8" fill="#eabb73"/>
    ${!i ? `<g transform="translate(-51 -84)">${tray(76, false)}</g>` : ''}`;
}

export function tin(small: boolean) {
  return `<g transform="${small ? 'translate(211 300) scale(.63)' : 'translate(543 367) scale(.85)'}">
    <g data-tin>
      <path d="M39 7H120V73H41M-60 69H98V87H-60Z" fill="url(#zinc)" stroke="#203543" stroke-width="4"/>
      <circle cx="83" cy="56" r="6" fill="url(#cast)"/>
      ${shadow(1, 72, 83, 19)}
      <path d="M-56-3H56V55Q56 82 0 82T-56 55Z" fill="url(#zinc)" stroke="#122834" stroke-width="3"/>
      <path d="M-56-3H56V55Q56 82 0 82T-56 55Z" fill="url(#fleck)"/>
      <path d="M-56 35Q0 59 56 35" stroke="#273e44" stroke-width="12" fill="none"/>
      <rect x="-15" y="31" width="30" height="35" rx="6" fill="url(#bar)" stroke="#4e3420" stroke-width="3"/>
      <path d="M0 44v10" stroke="#301e11" stroke-width="6" stroke-linecap="round"/>
      <g data-lid>
        <path d="M-62-9H62V8Q0 42-62 8Z" fill="url(#bar)" stroke="#7f4c26" stroke-width="3"/>
        <ellipse cy="-9" rx="63" ry="24" fill="url(#cast)" stroke="#ffefa6" stroke-width="3"/>
        <ellipse cy="-9" rx="51" ry="18" fill="#ffdc89" stroke="#84451c" stroke-width="2"/>
        <text data-version class="code" y="-1" font-size="25" fill="#241511">v15</text>
      </g><circle cx="57" cy="-8" r="8" fill="url(#cast)" stroke="#673519" stroke-width="3"/>
    </g>
  </g>`;
}

export function capsule(version: number, supplier = false) {
  return `<g ${supplier ? 'data-publish' : 'data-capsule'} visibility="hidden">
  <rect x="-29" y="-16" width="58" height="32" rx="15" fill="url(#lip)" stroke="#482716" stroke-width="2"/>
  <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#0e4142"/>
  <text font-size="16" class="code" y="6" fill="#fff6cc">v${version}</text>
 </g>`;
}
