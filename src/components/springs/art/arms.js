// The elbow opens out first. The cuff trails the elbow, then the palm turns up.
export function shrug(t){
  const x=86-161*t, y=143-112*t
  const e=-23-21*t,b=107-12*t
  return `<path fill="url(#white-fold)" data-pile="fff3d4 aba4b9" data-nap="true"
   d="M-8 -26Q-42 -25 -46 32L${e-24} ${b-5}Q${e-18} ${b+34} ${e+18} ${b+25}
     Q${e+53} ${b+17} 34 37Q37 -20 -8 -26Z"/>
  <path fill="#8584a3" d="M-43 36Q-21 63 9 49L-3 44L32 28L14 55L${e+17} ${b+12}L${e-17} ${b}Z"/>
  <path fill="#fff4d4" d="M-44 30Q-34 -64 22 -16L37 16Q-5 -48 -44 30"/>
  <g transform="translate(${e} ${b}) rotate(${Math.atan2(y-b,x-e)*180/Math.PI})">
    <path fill="url(#white-fold)" data-pile="fff8ed c4bacc" data-nap="true" d="M-8 -26Q-37 0 -9 25L${Math.hypot(x-e,y-b)} 30v-58Z"/>
    <path fill="#9e97b0" d="M-12 13Q14 16 38 7L24 26L-4 24Z"/>
  </g>
  <g transform="translate(${x} ${y}) rotate(${30-9*t})">
  <path fill="url(#white-fold)" data-pile="fff8ed c4bacc" data-nap="true" d="M-28 -22Q-3 -34 24 -20L23 27Q0 35 -28 29Z"/>
  <path fill="#fff7df" d="M-28 -24Q-4 -34 24 -22L24 -12Q-9 -25 -28 -15Z"/>
  ${Math.abs(t-.5)<.2?`
    <g transform="translate(${38*(.5-t)} 2) rotate(${100*(t-.5)-25})">
      <path fill="url(#skin)" d="M-19 6L-22 -2Q-27 -17 -16 -20L-7 -24Q-3 -29 3 -24L10 -25Q22 -24 20 -10Q19 19 5 22L-9 19Z"/>
      <path fill="#ffda96" d="M-22 -12Q-22 -23 -14 -19Q-11 -26 -5 -22Q4 -29 13 -24L19 -17L8 -20L-8 -16Z"/>
      <path fill="#b74e4b" d="M-18 0Q0 -6 15 6Q6 21 -5 18L-15 14Z"/>
      <path fill="none" stroke="#bb5a4a" stroke-width="2" d="M-14 -17L-8 -10M-4 -19L-1 -13M6 -21L5 -12"/>
    </g>`:`
  <g transform="translate(${16-33*t} 3) scale(${1-2*t} 1)">
  <path fill="url(#skin)" d="M-13 -8L12 -11L26 -20Q37 -23 33 -16L28 -10Q46 -7 66 -19Q72 -20 67 -12Q79 -21 74 -10L65 -1Q43 19 19 15L-12 16Z"/>
  <path fill="#bb594c" d="M-8 0L19 -2L36 1L27 8L49 11L32 16L-7 16Z"/>
  <path fill="#ffe5b1" d="M11 -10L25 -20Q39 -23 33 -17L28 -17L19 -9ZM29 -10Q43 -7 65 -19L66 -15L59 -10L35 -7Z"/>
  <path stroke="#ab4b41" stroke-width="1.7" d="M62 -7L71 -13M66 -5L70 -8"/>
  </g>`}</g>`
}
