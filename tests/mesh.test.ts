import { expect, test } from 'bun:test'
import Color from 'colorjs.io'
import { fromHex, isInSrgb, meshCandidates, toHex } from '../src/lib/color'

for (const hex of ['#000000', '#FFFFFF', '#774A32', '#164BFA', '#888888']) {
  test(hex + ' has two nearby tones, relative contrast and ordered color accents', () => {
    const base = fromHex(hex)
    const colors = meshCandidates(base)
    expect(colors.length).toBeGreaterThanOrEqual(11)
    expect(colors.length).toBeLessThanOrEqual(12)
    expect(colors.every(isInSrgb)).toBe(true)
    const visible = [hex, ...colors.map(toHex)].map((code) => new Color(code))
    for (const [i, color] of visible.entries()) {
      for (const earlier of visible.slice(0, i))
        expect(color.deltaEOK(earlier)).toBeGreaterThan(0.05)
    }
    for (const c of colors.slice(0, 2)) expect(Math.abs(c.l - base.l)).toBeLessThan(0.19)
    const contrast = colors.slice(2, 4).map((c) => c.l - base.l)
    for (const delta of contrast) expect(Math.abs(delta)).toBeGreaterThan(0.23)
    if (hex === '#FFFFFF') expect(Math.max(...contrast)).toBeLessThan(0)
    else if (hex === '#000000') expect(Math.min(...contrast)).toBeGreaterThan(0)
    else expect(contrast[0] * contrast[1]).toBeLessThan(0)
    const hues = colors.slice(4).map((c) => c.h)
    expect(hues).toEqual(hues.toSorted((a, b) => a - b))
    for (const hue of [25, 95, 150, 255, 300]) {
      expect(hues.some((h) => Math.abs(h - hue) < 15)).toBe(true)
    }
  })
}

test('near-neutral hair hue does not steer the mesh palette', () => {
  const [warm, cool] = [45, 260].map((h) => meshCandidates({ l: 0.55, c: 0.001, h }).map(toHex))
  expect(warm).toEqual(cool)
})
