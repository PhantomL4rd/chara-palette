import { clampToSrgb } from './oklch'
import type { EyeRelation, Oklch } from './types'

export function eyeCandidates(hair: Oklch, relation: EyeRelation): Oklch[] {
  if (relation === '髪と同じ') {
    const ls = [0.35, 0.5, 0.65, 0.8]
    const cs = [Math.max(hair.c - 0.03, 0.03), hair.c + 0.04, hair.c + 0.12]
    return ls.flatMap((l) => cs.map((c) => clampToSrgb({ l, c: Math.min(c, 0.3), h: hair.h })))
  }

  if (relation === '少し鮮やか') {
    const c = Math.min(hair.c + 0.06, 0.22)
    const l = 0.55
    return Array.from({ length: 12 }, (_, i) => clampToSrgb({ l, c, h: i * 30 }))
  }

  const l = 0.55
  const c = 0.25
  const startHue = (hair.h + 180) % 360
  return Array.from({ length: 12 }, (_, i) => clampToSrgb({ l, c, h: (startHue + i * 30) % 360 }))
}
