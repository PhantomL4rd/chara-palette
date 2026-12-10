import { paletteRows } from './paletteRows'
import {
  effectiveHairTheme,
  eyeCandidates,
  eyeSuggestions,
  hairCandidates,
  skinSuggestions,
  skinNeutrals,
  meshCandidates,
  skinToOklch,
  clampToSrgb,
} from './color'
import type { EyeStyle, HairImpression, Oklch, SkinUndertone } from './color/types'
import type { ColorField, SavedState } from './storage'

export const SECTIONS = [
  { key: 'skin', label: '肌' },
  { key: 'eye', label: '瞳' },
  { key: 'hair', label: '髪' },
  { key: 'result', label: '完成' },
] as const

export type SectionKey = (typeof SECTIONS)[number]['key']

export const STEPS = [
  { key: 'skin-undertone', section: 'skin' as SectionKey },
  { key: 'skin-lightness', section: 'skin' as SectionKey },
  { key: 'eye-left', section: 'eye' as SectionKey },
  { key: 'hair-color', section: 'hair' as SectionKey },
  { key: 'result', section: 'result' as SectionKey },
] as const

export type StepKey = (typeof STEPS)[number]['key']

const INITIAL_STATE: SavedState = {
  skinLightness: 0.8,
  skinUndertone: 'ニュートラル',
  hairTheme: null,
  hairPick: null,
  meshEnabled: false,
  meshPick: null,
  eyeStyle: '自然',
  eyeLeft: null,
  heterochromia: false,
  eyeRight: null,
}

class PaletteStore {
  view: 'home' | 'wizard' = $state('home')
  step: number = $state(0)

  private beforeEdit = $state<SavedState | null>(null)
  editingResult = $derived(this.beforeEdit !== null)

  customSkin: Oklch | null = $state(null)
  skinLightness: number = $state(INITIAL_STATE.skinLightness)
  skinUndertone: SkinUndertone = $state(INITIAL_STATE.skinUndertone)

  hairOverride: HairImpression | null = $state(INITIAL_STATE.hairTheme)
  hairPick: Oklch | null = $state(INITIAL_STATE.hairPick)

  meshEnabled: boolean = $state(INITIAL_STATE.meshEnabled)
  meshPick: Oklch | null = $state(INITIAL_STATE.meshPick)

  eyeStyle: EyeStyle = $state(INITIAL_STATE.eyeStyle)
  eyeLeft: Oklch | null = $state(INITIAL_STATE.eyeLeft)
  heterochromia: boolean = $state(INITIAL_STATE.heterochromia)
  eyeRight: Oklch | null = $state(INITIAL_STATE.eyeRight)

  skin: Oklch = $derived(
    this.customSkin ??
      skinToOklch({ lightness: this.skinLightness, undertone: this.skinUndertone }),
  )
  hairTheme = $derived(effectiveHairTheme(this.eyeStyle, this.hairOverride))
  hairChoices: Oklch[] = $derived(hairCandidates(this.hairTheme))
  meshChoices: Oklch[] = $derived(this.hairPick ? meshCandidates(this.hairPick) : [])
  eyeChoices: Oklch[] = $derived(eyeCandidates(this.eyeStyle))

  neutralSuggestions = $derived(skinNeutrals(this.skin))
  hairSuggestions = $derived(
    skinSuggestions(
      'hair',
      this.skin,
      this.hairTheme,
      [this.eyeLeft, this.heterochromia ? this.eyeRight : null].filter(
        (eye): eye is Oklch => eye !== null,
      ),
    ),
  )
  eyeSuggestions = $derived(eyeSuggestions(this.skin, this.eyeStyle))
  rows = $derived(paletteRows(this.snapshot()))

  anchors = $state<NonNullable<SavedState['anchors']>>({})

  pick(field: ColorField, color: Oklch) {
    this.anchors[field] = color
    this[field] = color
  }

  updateColor(field: ColorField, color: Oklch) {
    if (!this.anchors[field] && this[field]) this.anchors[field] = this[field]
    this[field] = clampToSrgb(color)
  }

  shouldSkip(key: StepKey): boolean {
    if (key === 'skin-lightness' && this.customSkin) return true
    return false
  }

  next() {
    if (this.editingResult) return this.gotoSection('result')
    let i = this.step + 1
    while (i < STEPS.length && this.shouldSkip(STEPS[i].key)) i++
    this.step = Math.min(i, STEPS.length - 1)
  }

  back() {
    if (this.beforeEdit) {
      this.restore(this.beforeEdit)
      return this.gotoSection('result')
    }
    let i = this.step - 1
    while (i > 0 && this.shouldSkip(STEPS[i].key)) i--
    this.step = Math.max(i, 0)
  }

  goto(index: number) {
    if (index < 0 || index >= STEPS.length) return
    if (this.shouldSkip(STEPS[index].key)) return
    if (this.step === index) return
    this.beforeEdit =
      STEPS[this.step].section === 'result' &&
      (STEPS[index].section === 'eye' || STEPS[index].section === 'hair')
        ? this.snapshot()
        : null
    this.step = index
  }

  gotoSection(sectionKey: SectionKey) {
    const idx = STEPS.findIndex((s) => s.section === sectionKey)
    if (idx >= 0) this.goto(idx)
  }

  snapshot(): SavedState {
    return {
      anchors: { ...this.anchors },
      customSkin: this.customSkin,
      skinLightness: this.skinLightness,
      skinUndertone: this.skinUndertone,
      hairTheme: this.hairOverride,
      hairPick: this.hairPick,
      meshEnabled: this.meshEnabled,
      meshPick: this.meshPick,
      eyeStyle: this.eyeStyle,
      eyeLeft: this.eyeLeft,
      heterochromia: this.heterochromia,
      eyeRight: this.eyeRight,
    }
  }

  restore(s: SavedState) {
    this.beforeEdit = null
    this.anchors = { ...s.anchors }
    this.customSkin = s.customSkin ?? null
    this.skinLightness = s.skinLightness
    this.skinUndertone = s.skinUndertone
    this.hairOverride = s.hairTheme
    this.hairPick = s.hairPick
    this.meshEnabled = s.meshEnabled
    this.meshPick = s.meshPick
    this.eyeStyle = s.eyeStyle
    this.eyeLeft = s.eyeLeft
    this.heterochromia = s.heterochromia
    this.eyeRight = s.eyeRight
  }

  reset() {
    this.restore(INITIAL_STATE)
    this.step = 0
  }
}

export const palette = new PaletteStore()
