import { expect, test } from 'bun:test'
import { createServer } from 'vite'

test('HEX指定では明るさを飛ばして往復し、色味を選ぶと明るさへ進む', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
  })
  try {
    const { palette, STEPS } = await server.ssrLoadModule('/src/lib/state.svelte.ts')
    palette.customSkin = { l: 0.7, c: 0.1, h: 240 }
    palette.next()
    expect(STEPS[palette.step].key).toBe('eye-style')
    palette.back()
    expect(STEPS[palette.step].key).toBe('skin-undertone')
    palette.customSkin = null
    palette.next()
    expect(STEPS[palette.step].key).toBe('skin-lightness')
  } finally {
    await server.close()
  }
})
