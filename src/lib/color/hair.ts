import { clampToSrgb } from './oklch'
import type { HairImpression, Oklch } from './types'

const NATURAL_HAIR: Oklch[] = [
  { l: 0.2, c: 0.012, h: 55 }, // 漆黒
  { l: 0.27, c: 0.022, h: 50 }, // ソフトブラック
  { l: 0.25, c: 0.035, h: 260 }, // ブルーブラック
  { l: 0.3, c: 0.05, h: 40 }, // エスプレッソ
  { l: 0.36, c: 0.065, h: 45 }, // ダークブラウン
  { l: 0.43, c: 0.085, h: 48 }, // チェスナットブラウン
  { l: 0.42, c: 0.105, h: 35 }, // オーバーン
  { l: 0.53, c: 0.12, h: 50 }, // カッパー
  { l: 0.62, c: 0.105, h: 65 }, // ジンジャー
  { l: 0.6, c: 0.07, h: 80 }, // 亜麻色/ダークブロンド
  { l: 0.76, c: 0.08, h: 90 }, // ゴールデンブロンド
  { l: 0.88, c: 0.025, h: 95 }, // プラチナブロンド
]

const MUTED_HAIR: Oklch[] = [
  { l: 0.24, c: 0.018, h: 55 }, // チャコールブラック
  { l: 0.32, c: 0.035, h: 50 }, // スモーキーダークブラウン
  { l: 0.4, c: 0.045, h: 55 }, // アッシュブラウン
  { l: 0.49, c: 0.038, h: 65 }, // グレージュ
  { l: 0.58, c: 0.045, h: 75 }, // ダスティベージュ
  { l: 0.68, c: 0.045, h: 85 }, // アッシュブロンド
  { l: 0.72, c: 0.018, h: 250 }, // スモーキーシルバー
  { l: 0.58, c: 0.055, h: 20 }, // ダスティローズ
  { l: 0.48, c: 0.06, h: 35 }, // ミュートオーバーン
  { l: 0.52, c: 0.05, h: 335 }, // モーヴブラウン
  { l: 0.58, c: 0.035, h: 305 }, // ラベンダーグレー
  { l: 0.38, c: 0.045, h: 190 }, // ダークスモーキーティール
]

const VIVID_HAIR: Oklch[] = [
  { l: 0.52, c: 0.19, h: 25 }, // ルビーレッド
  { l: 0.62, c: 0.17, h: 40 }, // コーラルレッド
  { l: 0.68, c: 0.155, h: 60 }, // ブライトオレンジ
  { l: 0.8, c: 0.15, h: 90 }, // ゴールデンイエロー
  { l: 0.7, c: 0.18, h: 350 }, // チェリーピンク
  { l: 0.62, c: 0.2, h: 325 }, // マゼンタ
  { l: 0.58, c: 0.19, h: 295 }, // アメジストパープル
  { l: 0.58, c: 0.18, h: 255 }, // コバルトブルー
  { l: 0.7, c: 0.12, h: 205 }, // ターコイズブルー
  { l: 0.66, c: 0.155, h: 165 }, // エメラルドグリーン
  { l: 0.76, c: 0.155, h: 125 }, // ライムグリーン
  { l: 0.86, c: 0.025, h: 250 }, // アイスシルバー
]

const HAIR_PALETTES: Record<HairImpression, Oklch[]> = {
  くすみ: MUTED_HAIR,
  ナチュラル: NATURAL_HAIR,
  鮮やか: VIVID_HAIR,
  パステル: VIVID_HAIR.map(({ l, h }) => ({ l: 0.8 + l * 0.12, c: 0.065, h })),
  ディープ: VIVID_HAIR.map(({ l, h }) => ({ l: 0.2 + l * 0.23, c: 0.12, h })),
}

export function hairCandidates(theme: HairImpression): Oklch[] {
  return HAIR_PALETTES[theme].map((c) => clampToSrgb(c))
}

function labDistance(x: Oklch, y: Oklch): number {
  const radians = Math.PI / 180
  return Math.hypot(
    x.l - y.l,
    x.c * Math.cos(x.h * radians) - y.c * Math.cos(y.h * radians),
    x.c * Math.sin(x.h * radians) - y.c * Math.sin(y.h * radians),
  )
}

export const meshModes = ['なじませる', 'ビビッド'] as const
export type MeshMode = (typeof meshModes)[number]

export function meshCandidates(
  hair: Oklch,
  mode: MeshMode = 'なじませる',
  eyes: Oklch[] = [],
): Oklch[] {
  const base = clampToSrgb(hair)
  const candidates: Oklch[] = []
  const minDistance = mode === 'なじませる' ? 0.045 : 0.06
  function add(candidate: Oklch): boolean {
    const color = clampToSrgb(candidate)
    if (
      labDistance(color, base) < minDistance ||
      candidates.some((other) => labDistance(color, other) < minDistance)
    ) {
      return false
    }
    candidates.push(color)
    return true
  }

  const direction = base.l < 0.5 ? 1 : -1
  const neutral = base.c < 0.015
  if (mode === 'なじませる') {
    const chroma = neutral ? 0 : base.c * 0.8
    const hue = neutral ? 0 : base.h
    for (const offset of [0.09, -0.09, 0.18]) {
      const l = base.l + direction * offset
      if (l >= 0.04 && l <= 0.96) add({ l, c: chroma, h: hue })
      if (candidates.length === 2) break
    }

    const center = Math.max(0.24, Math.min(0.8, base.l))
    const tintChroma = Math.min(0.09, 0.065 + base.c * 0.25)
    for (const h of [18, 55, 94, 130, 165, 205, 250, 282, 315, 346]) {
      for (const offset of [0, 0.055, -0.055, 0.11, -0.11, 0.165, -0.165]) {
        const l = center + direction * offset
        if (l < 0.18 || l > 0.9 || Math.abs(l - base.l) > 0.3) continue
        const tint = clampToSrgb({ l, c: tintChroma, h })
        if (tint.c > 0.03 && add(tint)) break
      }
    }
    return candidates
  }

  function accent(h: number) {
    const levels = base.l < 0.5 ? [0.73, 0.61, 0.82, 0.52] : [0.61, 0.73, 0.52, 0.82]
    for (const l of levels) {
      const color = clampToSrgb({ l, c: 0.23, h })
      if (color.c > 0.08 && add(color)) break
    }
  }

  const hues = eyes.filter((eye) => eye.c >= 0.015).map((eye) => eye.h)
  if (!neutral) hues.push(base.h, (base.h + 180) % 360, (base.h + 35) % 360, (base.h + 325) % 360)
  for (const hue of [...hues, 45, 175, 275, 325]) {
    if (candidates.length === 4) break
    accent(hue)
  }
  for (const hue of [25, 65, 95, 150, 195, 255, 300, 345]) accent(hue)
  return candidates
}
