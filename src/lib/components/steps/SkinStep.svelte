<script lang="ts">
  import type { SkinImpression, SkinUndertone } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import Swatch from '../Swatch.svelte'
  import { skinToOklch } from '$lib/color'

  const impressions: SkinImpression[] = ['明るい', '標準', '健康的', '日焼け']
  const undertones: SkinUndertone[] = ['黄み', 'ニュートラル', '赤み', '青み']
</script>

<section class="space-y-4">
  <h2 class="text-lg font-semibold">Step 1. 肌</h2>

  <div class="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] items-center gap-2">
    <div></div>
    {#each undertones as u (u)}
      <div class="text-center text-xs text-muted-foreground">{u}</div>
    {/each}

    {#each impressions as imp (imp)}
      <div class="text-xs text-muted-foreground">{imp}</div>
      {#each undertones as u (u)}
        {@const color = skinToOklch({ impression: imp, undertone: u })}
        {@const isSelected = palette.skinImpression === imp && palette.skinUndertone === u}
        <div class="flex justify-center">
          <Swatch
            {color}
            selected={isSelected}
            onclick={() => {
              palette.skinImpression = imp
              palette.skinUndertone = u
            }}
          />
        </div>
      {/each}
    {/each}
  </div>
</section>
