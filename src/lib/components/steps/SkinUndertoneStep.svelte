<script lang="ts">
  import { skinToOklch, toHex } from '$lib/color'
  import type { SkinUndertone } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'

  const undertones: SkinUndertone[] = ['黄み', '赤み', 'ニュートラル', '青み']
</script>

<StepShell title="肌の色味" subtitle="どんな色味の肌にしますか" autoAdvance>
  <div class="space-y-3">
    {#each undertones as u (u)}
      {@const color = skinToOklch({ lightness: palette.skinLightness, undertone: u })}
      <BigButton
        selected={palette.skinUndertone === u}
        onclick={() => {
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
  </div>
</StepShell>
