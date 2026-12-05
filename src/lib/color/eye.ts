import { clampToSrgb } from './oklch'
import type { EyeStyle, Oklch } from './types'

const MUTED: Oklch[] = [
  { l: 0.45, c: 0.03, h: 240 },
  { l: 0.55, c: 0.04, h: 220 },
  { l: 0.5, c: 0.04, h: 195 },
  { l: 0.5, c: 0.05, h: 160 },
  { l: 0.55, c: 0.05, h: 130 },
  { l: 0.55, c: 0.04, h: 100 },
  { l: 0.5, c: 0.05, h: 70 },
  { l: 0.45, c: 0.05, h: 40 },
  { l: 0.5, c: 0.05, h: 20 },
  { l: 0.5, c: 0.05, h: 340 },
  { l: 0.55, c: 0.05, h: 300 },
  { l: 0.5, c: 0.05, h: 270 },
]

const NATURAL: Oklch[] = [
  { l: 0.28, c: 0.05, h: 55 },
  { l: 0.4, c: 0.07, h: 58 },
  { l: 0.5, c: 0.09, h: 65 },
  { l: 0.55, c: 0.09, h: 80 },
  { l: 0.4, c: 0.07, h: 130 },
  { l: 0.5, c: 0.08, h: 145 },
  { l: 0.55, c: 0.08, h: 190 },
  { l: 0.5, c: 0.09, h: 230 },
  { l: 0.38, c: 0.08, h: 240 },
  { l: 0.65, c: 0.03, h: 240 },
  { l: 0.55, c: 0.02, h: 60 },
  { l: 0.35, c: 0.05, h: 25 },
]

const VIVID: Oklch[] = [
  { l: 0.5, c: 0.2, h: 30 },
  { l: 0.55, c: 0.18, h: 50 },
  { l: 0.55, c: 0.18, h: 90 },
  { l: 0.5, c: 0.2, h: 130 },
  { l: 0.55, c: 0.18, h: 175 },
  { l: 0.55, c: 0.2, h: 210 },
  { l: 0.5, c: 0.22, h: 245 },
  { l: 0.5, c: 0.2, h: 275 },
  { l: 0.55, c: 0.22, h: 310 },
  { l: 0.5, c: 0.22, h: 350 },
  { l: 0.5, c: 0.2, h: 15 },
  { l: 0.6, c: 0.15, h: 195 },
]

const FANTASY: Oklch[] = [
  { l: 0.55, c: 0.16, h: 20 },
  { l: 0.5, c: 0.18, h: 350 },
  { l: 0.55, c: 0.14, h: 320 },
  { l: 0.45, c: 0.18, h: 295 },
  { l: 0.65, c: 0.08, h: 275 },
  { l: 0.5, c: 0.14, h: 225 },
  { l: 0.65, c: 0.1, h: 205 },
  { l: 0.7, c: 0.04, h: 200 },
  { l: 0.6, c: 0.09, h: 160 },
  { l: 0.5, c: 0.12, h: 135 },
  { l: 0.65, c: 0.13, h: 85 },
  { l: 0.75, c: 0.02, h: 85 },
]

const PALETTES: Record<EyeStyle, Oklch[]> = {
  自然: NATURAL,
  くすみ: MUTED,
  華やか: VIVID,
  ファンタジー: FANTASY,
  ディープ: NATURAL.map((color) => ({ ...color, l: color.l * 0.7 })),
}

export function eyeCandidates(style: EyeStyle): Oklch[] {
  return PALETTES[style].map((c) => clampToSrgb(c))
}
