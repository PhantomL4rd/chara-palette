import { expect, test } from 'bun:test'
import { tuningBounds, hueOffset, tuningTracks } from '../src/lib/color/tuning'
import { maxChromaForLh } from '../src/lib/color/oklch'

test('fine tuning stays around the picked color across hue zero', () => {
  const anchor = { l: 0.6, c: 0.1, h: 358 }
  const bounds = tuningBounds(anchor, { ...anchor, l: 0.65, h: 8 })
  expect(bounds.minL).toBeCloseTo(0.55)
  expect(bounds.maxL).toBeCloseTo(0.65)
  expect(bounds.minC).toBeCloseTo(0.075)
  expect(bounds.maxC).toBeCloseTo(0.125)
  expect(bounds.hueRadius).toBe(15)
  expect(hueOffset(358, 8)).toBe(10)
  expect(hueOffset(4, 354)).toBe(-10)
})

test('chroma bounds shrink together at the edge of sRGB', () => {
  const anchor = { l: 0.95, c: 0.05, h: 100 }
  const bounds = tuningBounds(anchor, { ...anchor, l: 1 })
  expect(bounds.maxL).toBe(1)
  expect(bounds.maxC).toBeLessThanOrEqual(maxChromaForLh(1, 100))
  expect(bounds.minC).toBeLessThanOrEqual(bounds.maxC)
})

test('tracks preview each adjustment from the current color across hue zero', () => {
  const anchor = { l: 0.6, c: 0.1, h: 358 }
  const value = { l: 0.62, c: 0.09, h: 4 }
  const tracks = tuningTracks(anchor, value)
  expect(tracks.l[0].l).toBeCloseTo(0.55)
  expect(tracks.l.at(-1)!.l).toBeCloseTo(0.65)
  expect(tracks.l.every((color) => color.h === 4 && color.c === 0.09)).toBe(true)
  expect(tracks.c[0].c).toBeCloseTo(0.075)
  expect(tracks.c.at(-1)!.c).toBeCloseTo(0.125)
  expect(tracks.c.every((color) => color.l === 0.62 && color.h === 4)).toBe(true)
  expect(tracks.h[0].h).toBe(343)
  expect(tracks.h.at(-1)!.h).toBe(13)
  expect(tracks.h.every((color) => color.l === 0.62 && color.c === 0.09)).toBe(true)
})

test('lightness and hue previews respect the available chroma near white', () => {
  const anchor = { l: 0.95, c: 0.05, h: 100 }
  const tracks = tuningTracks(anchor, anchor)
  expect(tracks.l.at(-1)!.c).toBeLessThanOrEqual(maxChromaForLh(1, 100))
  for (const color of [...tracks.l, ...tracks.h])
    expect(color.c).toBeLessThanOrEqual(maxChromaForLh(color.l, color.h))
})
