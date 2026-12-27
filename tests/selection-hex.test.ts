import { expect, test } from 'bun:test'
import { createServer } from 'vite'
import { fromHex, toHex } from '../src/lib/color'

test('肌の色味の候補ではHEXを省き、入力プレビューと色の調整画面にはHEXを表示する', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    appType: 'custom',
  })
  try {
    const { render } = await server.ssrLoadModule('svelte/server')
    const { palette } = await server.ssrLoadModule('/src/lib/state.svelte.ts')
    const [{ default: Undertone }, { default: Lightness }] = await Promise.all([
      server.ssrLoadModule('/src/lib/components/steps/SkinUndertoneStep.svelte'),
      server.ssrLoadModule('/src/lib/components/steps/SkinLightnessStep.svelte'),
    ])
    const choices = render(Undertone).body
    expect(choices).not.toContain('上限')
    expect(choices).toContain('黄み')
    expect(choices.replace(/<[^>]*>/g, '')).not.toMatch(/#[0-9a-f]{6}/i)
    const lightness = render(Lightness).body
    expect(lightness).not.toContain('上限')
    expect(lightness).toContain(`>${toHex(palette.skin)}<`)
    palette.customSkin = fromHex('#FFF')
    const preview = render(Undertone).body
    expect(preview).not.toContain('上限')
    expect(preview).toContain(`${toHex(palette.skin)} · HSB`)
    const { default: FineTuner } = await server.ssrLoadModule('/src/lib/components/FineTuner.svelte')
    const anchor = fromHex('#906040')
    const value = fromHex('#946444')
    const { body } = render(FineTuner, { props: { anchor, value, onchange() {} } })
    expect(body).toContain(`>${toHex(value)}<`)
  } finally {
    await server.close()
  }
})
