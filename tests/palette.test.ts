import { skinNeutrals } from '../src/lib/color/suggestions'
import { parseSkinHex } from '../src/lib/color/skin'
import { eyeImpressions, effectiveHairTheme, hairCandidates, type EyeStyle } from '../src/lib/color'
import { test, expect } from 'bun:test'
import { eyeSuggestions, skinToOklch, skinSuggestions, toHex, hexToHsb } from '../src/lib/color'
import { paletteRows } from '../src/lib/paletteRows'
import { loadSaves } from '../src/lib/storage'

for (const part of ['hair', 'eye'] as const) {
  test(part + ' suggestions respond to skin and retain browns', () => {
    for (const impression of ['ナチュラル', 'くすみ', '鮮やか'] as const) {
      const sets = []
      for (const lightness of [0.38, 0.9]) {
        for (const undertone of ['黄み', '青み', '赤み', 'ニュートラル'] as const) {
          const colors = skinSuggestions(part, skinToOklch({ lightness, undertone }), impression)
          expect(new Set(colors.map(toHex)).size).toBe(12)
          expect(colors.some((c) => c.h >= 35 && c.h <= 75 && c.l < 0.55 && c.c > 0.04)).toBe(true)
          const hues = colors.map((c) => c.h).toSorted((a, b) => a - b)
          expect(
            Math.max(...hues.map((h, i) => (hues[(i + 1) % 12] - h + 360) % 360)),
          ).toBeLessThan(65)
          sets.push(colors.map(toHex).join())
        }
      }
      expect(new Set(sets).size).toBe(8)
    }
  })
}

test('HSB uses the displayed sRGB including shorthand and gray', () => {
  expect(hexToHsb('#369')).toEqual([210, 67, 60])
  expect(hexToHsb('#808080')).toEqual([0, 0, 50])
})

test('v1 saves open with only the enabled character colors', () => {
  const color = { l: 0.4, c: 0.08, h: 55 }
  const state = {
    skinLightness: 0.8,
    skinUndertone: '黄み',
    hairTheme: 'ナチュラル',
    hairPick: color,
    eyeStyle: '自然',
    eyeLeft: color,
    eyeRight: color,
    meshPick: color,
    meshEnabled: false,
    heterochromia: false,
    lipFamily: '赤',
    lipPick: color,
    cheekPick: color,
    eyeshadowPick: color,
    facepaintPick: color,
  }
  const raw = JSON.stringify([{ id: 'old', state, createdAt: '2025-01-01' }])
  const previous = Object.getOwnPropertyDescriptors(globalThis)
  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: {} })
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: (key: string) => (key === 'chara-palette:v1:saves' ? raw : null) },
    })
    const [entry] = loadSaves()
    expect(paletteRows(entry.state).map((row) => row.label)).toEqual(['肌', '髪', '瞳'])
    expect(
      paletteRows({ ...entry.state, meshEnabled: true, heterochromia: true }).map(
        (row) => row.label,
      ),
    ).toEqual(['肌', '髪', 'メッシュ', '瞳（左）', '瞳（右）'])
  } finally {
    for (const key of ['window', 'localStorage']) {
      if (previous[key]) Object.defineProperty(globalThis, key, previous[key])
      else Reflect.deleteProperty(globalThis, key)
    }
  }
})

test('impression changes the chroma of the same skin palette', () => {
  const skin = skinToOklch({ lightness: 0.7, undertone: '赤み' })
  for (const part of ['eye', 'hair'] as const) {
    const totals = (['くすみ', 'ナチュラル', '鮮やか'] as const).map((style) =>
      skinSuggestions(part, skin, style).reduce((sum, color) => sum + color.c, 0),
    )
    expect(totals[0]).toBeLessThan(totals[1])
    expect(totals[1]).toBeLessThan(totals[2])
  }
})

test('pastel eyes contain twelve pale colors including a warm beige', () => {
  for (const lightness of [0.38, 0.9]) {
    const skin = skinToOklch({ lightness, undertone: '青み' })
    const vivid = new Set(eyeSuggestions(skin, '華やか').map(toHex))
    const fantasy = eyeSuggestions(skin, 'ファンタジー')
    expect(new Set(fantasy.map(toHex)).size).toBe(12)
    expect(fantasy.filter((c) => c.l > 0.77 && c.c < 0.1).length).toBe(12)
    expect(fantasy.some((c) => c.h >= 35 && c.h <= 75)).toBe(true)
    expect(fantasy.map(toHex).filter((hex) => vivid.has(hex))).toEqual([])
  }
})

test('deep eyes stay dark and distinct from pastel and vivid on the same skin', () => {
  for (const lightness of [0.35, 0.95]) {
    const skin = skinToOklch({ lightness, undertone: '赤み' })
    const deep = eyeSuggestions(skin, 'ディープ')
    const other = new Set(
      ['ファンタジー', '華やか'].flatMap((style) =>
        eyeSuggestions(skin, style as 'ファンタジー' | '華やか').map(toHex),
      ),
    )
    expect(new Set(deep.map(toHex)).size).toBe(12)
    expect(deep.every((color) => color.l < 0.51 && !other.has(toHex(color)))).toBe(true)
  }
})

