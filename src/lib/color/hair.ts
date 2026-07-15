import { clampToSrgb } from './oklch'
import type { HairImpression, Oklch } from './types'

const THEME_C: Record<HairImpression, number> = {
  くすみ: 0.055,
  ナチュラル: 0.11,
  鮮やか: 0.2,
}

const THEME_L: Record<HairImpression, number> = {
  くすみ: 0.55,
  ナチュラル: 0.55,
  鮮やか: 0.55,
}

export function hairCandidates(theme: HairImpression): Oklch[] {
  const l = THEME_L[theme]
  const c = THEME_C[theme]
  return Array.from({ length: 12 }, (_, i) => clampToSrgb({ l, c, h: i * 30 }))
}

export function meshCandidates(hair: Oklch): Oklch[] {
  const normH = (dh: number) => (hair.h + dh + 360) % 360
  const variants: Oklch[] = [
    { l: 0.35, c: hair.c, h: hair.h },
    { l: 0.75, c: hair.c * 0.8, h: hair.h },
    { l: hair.l, c: Math.min(hair.c + 0.1, 0.28), h: hair.h },
    { l: hair.l, c: Math.min(hair.c + 0.05, 0.22), h: normH(30) },
    { l: hair.l, c: Math.min(hair.c + 0.05, 0.22), h: normH(-30) },
    { l: 0.55, c: 0.2, h: normH(60) },
    { l: 0.55, c: 0.2, h: normH(-60) },
    { l: 0.55, c: 0.22, h: normH(180) },
    { l: 0.7, c: 0.15, h: normH(180) },
    { l: 0.55, c: 0.2, h: normH(150) },
    { l: 0.85, c: 0.03, h: hair.h },
    { l: 0.25, c: 0.03, h: hair.h },
  ]
  return variants.map((v) => clampToSrgb(v))
}
