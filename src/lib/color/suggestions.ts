import { clampToSrgb } from './oklch'
import type { EyeStyle, HairImpression, Oklch } from './types'

const radians = Math.PI / 180

const brownHue = 55
const spectrumHues = [24, 62, 94, 125, 155, 185, 215, 248, 278, 308, 338]

function labAxes(color: Oklch) {
  return [color.c * Math.cos(color.h * radians), color.c * Math.sin(color.h * radians)]
}

export function skinNeutrals(skin: Oklch): Oklch[] {
  const c = Math.min(0.024, skin.c * 0.24)
  const white = 0.91 + skin.l * 0.06
  const black = 0.15 + skin.l * 0.1
  return Array.from({ length: 6 }, (_, i) => {
    const l = white + (black - white) * (i / 5)
    return clampToSrgb({ l, c, h: skin.h })
  })
}

export function skinSuggestions(
  part: 'hair' | 'eye',
  skin: Oklch,
  impression: HairImpression,
  eyes: Oklch[] = [],
): Oklch[] {
  const [skinA, skinB] = labAxes(skin)
  let aTint = skinA * 0.12
  let bTint = skinB * 0.12
  for (const eye of part === 'hair' ? eyes : []) {
    const [a, b] = labAxes(eye)
    aTint += (a * 0.05) / eyes.length
    bTint += (b * 0.05) / eyes.length
  }
  const chroma = {
    くすみ: 0.052,
    ナチュラル: 0.092,
    鮮やか: 0.205,
    パステル: 0.065,
    ディープ: 0.13,
  }[impression]
  const tintChroma = Math.hypot(aTint, bTint)
  return [brownHue, ...spectrumHues].map((hue, i) => {
    const angle = hue * radians
    const brown = i === 0
    const c = brown ? Math.min(chroma, 0.105) : chroma
    // 色みの加算を基準彩度の16%以内に抑え、低彩度の枠でも隣の色系統に移らないようにする。
    const tintScale = tintChroma > 0 ? Math.min(1, (c * 0.16) / tintChroma) : 0
    const a = c * Math.cos(angle) + aTint * tintScale
    const b = c * Math.sin(angle) + bTint * tintScale
    const tone = ((i * 5) % 12) / 11
    let baseLightness = brown ? 0.39 : part === 'hair' ? 0.34 + tone * 0.39 : 0.365 + tone * 0.32
    if (impression === 'パステル') baseLightness = 0.88 + tone * 0.04
    if (impression === 'ディープ') baseLightness = 0.28 + tone * 0.12
    return clampToSrgb({
      l: baseLightness * 0.82 + skin.l * 0.18,
      c: Math.hypot(a, b),
      h: (Math.atan2(b, a) / radians + 360) % 360,
    })
  })
}

export const eyeImpressions = {
  自然: 'ナチュラル',
  くすみ: 'くすみ',
  華やか: '鮮やか',
  ファンタジー: 'パステル',
  ディープ: 'ディープ',
} as const satisfies Record<EyeStyle, HairImpression>

export function effectiveHairTheme(
  style: EyeStyle,
  override: HairImpression | null,
): HairImpression {
  return override ?? eyeImpressions[style]
}

export function eyeSuggestions(skin: Oklch, style: EyeStyle): Oklch[] {
  return skinSuggestions('eye', skin, eyeImpressions[style])
}