test('hair can follow all five eye impressions or use a saved override', () => {
  for (const [eye, theme] of Object.entries(eyeImpressions)) {
    expect(effectiveHairTheme(eye as EyeStyle, null)).toBe(theme)
    expect(hairCandidates(theme)).toHaveLength(12)
    expect(effectiveHairTheme(eye as EyeStyle, 'くすみ')).toBe('くすみ')
  }
  expect(effectiveHairTheme('ファンタジー', null)).toBe('パステル')
  expect(effectiveHairTheme('ディープ', null)).toBe('ディープ')
})

test('肌色のHEXは前後の空白と任意の#を受け付け、3桁または6桁に限定する', () => {
  expect(parseSkinHex('  fAc  ')).toEqual(parseSkinHex('#ffaacc'))
  expect(toHex(parseSkinHex(' e8B49A ')!)).toBe('#E8B49A')
  for (const value of ['', '#12', 'red', '#abcd', '12345678']) {
    expect(parseSkinHex(value)).toBeNull()
  }
})

const slotHues = [55, 24, 62, 94, 125, 155, 185, 215, 248, 278, 308, 338]
const hueDistance = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180)

for (const part of ['eye', 'hair'] as const) {
  test(part + ' keeps the brown and eleven hue families in place across skin tones', () => {
    const eyes = part === 'hair' ? [{ l: 0.5, c: 0.24, h: 255 }] : []
    for (const impression of Object.values(eyeImpressions)) {
      const sets = [
        { l: 0.7, c: 0.08, h: 359.9 }, { l: 0.7, c: 0.08, h: 0.1 },
        { l: 0.7, c: 0.00001, h: 240 }, { l: 0.92, c: 0.04, h: 65 },
        { l: 0.38, c: 0.07, h: 40 }, { l: 0.6, c: 0.25, h: 295 },
      ].map((skin) => skinSuggestions(part, skin, impression, eyes))
      for (const colors of sets) {
        expect(colors).toHaveLength(12)
        expect(new Set(colors.map(toHex)).size).toBe(12)
        colors.forEach((color, i) => expect(hueDistance(color.h, slotHues[i])).toBeLessThan(11))
      }
      sets[0].forEach((color, i) => expect(hueDistance(color.h, sets[1][i].h)).toBeLessThan(0.1))
    }
  })
}

test('hair suggestions retain a tint from the eyes and from skin at equal lightness', () => {
  const skin = { l: 0.7, c: 0.08, h: 50 }
  const eye = { l: 0.5, c: 0.12, h: 240 }
  const hair = (h: number, eyes: typeof eye[]) =>
    skinSuggestions('hair', { ...skin, h }, 'ナチュラル', eyes).map(toHex)
  expect(hair(50, [eye])).not.toEqual(hair(50, []))
  expect(hair(50, [eye])).not.toEqual(hair(110, [eye]))
})

test('白から黒までグレー4色を挟んで明るい順に並び、肌の色みをそれぞれ反映する', () => {
  const warm = skinNeutrals({ l: 0.7, c: 0.1, h: 70 })
  const cool = skinNeutrals({ l: 0.7, c: 0.1, h: 260 })
  for (const colors of [warm, cool]) {
    expect(colors).toHaveLength(6)
    expect(colors[0].l).toBeGreaterThan(0.9)
    for (let i = 1; i < colors.length; i++) {
      expect(colors[i - 1].l - colors[i].l).toBeGreaterThan(0.1)
    }
    expect(colors[5].l).toBeLessThan(0.25)
    expect(colors.every((color) => color.c < 0.03)).toBe(true)
  }
  warm.forEach((color, i) => expect(toHex(color)).not.toBe(toHex(cool[i])))
})

test('全色味の肌スライダーで表示値がS72・B89を超えない', () => {
  for (const undertone of ['黄み', '青み', '赤み', 'ニュートラル'] as const) {
    for (let i = 35; i <= 95; i++) {
      const [, s, b] = hexToHsb(toHex(skinToOklch({ lightness: i / 100, undertone })))
      expect(s).toBeLessThanOrEqual(72)
      expect(b).toBeLessThanOrEqual(89)
    }
  }
})

test('保存色は肌だけを補正し、指定したHEXを保持する', () => {
  for (const [hex, expected] of [
    ['#F00', [0, 72, 89]],
    ['#FFF', [0, 0, 89]],
    ['#800000', [0, 72, 50]],
    ['#010000', [0, 0, 0]],
    ['#369', [210, 67, 60]],
  ] as const) {
    const customSkin = parseSkinHex(hex)!
    const rows = paletteRows({
      customSkin, skinLightness: 0.8, skinUndertone: '黄み',
      hairTheme: null, hairPick: customSkin, meshEnabled: false, meshPick: null,
      eyeStyle: '自然', eyeLeft: null, heterochromia: false, eyeRight: null,
    })
    expect(hexToHsb(rows[0].hex)).toEqual(expected)
    expect(rows[1].hex).toBe(hex)
    expect(toHex(customSkin)).toBe(hex)
  }
})
