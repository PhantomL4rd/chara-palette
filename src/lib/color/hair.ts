import { clampToSrgb, toHex } from './oklch'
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

export function meshCandidates(hair: Oklch): Oklch[] {
  const normH = (dh: number) => (hair.h + dh + 360) % 360
  const variants: Oklch[] = [
    { l: 0.35, c: hair.c, h: hair.h },
    { l: 0.75, c: hair.c * 0.8, h: hair.h },
    { l: hair.l, c: Math.min(hair.c + 0.1, 0.28), h: hair.h },
    { l: hair.l, c: Math.min(hair.c + 0.05, 0.22), h: normH(30) },
    { l: hair.l, c: Math.min(hair.c + 0.05, 0.22), h: normH(-30) },
    { l: 0.55, c: 0.2, h: normH(60) },
    { l: 0.55, c: 0.2, h: normH(-60) },
    { l: 0.55, c: 0.22, h: normH(180) },
    { l: 0.7, c: 0.15, h: normH(180) },
    { l: 0.55, c: 0.2, h: normH(150) },
    { l: 0.85, c: 0.03, h: hair.h },
    { l: 0.25, c: 0.03, h: hair.h },
  ]
  const accents = Array.from({ length: 18 }, (_, i) => ({
    l: 0.72 - hair.l * 0.2,
    c: 0.12 + hair.c * 0.25,
    h: normH(10 + i * 20),
  }))
  const distinct = new Map<string, Oklch>()
  for (const candidate of [...variants, ...accents]) {
    const color = clampToSrgb(candidate)
    const hex = toHex(color)
    if (!distinct.has(hex)) distinct.set(hex, color)
  }
  return [...distinct.values()]
}
