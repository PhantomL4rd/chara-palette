import type { Oklch, SkinImpression, SkinInput, SkinUndertone } from './types'

const IMPRESSION_L: Record<SkinImpression, number> = {
  明るい: 0.9,
  標準: 0.8,
  健康的: 0.7,
  日焼け: 0.55,
  焦げ: 0.38,
}

const UNDERTONE_HUE: Record<SkinUndertone, number> = {
  黄み: 75,
  ニュートラル: 55,
  赤み: 35,
  青み: 22,
}

const UNDERTONE_BASE_C: Record<SkinUndertone, number> = {
  黄み: 0.06,
  ニュートラル: 0.05,
  赤み: 0.08,
  青み: 0.05,
}

const CLAMP_TABLE: Record<SkinImpression, Record<SkinUndertone, Partial<Oklch>>> = {
  明るい: {
    黄み: { c: 0.045 },
    ニュートラル: { c: 0.04 },
    赤み: { c: 0.055 },
    青み: { c: 0.035, h: 25 },
  },
  標準: {
    黄み: { c: 0.06 },
    ニュートラル: { c: 0.055 },
    赤み: { c: 0.075 },
    青み: { c: 0.045, h: 25 },
  },
  健康的: {
    黄み: { c: 0.075 },
    ニュートラル: { c: 0.065 },
    赤み: { c: 0.09 },
    青み: { c: 0.05, h: 28 },
  },
  日焼け: {
    黄み: { c: 0.08, l: 0.55 },
    ニュートラル: { c: 0.07, l: 0.55 },
    赤み: { c: 0.095, l: 0.55 },
    青み: { c: 0.055, h: 32, l: 0.58 },
  },
  焦げ: {
    黄み: { c: 0.065, l: 0.38, h: 68 },
    ニュートラル: { c: 0.055, l: 0.38, h: 55 },
    赤み: { c: 0.075, l: 0.38, h: 38 },
    青み: { c: 0.04, h: 40, l: 0.42 },
  },
}

export function skinToOklch({ impression, undertone }: SkinInput): Oklch {
  const base: Oklch = {
    l: IMPRESSION_L[impression],
    c: UNDERTONE_BASE_C[undertone],
    h: UNDERTONE_HUE[undertone],
  }
  const override = CLAMP_TABLE[impression][undertone]
  return { ...base, ...override }
}
