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
  const variants: Array<Pick<Oklch, 'l' | 'c'>> = [
    { l: 0.35, c: hair.c },
    { l: 0.45, c: hair.c },
    { l: 0.7, c: hair.c },
    { l: 0.8, c: hair.c * 0.7 },
    { l: hair.l, c: Math.min(hair.c + 0.08, 0.3) },
    { l: hair.l, c: Math.max(hair.c - 0.04, 0.02) },
  ]
  return variants.map((v) => clampToSrgb({ ...v, h: hair.h }))
}
