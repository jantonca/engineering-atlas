import { repeat } from './materials';
import { pool } from './objects';
import { amber, blue, graphite, paper } from './palette';

export function book(small: boolean) {
  const s = small ? 1 : 1.33;
  return `<clipPath id="feed"><rect data-slot x="-180" y="-55" width="360" height="116"/></clipPath>
  <g data-book clip-path="url(#feed)" transform="translate(${small ? '190 475' : '540 80'}) scale(${s})" visibility="hidden">
    ${pool(0, 48, 208, 17)}
    <path d="M-170-42Q-90-59 0-39Q56-57 167-48L173 45Q77 36 0 54Q-84 40-172 51Z" fill="url(#enamel)" stroke="#0e2130" stroke-width="4"/>
    <path d="M-164-35L-8-35V48Q-84 34-164 44ZM8-35H164V38Q88 32 8 48Z" fill="var(--kraft)"/>
    <path d="M-161 36Q-80 26-7 42M6 42Q94 26 164 33" fill="none" stroke="#8d633b" stroke-width="3"/>
    <path d="M-163-40Q-85-54-5-37V36Q-85 20-163 32ZM5-37Q72-54 163-44V28Q92 21 5 36Z" fill="#fff4d7" stroke="#ddb783" stroke-width="2"/>
    ${repeat(5, (i) => `<rect x="-13" y="${-32 + i * 14}" width="26" height="7" rx="3" fill="url(#steel)" stroke="#182638"/>`)}
    ${[false, true]
      .map(
        (night) => `<g transform="translate(${night ? 89 : -89} -8)">
      <text y="-16" font-size="14" fill="#392a26">${night ? 'Night' : 'Day'} · ${night ? 'amber.300' : 'blue.600'}</text>
      <g ${night ? '' : 'data-swatch'}>
        <path d="M-55-9H57V34H-59V0Z" fill="#553e38" opacity=".33"/>
        <path d="M-54-10H58V30H-59V-4Z" fill="${night ? amber : blue}" ${night ? '' : 'data-blue'} stroke="#41435c" stroke-width="1.6"/>
        <path d="M-54-8H54L25-5H-52Z" fill="#fff" opacity=".71"/>
        <text class="code" ${night ? '' : 'data-hex'} y="15" font-size="16" fill="${night ? graphite : paper}">${night ? amber : blue}</text>
      </g>
    </g>`,
      )
      .join('')}
  </g>`;
}

function output(name: string, x: number) {
  return `<g transform="translate(${x} 0)">
    <path d="M-69-44H61L72-34V51H-69Z" fill="#283042"/>
    <path d="M-70-48H60L70-38V45H-70Z" fill="url(#edge)" stroke="#152339" stroke-width="2"/>
    <rect x="-69" y="-46" width="137" height="90" fill="url(#brush)"/>
    <path d="M-66 40V-44H54" fill="none" stroke="#fff" stroke-width="2"/>
    <rect x="-60" y="-40" width="120" height="75" fill="#f9f7e5" opacity=".74"/>
    <text y="-16" class="code" font-size="16" fill="#122134">${name}</text>
    <text y="5" font-size="16" fill="#132134">focus</text>
    <path d="M-48 19h44" stroke="${blue}" stroke-width="14"/>
    <path d="M4 19h44" stroke="${amber}" stroke-width="14"/>
    <path d="M-26 13v12m-6-6h12m-10-4 8 8m0-8-8 8" stroke="#fff" stroke-width="1.5"/>
    <path d="M25 13a6 6 0 1 0 6 9q-7 0-6-9" fill="#142334"/>
  </g>`;
}

export function press() {
  return `<g data-press visibility="hidden">
    ${pool(0, 351, 220, 30)}
    <path d="M-170 34L-158 15H161L177 33V336L163 357H-173Z" fill="url(#rubber)" stroke="#10172c" stroke-width="4"/>
    <rect x="-143" y="76" width="285" height="164" fill="#111627"/>
    ${[-1, 1]
      .map(
        (side) => `<g transform="translate(${side * 149} 0)">
      <rect x="-17" y="62" width="34" height="202" fill="url(#steel)"/>
      <path d="M-19 73H19V98H-19ZM-19 211H19V236H-19Z" fill="#0b494c" stroke="#142333" stroke-width="2"/>
      <path d="M-4 85v144" stroke="#fff" stroke-width="3"/>
    </g>`,
      )
      .join('')}
    <rect x="-172" y="218" width="345" height="115" fill="url(#enamel)" stroke="#18233f" stroke-width="3"/>
    <rect x="-164" y="240" width="328" height="81" fill="#071222" stroke="url(#edge)" stroke-width="5"/>
    <path d="M-172 229H170" stroke="url(#hazard)" stroke-width="14"/>
    <g data-die>
      <rect x="-44" y="18" width="88" height="101" fill="url(#steel)"/>
      <path d="M-128 114H128L135 144H-135Z" fill="url(#edge)" stroke="#0c1626" stroke-width="3"/>
      <path d="M-130 136H130" stroke="url(#hazard)" stroke-width="12"/>
      <path d="M-117 151H117" stroke="#070f18" stroke-width="12"/>
    </g>
    <rect x="-177" y="21" width="354" height="63" rx="7" fill="url(#enamel)" stroke="#19293a" stroke-width="4"/>
    <rect x="-171" y="29" width="342" height="51" rx="2" fill="#065452"/>
    <path d="M-167 24H167M-172 82H171" stroke="#b8eee8" stroke-width="3"/>
    <use href="#bolt" x="-156" y="52"/><use href="#bolt" x="156" y="52"/>
    <text y="62" font-size="23" fill="#fff9dd">Trim press</text>
    <clipPath id="mouth"><rect x="-161" y="244" width="322" height="112"/></clipPath><g clip-path="url(#mouth)"><g data-outputs>${output('tokens.css', -79)}${output('tokens.ts', 79)}</g></g>
  </g>`;
}

export function blueprint(small: boolean) {
  return `<g transform="translate(${small ? '190 475' : '540 76'}) scale(${small ? 1 : 1.57})">
    <g data-board>
      ${pool(0, 41, 182, 21)}
      <path d="M-167-46l7-5h326v91l-7 9h-325Z" fill="url(#edge)" stroke="#101624" stroke-width="2"/>
      <rect x="-166" y="-44" width="325" height="91" fill="#fffefa" stroke="#9eafba" stroke-width="3"/>
      <path d="M-147 22Q-127-35-83-33L134-36 152 15 84 28-137 32Z" fill="none" stroke="#212632" stroke-width="5"/>
      <path d="M-125-33l10 18M137-41l-8 19M-129 20l-5 18" stroke="#20212b" stroke-width="8"/>
      <rect x="-60" y="-27" width="115" height="46" fill="#15191F" data-draft stroke="#111a29" stroke-width="4"/>
      <rect x="-47" y="-18" width="88" height="28" fill="none" stroke="${amber}" stroke-width="5" data-ink/>
      <circle cx="92" cy="-4" r="19" stroke="#232635" fill="none" stroke-width="5"/>
      <path d="M-105-11h26M-108-3h28M-111 5h31M92-23v9" stroke="#212532" stroke-width="4"/>
      <circle data-pin cx="-47" cy="-4" r="8" fill="${amber}" stroke="#111a2c" stroke-width="3"/>
      <circle cx="-50" cy="-7" r="2.5" fill="#fff"/>
    </g>
  </g>`;
}
