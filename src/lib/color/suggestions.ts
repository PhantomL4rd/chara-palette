import { clampToSrgb } from './oklch'
import type { EyeStyle, HairImpression, Oklch } from './types'

const radians = Math.PI / 180

function labAxes(color: Oklch) {
  return [color.c * Math.cos(color.h * radians), color.c * Math.sin(color.h * radians)]
}

export function skinSuggestions(
  part: 'hair' | 'eye',
  skin: Oklch,
  impression: HairImpression,
  eyes: Oklch[] = [],
): Oklch[] {
  const [skinA, skinB] = labAxes(skin)
  let aTint = skinA * 0.22
  let bTint = skinB * 0.22
  for (const eye of eyes) {
    const [a, b] = labAxes(eye)
    aTint += (a * 0.08) / eyes.length
    bTint += (b * 0.08) / eyes.length
  }
  const chroma = {
    くすみ: 0.052,
    ナチュラル: 0.092,
    鮮やか: 0.205,
    パステル: 0.065,
    ディープ: 0.13,
  }[impression]
  const startHue = 55 + (skin.h - 55) * 0.32
  return Array.from({ length: 12 }, (_, i) => {
    const angle = (startHue + i * 30) * radians
    const brown = i === 0
    const c = brown ? Math.min(chroma, 0.105) : chroma
    const a = c * Math.cos(angle) + aTint
    const b = c * Math.sin(angle) + bTint
    const tone = ((i * 5) % 12) / 11
    let baseLightness = brown ? 0.39 : part === 'hair' ? 0.28 + tone * 0.51 : 0.33 + tone * 0.39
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
