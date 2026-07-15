export type Oklch = {
  l: number
  c: number
  h: number
}

export type SkinImpression = '明るい' | '標準' | '健康的' | '日焼け'
export type SkinUndertone = '黄み' | '赤み' | 'ニュートラル' | '青み'
export type HairImpression = 'くすみ' | 'ナチュラル' | '鮮やか'
export type EyeRelation = '髪と同じ' | '少し鮮やか' | 'コントラスト強め'
export type LipFamily = '赤' | 'コーラル' | 'ピンク' | 'ベリー' | 'ブラウン' | 'ヌーディー'

export type SkinInput = {
  impression: SkinImpression
  undertone: SkinUndertone
}

export type PaletteState = {
  skin: Oklch
  hair: Oklch
  mesh?: Oklch
  eyeLeft: Oklch
  eyeRight?: Oklch
  lip?: Oklch
  eyeshadow?: Oklch
  cheek?: Oklch
  facepaint?: Oklch
}
