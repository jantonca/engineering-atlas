import type { Brush } from './batch.ts'
const { sin, cos } = Math
export function street(brush: Brush, t: number, hill: boolean) {
  const { sprite, opacity } = brush
  const drift = hill ? 44 : 66
  const pan = drift * Math.tanh((t - 7) / 8)
  if (hill) sprite('town', pan, -pan * 0.23)
  else sprite('town', pan, 0, 1.25, 0, 1)
  // Downstage, flecks on the paving move with the planted feet.
  for (let j = 0; j < 68; j++) {
    const w = hill ? 840 : 2080
    const x = ((j * 197.5 + (hill ? 66 : 109) * t) % w) - 40
    const y = (hill ? 1576 - 0.26 * x : 837) + ((j * 31) % 166)
    opacity(0.41)
    sprite('paper' + [0, 1, 0, 3][j % 4], x, y, 0.31 + 0.035 * (j % 5), j * 0.11, 0.09)
  }
  opacity(1)
  for (let j = 0; j < 3; j++) {
    const x = (hill ? 435 : 1150) + j * 87 + ((t * (hill ? 10 : 25)) % 1300)
    const y = (hill ? 310 : 116) + 26 * sin(j * 4 + t) + j * 20
    sprite('gull', x, y, 0.44 + 0.13 * j, -0.05, 0.42 + 0.22 * sin(t * 4 + j))
  }
  for (let j = 0; j < 29; j++) {
    const a = 84 * j
    const x = (hill ? 391 : 1310) + ((j * 29) % (hill ? 282 : 280)) + 12 * sin(t * 1.1 + a)
    const y = (hill ? 1116 : 723) + j * 1.06
    opacity(0.37 + 0.25 * sin(a + t * 4))
    sprite('sparkle', x, y, 0.14 + 0.07 * cos(t * 4 + a), 0, 0.83)
  }
  opacity(1)
}
export function confetti({ sprite, opacity }: Brush, t: number, hill: boolean) {
  for (let j = 0; j < 73; j++) {
    const w = hill ? 780 : 2000,
      h = hill ? 1640 : 1000
    const a = j * 23.89 + t * 2.2,
      y = ((j * 433 + t * (35 + 17 * (j % 4))) % (h + 80)) - 40
    const x = ((j * 743 + 31 * t) % (w + 100)) - 50 + 17 * sin(a * 0.7)
    // Keep the descender of “phone” clear, even on the wider hill view.
    if (hill ? y < 270 : y < 230 && x < 780) continue
    const s = ((j % 7) + 2) * 0.075
    opacity(0.57 + 0.24 * sin(j))
    sprite('paper' + (j % 4), x, y, s * cos(a), a, s)
  }
  opacity(1)
}
