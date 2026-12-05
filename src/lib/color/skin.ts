import { fromHex } from './oklch'
import type { Oklch, SkinUndertone } from './types'

const ANCHORS: Record<SkinUndertone, { light: Oklch; dark: Oklch }> = {
  黄み: { light: { l: 0.9, c: 0.045, h: 78 }, dark: { l: 0.38, c: 0.07, h: 68 } },
  ニュートラル: { light: { l: 0.9, c: 0.04, h: 60 }, dark: { l: 0.38, c: 0.06, h: 55 } },
  赤み: { light: { l: 0.9, c: 0.055, h: 40 }, dark: { l: 0.38, c: 0.08, h: 38 } },
  青み: { light: { l: 0.9, c: 0.035, h: 25 }, dark: { l: 0.42, c: 0.045, h: 40 } },
}

export const SKIN_L_MIN = 0.35
export const SKIN_L_MAX = 0.95

export const SKIN_PRESETS = [
  { l: 0.9, label: '明るい' },
  { l: 0.8, label: '標準' },
  { l: 0.7, label: '健康的' },
  { l: 0.55, label: '日焼け' },
  { l: 0.38, label: '焦げ' },
] as const

export type SkinInput = {
  lightness: number
  undertone: SkinUndertone
}

export function skinToOklch({ lightness, undertone }: SkinInput): Oklch {
  const { light, dark } = ANCHORS[undertone]
  const range = light.l - dark.l
  const t = Math.max(0, Math.min(1, (lightness - dark.l) / range))
  return {
    l: lightness,
    c: dark.c + (light.c - dark.c) * t,
    h: dark.h + (light.h - dark.h) * t,
  }
}

export function parseSkinHex(value: string): Oklch | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim())
  return match ? fromHex('#' + match[1]) : null
}
