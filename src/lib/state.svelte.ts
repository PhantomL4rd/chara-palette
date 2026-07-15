import {
  eyeCandidates,
  hairCandidates,
  meshCandidates,
  skinToOklch,
  lipCandidates,
  cheekCandidates,
  eyeshadowCandidates,
  facepaintCandidates,
  clampToSrgb,
} from './color'
import type { EyeStyle, HairImpression, LipFamily, Oklch, SkinUndertone } from './color/types'
import type { SavedState } from './storage'

export const SECTIONS = [
  { key: 'skin', label: '肌' },
  { key: 'hair', label: '髪' },
  { key: 'eye', label: '目' },
  { key: 'makeup', label: 'メイク' },
  { key: 'result', label: '完成' },
] as const

export type SectionKey = (typeof SECTIONS)[number]['key']

export const STEPS = [
  { key: 'skin-undertone', section: 'skin' as SectionKey },
  { key: 'skin-lightness', section: 'skin' as SectionKey },
  { key: 'hair-theme', section: 'hair' as SectionKey },
  { key: 'hair-color', section: 'hair' as SectionKey },
  { key: 'mesh-toggle', section: 'hair' as SectionKey },
  { key: 'mesh-color', section: 'hair' as SectionKey },
  { key: 'eye-style', section: 'eye' as SectionKey },
  { key: 'eye-left', section: 'eye' as SectionKey },
  { key: 'hetero-toggle', section: 'eye' as SectionKey },
  { key: 'eye-right', section: 'eye' as SectionKey },
  { key: 'lip-family', section: 'makeup' as SectionKey },
  { key: 'lip-color', section: 'makeup' as SectionKey },
  { key: 'cheek-color', section: 'makeup' as SectionKey },
  { key: 'eyeshadow-color', section: 'makeup' as SectionKey },
  { key: 'facepaint-color', section: 'makeup' as SectionKey },
  { key: 'result', section: 'result' as SectionKey },
] as const

export type StepKey = (typeof STEPS)[number]['key']

class PaletteStore {
  step: number = $state(0)

  skinLightness: number = $state(0.8)
  skinUndertone: SkinUndertone = $state('ニュートラル')

  hairTheme: HairImpression = $state('ナチュラル')
  hairPick: Oklch | null = $state(null)

  meshEnabled: boolean = $state(false)
  meshPick: Oklch | null = $state(null)

  eyeStyle: EyeStyle = $state('自然')
  eyeLeft: Oklch | null = $state(null)
  heterochromia: boolean = $state(false)
  eyeRight: Oklch | null = $state(null)

  lipFamily: LipFamily = $state('赤')
  lipPick: Oklch | null = $state(null)
  cheekPick: Oklch | null = $state(null)
  eyeshadowPick: Oklch | null = $state(null)
  facepaintPick: Oklch | null = $state(null)

  skin: Oklch = $derived(
    skinToOklch({ lightness: this.skinLightness, undertone: this.skinUndertone }),
  )
  hairChoices: Oklch[] = $derived(hairCandidates(this.hairTheme))
  meshChoices: Oklch[] = $derived(this.hairPick ? meshCandidates(this.hairPick) : [])
  eyeChoices: Oklch[] = $derived(eyeCandidates(this.eyeStyle))

  vividness: number = $derived.by(() => {
    const hair = { くすみ: 0.7, ナチュラル: 1.0, 鮮やか: 1.35 }[this.hairTheme]
    const eye = { くすみ: 0.65, 自然: 0.85, 華やか: 1.2, ファンタジー: 1.1 }[this.eyeStyle]
    return (hair + eye) / 2
  })

  lipChoices: Oklch[] = $derived(lipCandidates(this.skinUndertone, this.lipFamily, this.vividness))
  cheekChoices: Oklch[] = $derived(cheekCandidates(this.skinUndertone, this.vividness))
  eyeshadowChoices: Oklch[] = $derived(eyeshadowCandidates(this.skinUndertone, this.vividness))
  facepaintChoices: Oklch[] = $derived(facepaintCandidates(this.skinUndertone, this.vividness))

  setHair(color: Oklch) {
    this.hairPick = color
    this.meshPick = null
  }

  updateColor(
    field:
      | 'hairPick'
      | 'meshPick'
      | 'eyeLeft'
      | 'eyeRight'
      | 'lipPick'
      | 'cheekPick'
      | 'eyeshadowPick'
      | 'facepaintPick',
    color: Oklch,
  ) {
    this[field] = clampToSrgb(color)
  }

  shouldSkip(key: StepKey): boolean {
    if (key === 'mesh-color' && !this.meshEnabled) return true
    if (key === 'eye-right' && !this.heterochromia) return true
    return false
  }

  next() {
    let i = this.step + 1
    while (i < STEPS.length && this.shouldSkip(STEPS[i].key)) i++
    this.step = Math.min(i, STEPS.length - 1)
  }

  back() {
    let i = this.step - 1
    while (i > 0 && this.shouldSkip(STEPS[i].key)) i--
    this.step = Math.max(i, 0)
  }

  goto(index: number) {
    if (index < 0 || index >= STEPS.length) return
    if (this.shouldSkip(STEPS[index].key)) return
    this.step = index
  }

  gotoSection(sectionKey: SectionKey) {
    const idx = STEPS.findIndex((s) => s.section === sectionKey)
    if (idx >= 0) this.goto(idx)
  }

  snapshot(): SavedState {
    return {
      skinLightness: this.skinLightness,
      skinUndertone: this.skinUndertone,
      hairTheme: this.hairTheme,
      hairPick: this.hairPick,
      meshEnabled: this.meshEnabled,
      meshPick: this.meshPick,
      eyeStyle: this.eyeStyle,
      eyeLeft: this.eyeLeft,
      heterochromia: this.heterochromia,
      eyeRight: this.eyeRight,
      lipFamily: this.lipFamily,
      lipPick: this.lipPick,
      cheekPick: this.cheekPick,
      eyeshadowPick: this.eyeshadowPick,
      facepaintPick: this.facepaintPick,
    }
  }

  restore(s: SavedState) {
    this.skinLightness = s.skinLightness
    this.skinUndertone = s.skinUndertone
    this.hairTheme = s.hairTheme
    this.hairPick = s.hairPick
    this.meshEnabled = s.meshEnabled
    this.meshPick = s.meshPick
    this.eyeStyle = s.eyeStyle
    this.eyeLeft = s.eyeLeft
    this.heterochromia = s.heterochromia
    this.eyeRight = s.eyeRight
    this.lipFamily = s.lipFamily
    this.lipPick = s.lipPick
    this.cheekPick = s.cheekPick
    this.eyeshadowPick = s.eyeshadowPick
    this.facepaintPick = s.facepaintPick
  }
}

export const palette = new PaletteStore()
