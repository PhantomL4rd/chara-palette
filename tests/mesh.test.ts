import { expect, test } from 'bun:test'
import { fromHex, isInSrgb, meshCandidates, toHex } from '../src/lib/color'

test('mesh accents span the hue wheel on dark, pale, neutral and saturated hair', () => {
  for (const hex of ['#000', '#fff', '#888', '#EE3355', '#197BA5']) {
    const colors = meshCandidates(fromHex(hex))
    const hues = colors
      .filter((color) => color.c >= 0.06)
      .map((color) => color.h)
      .toSorted((a, b) => a - b)
    const gaps = hues.map((h, i) => (hues[(i + 1) % hues.length] - h + 360) % 360)
    expect(colors.length).toBeGreaterThan(18)
    expect(colors.every(isInSrgb)).toBe(true)
    expect(new Set(colors.map(toHex)).size).toBe(colors.length)
    expect(Math.max(...gaps)).toBeLessThanOrEqual(20.001)
  }
})
