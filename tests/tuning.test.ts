import { expect, test } from 'bun:test'
import { tuningBounds, hueOffset } from '../src/lib/color/tuning'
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
