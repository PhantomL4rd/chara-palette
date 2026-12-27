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

export function tunedColor(anchor: Oklch, next: Oklch): Oklch {
  const { minC, maxC } = tuningBounds(anchor, next)
  return { ...next, c: Math.max(minC, Math.min(next.c, maxC)) }
}

export function tuningTracks(anchor: Oklch, value: Oklch) {
  const { minL, maxL, minC, maxC, hueRadius } = tuningBounds(anchor, value)
  const positions = [0, 0.25, 0.5, 0.75, 1]
  return {
    l: positions.map((t) => tunedColor(anchor, { ...value, l: minL + t * (maxL - minL) })),
    c: positions.map((t) => ({ ...value, c: minC + t * (maxC - minC) })),
    h: positions.map((t) =>
      tunedColor(anchor, { ...value, h: (anchor.h + (2 * t - 1) * hueRadius + 360) % 360 }),
    ),
  }
}
