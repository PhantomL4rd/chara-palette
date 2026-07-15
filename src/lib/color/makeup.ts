import { clampToSrgb } from './oklch'
import type { LipFamily, Oklch, SkinUndertone } from './types'

const UNDERTONE_HUE_SHIFT: Record<SkinUndertone, number> = {
  黄み: 6,
  ニュートラル: 0,
  赤み: -2,
  青み: -8,
}

type FamilyProfile = {
  l: number
  c: number
  baseHues: number[]
}

const LIP_PROFILES: Record<LipFamily, FamilyProfile> = {
  赤: { l: 0.5, c: 0.18, baseHues: [22, 15, 28, 8, 34, 18] },
  コーラル: { l: 0.62, c: 0.15, baseHues: [35, 28, 42, 48, 22, 32] },
  ピンク: { l: 0.65, c: 0.13, baseHues: [8, 355, 15, 0, 20, 350] },
  ベリー: { l: 0.42, c: 0.15, baseHues: [352, 345, 358, 340, 8, 335] },
  ブラウン: { l: 0.42, c: 0.06, baseHues: [50, 40, 60, 30, 20, 70] },
  ヌーディー: { l: 0.72, c: 0.055, baseHues: [30, 25, 40, 20, 15, 45] },
}

const CHEEK_HUES: Record<SkinUndertone, number[]> = {
  黄み: [30, 25, 40, 15, 350, 20],
  ニュートラル: [15, 25, 5, 350, 340, 35],
  赤み: [10, 355, 20, 340, 5, 25],
  青み: [345, 355, 335, 10, 325, 350],
}

const EYESHADOW_HUES: Record<SkinUndertone, number[]> = {
  黄み: [70, 40, 25, 90, 300, 260],
  ニュートラル: [50, 20, 280, 320, 100, 200],
  赤み: [20, 350, 300, 260, 40, 200],
  青み: [280, 320, 240, 200, 340, 260],
}

const FACEPAINT_HUES: Record<SkinUndertone, number[]> = {
  黄み: [30, 60, 90, 20, 300, 220],
  ニュートラル: [30, 200, 280, 100, 340, 60],
  赤み: [10, 340, 60, 280, 200, 20],
  青み: [280, 220, 320, 200, 340, 10],
}

const CHEEK = { l: 0.65, c: 0.09 }
const EYESHADOW = { l: 0.55, c: 0.08 }
const FACEPAINT = { l: 0.5, c: 0.1 }

function normalizeHue(h: number): number {
  return ((h % 360) + 360) % 360
}

function build(
  hues: number[],
  base: { l: number; c: number },
  shift: number,
  vividness: number,
): Oklch[] {
  return hues.map((h) =>
    clampToSrgb({ l: base.l, c: Math.min(base.c * vividness, 0.3), h: normalizeHue(h + shift) }),
  )
}

export function lipCandidates(undertone: SkinUndertone, family: LipFamily, vividness = 1): Oklch[] {
  const profile = LIP_PROFILES[family]
  const shift = UNDERTONE_HUE_SHIFT[undertone]
  return build(profile.baseHues, { l: profile.l, c: profile.c }, shift, vividness)
}

export function cheekCandidates(undertone: SkinUndertone, vividness = 1): Oklch[] {
  return build(CHEEK_HUES[undertone], CHEEK, 0, vividness)
}

export function eyeshadowCandidates(undertone: SkinUndertone, vividness = 1): Oklch[] {
  return build(EYESHADOW_HUES[undertone], EYESHADOW, 0, vividness)
}

export function facepaintCandidates(undertone: SkinUndertone, vividness = 1): Oklch[] {
  return build(FACEPAINT_HUES[undertone], FACEPAINT, 0, vividness)
}

export const LIP_FAMILIES: readonly LipFamily[] = [
  '赤',
  'コーラル',
  'ピンク',
  'ベリー',
  'ブラウン',
  'ヌーディー',
]
