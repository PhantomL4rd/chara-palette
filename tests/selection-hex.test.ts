import { expect, test } from 'bun:test'
import { createServer } from 'vite'
import { fromHex, toHex } from '../src/lib/color'

test('肌の選択と瞳・髪・メッシュの微調整では色見本と同じHEXを表示する', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    appType: 'custom',
  })
  try {
    const { render } = await server.ssrLoadModule('svelte/server')
    const { palette } = await server.ssrLoadModule('/src/lib/state.svelte.ts')
    const steps = await Promise.all([
      server.ssrLoadModule('/src/lib/components/steps/SkinUndertoneStep.svelte'),
      server.ssrLoadModule('/src/lib/components/steps/SkinLightnessStep.svelte'),
    ])
    for (const { default: Step } of steps) {
      const { body } = render(Step)
      expect(body).not.toContain('上限')
      expect(body).toContain(`>${toHex(palette.skin)}<`)
    }
    palette.customSkin = fromHex('#FFF')
    const preview = render(steps[0].default).body
    expect(preview).not.toContain('上限')
    expect(preview).toContain(toHex(palette.skin))
    const { default: FineTuner } = await server.ssrLoadModule('/src/lib/components/FineTuner.svelte')
    const anchor = fromHex('#906040')
    const value = fromHex('#946444')
    const { body } = render(FineTuner, { props: { anchor, value, onchange() {} } })
    expect(body).toContain(`>${toHex(value)}<`)
  } finally {
    await server.close()
  }
})
