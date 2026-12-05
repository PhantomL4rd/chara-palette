import Color from 'colorjs.io'
import type { Oklch } from './types'

export function toHex(oklch: Oklch): string {
  const color = new Color('oklch', [oklch.l, oklch.c, oklch.h])
  return color.to('srgb').toString({ format: 'hex' }).toUpperCase()
}

export function fromHex(hex: string): Oklch {
  const color = new Color(hex).to('oklch')
  const [l, c, h] = color.coords
  return {
    l: l ?? 0,
    c: c ?? 0,
    h: h == null || Number.isNaN(h) ? 0 : h,
  }
}

export function isInSrgb(oklch: Oklch): boolean {
  const color = new Color('oklch', [oklch.l, oklch.c, oklch.h])
  return color.inGamut('srgb')
}

export function clampToSrgb(oklch: Oklch): Oklch {
  if (isInSrgb(oklch)) return oklch
  let lo = 0
  let hi = oklch.c
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2
    if (isInSrgb({ l: oklch.l, c: mid, h: oklch.h })) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return { l: oklch.l, c: lo, h: oklch.h }
}

export function maxChromaForLh(l: number, h: number): number {
  let lo = 0
  let hi = 0.4
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2
    if (isInSrgb({ l, c: mid, h })) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return lo
}

export function hexToHsb(hex: string): [number, number, number] {
  const [h, s, b] = new Color(hex).to('hsv').coords
  return [Math.round(h || 0) % 360, Math.round(s ?? 0), Math.round(b ?? 0)]
}
