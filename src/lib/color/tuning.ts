import { maxChromaForLh } from './oklch'
import type { Oklch } from './types'

export function hueOffset(anchor: number, hue: number) {
  return ((hue - anchor + 540) % 360) - 180
}

export function tuningBounds(anchor: Oklch, value: Oklch) {
  const maxC = Math.min(anchor.c + 0.025, maxChromaForLh(value.l, value.h))
  return {
    minL: Math.max(0, anchor.l - 0.05),
    maxL: Math.min(1, anchor.l + 0.05),
    minC: Math.min(maxC, Math.max(0, anchor.c - 0.025)),
    maxC,
    hueRadius: 15,
  }
}
