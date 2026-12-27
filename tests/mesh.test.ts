import { expect, test } from 'bun:test'
import Color from 'colorjs.io'
import { fromHex, isInSrgb, meshCandidates, toHex } from '../src/lib/color'

for (const mode of ['なじませる', 'ビビッド'] as const) {
  for (const hex of ['#000000', '#FFFFFF', '#774A32', '#164BFA', '#888888']) {
    test(mode + hex + ' offers distinct displayable colors', () => {
      const base = fromHex(hex)
      const colors = meshCandidates(base, mode)
      expect(colors.length).toBeGreaterThanOrEqual(11)
      expect(colors.length).toBeLessThanOrEqual(12)
      expect(colors.every(isInSrgb)).toBe(true)
      const visible = [hex, ...colors.map(toHex)].map((code) => new Color(code))
      for (const [i, color] of visible.entries()) {
        for (const earlier of visible.slice(0, i))
          expect(color.deltaEOK(earlier)).toBeGreaterThan(mode === 'なじませる' ? 0.04 : 0.05)
      }
      if (mode === 'なじませる') {
        for (const c of colors) expect(Math.abs(c.l - base.l)).toBeLessThanOrEqual(0.31)
        if (base.c < 0.015) {
          expect(colors.some((c) => c.c > 0.03 && c.h === 55)).toBe(true)
          expect(colors.some((c) => c.c > 0.03 && c.h === 250)).toBe(true)
        }
      } else {
        expect(colors.every((c) => c.c > 0.08)).toBe(true)
        for (const hue of [25, 95, 150, 255, 300])
          expect(colors.some((c) => Math.abs(c.h - hue) < 15)).toBe(true)
      }
    })
  }
}

test('vivid picks up both eyes and hair, skipping neutral eyes', () => {
  const hair = { l: 0.45, c: 0.07, h: 240 }
  const eyes = [32, 124].map((h) => ({ l: 0.6, c: 0.09, h }))
  const colors = meshCandidates(hair, 'ビビッド', [fromHex('#888888'), ...eyes])
  expect(colors.slice(0, 4).map((c) => c.h)).toEqual([32, 124, 240, 60])
  expect(meshCandidates(hair, 'なじませる', eyes)).toEqual(meshCandidates(hair))
})

test('near-neutral hair hue does not steer the mesh palette', () => {
  const [warm, cool] = [45, 260].map((h) => meshCandidates({ l: 0.55, c: 0.001, h }).map(toHex))
  expect(warm).toEqual(cool)
})

for (const hex of ['#617596', '#AC8382', '#171622', '#164BFA', '#000000', '#FFFFFF']) {
  test(hex + ' keeps two hair tones and offers a full circle of muted hues', () => {
    const hair = fromHex(hex)
    const colors = meshCandidates(hair)
    for (const tone of colors.slice(0, 2)) {
      if (hair.c < 0.015) expect(tone.c).toBe(0)
      else expect(tone.h).toBeCloseTo(hair.h)
    }
    const tints = colors.slice(2)
    expect(tints).toHaveLength(10)
    expect(tints.map((c) => c.h)).toEqual(tints.map((c) => c.h).toSorted((a, b) => a - b))
    for (const c of tints) {
      expect(c.c).toBeGreaterThan(0.03)
      expect(c.c).toBeLessThanOrEqual(0.09)
    }
    for (let h = 0; h < 360; h += 30)
      expect(tints.some((c) => Math.abs(((c.h - h + 540) % 360) - 180) <= 24)).toBe(true)
  })
}
