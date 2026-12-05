<script lang="ts">
  import { parseSkinHex, skinToOklch, toHex } from '$lib/color'
  import type { SkinUndertone } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'

  let draft = $state(palette.customSkin ? toHex(palette.customSkin) : '')
  const invalid = $derived(Boolean(draft.trim()) && !parseSkinHex(draft))

  function updateHex(value: string) {
    draft = value
    const color = parseSkinHex(value)
    if (color || !value.trim()) palette.customSkin = color
  }

  const undertones: SkinUndertone[] = ['黄み', '赤み', 'ニュートラル', '青み']
</script>

<StepShell
  title="肌の色味"
  subtitle="色味を選ぶか、肌色のHEXを貼り付けてください"
  autoAdvance={!draft.trim()}
  canGoNext={!invalid}
  nextLabel="この肌色で次へ"
>
  <div class="space-y-3">
    {#each undertones as u (u)}
      {@const color = skinToOklch({ lightness: palette.skinLightness, undertone: u })}
      <BigButton
        selected={!palette.customSkin && palette.skinUndertone === u}
        onclick={() => {
          palette.customSkin = null
          palette.skinUndertone = u
          palette.next()
        }}
      >
        <span
          class="h-12 w-12 shrink-0 rounded-md border border-border"
          style:background-color={toHex(color)}
        ></span>
        <span>{u}</span>
      </BigButton>
    {/each}
    <div>
      <label for="skin-hex" class="block text-sm font-medium">肌色のHEX（3桁または6桁）</label>
      <input
        id="skin-hex"
        type="text"
        value={draft}
        placeholder="#E8B49A"
        spellcheck="false"
        aria-invalid={invalid}
        aria-describedby={invalid ? 'skin-hex-error' : undefined}
        oninput={(event) => updateHex(event.currentTarget.value)}
        class="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 font-mono"
      />
      {#if invalid}
        <p id="skin-hex-error" class="mt-1 text-sm">
          0〜9、A〜Fで3桁または6桁の色を入力してください。
        </p>
      {/if}
    </div>
  </div>
</StepShell>
