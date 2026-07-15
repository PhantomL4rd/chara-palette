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
import type {
  EyeRelation,
  HairImpression,
  LipFamily,
  Oklch,
  SkinImpression,
  SkinUndertone,
} from './color/types'

export type MakeupSlot = 'lip' | 'cheek' | 'eyeshadow' | 'facepaint'

class PaletteStore {
  skinImpression: SkinImpression = $state('標準')
  skinUndertone: SkinUndertone = $state('ニュートラル')

  hairTheme: HairImpression = $state('ナチュラル')
  hairPick: Oklch | null = $state(null)

  meshEnabled: boolean = $state(false)
  meshPick: Oklch | null = $state(null)

  eyeRelation: EyeRelation = $state('少し鮮やか')
  eyeLeft: Oklch | null = $state(null)
  heterochromia: boolean = $state(false)
  eyeRight: Oklch | null = $state(null)

  lipFamily: LipFamily = $state('赤')
  lipPick: Oklch | null = $state(null)
  cheekPick: Oklch | null = $state(null)
  eyeshadowPick: Oklch | null = $state(null)
  facepaintPick: Oklch | null = $state(null)

  skin: Oklch = $derived(skinToOklch({ impression: this.skinImpression, undertone: this.skinUndertone }))
  hairChoices: Oklch[] = $derived(hairCandidates(this.hairTheme))
  meshChoices: Oklch[] = $derived(this.hairPick ? meshCandidates(this.hairPick) : [])
  eyeChoices: Oklch[] = $derived(this.hairPick ? eyeCandidates(this.hairPick, this.eyeRelation) : [])
  lipChoices: Oklch[] = $derived(lipCandidates(this.skinUndertone, this.lipFamily))
  cheekChoices: Oklch[] = $derived(cheekCandidates(this.skinUndertone))
  eyeshadowChoices: Oklch[] = $derived(eyeshadowCandidates(this.skinUndertone))
  facepaintChoices: Oklch[] = $derived(facepaintCandidates(this.skinUndertone))

  setHair(color: Oklch) {
    this.hairPick = color
    this.meshPick = null
    this.eyeLeft = null
    this.eyeRight = null
  }

  updateColor(field: 'hairPick' | 'meshPick' | 'eyeLeft' | 'eyeRight' | 'lipPick' | 'cheekPick' | 'eyeshadowPick' | 'facepaintPick', color: Oklch) {
    this[field] = clampToSrgb(color)
  }
}

export const palette = new PaletteStore()
