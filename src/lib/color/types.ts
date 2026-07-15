export type Oklch = {
  l: number
  c: number
  h: number
}

export type SkinUndertone = '黄み' | '赤み' | 'ニュートラル' | '青み'
export type HairImpression = 'くすみ' | 'ナチュラル' | '鮮やか'
export type EyeStyle = '自然' | 'くすみ' | '華やか' | 'ファンタジー'
export type LipFamily = '赤' | 'コーラル' | 'ピンク' | 'ベリー' | 'ブラウン' | 'ヌーディー'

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
