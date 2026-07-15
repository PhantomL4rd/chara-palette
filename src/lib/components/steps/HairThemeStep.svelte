<script lang="ts">
  import type { HairImpression } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'

  const themes: { key: HairImpression; caption: string }[] = [
    { key: 'くすみ', caption: 'やわらかく落ち着いた色味' },
    { key: 'ナチュラル', caption: 'リアルな髪色のトーン' },
    { key: '鮮やか', caption: 'はっきり見える濃い発色' },
  ]
</script>

<StepShell title="髪の印象" subtitle="どんな雰囲気にしますか" autoAdvance>
  <div class="space-y-3">
    {#each themes as t (t.key)}
      <BigButton
        selected={palette.hairTheme === t.key}
        onclick={() => {
          palette.hairTheme = t.key
          palette.next()
        }}
      >
        <span class="flex flex-col">
          <span>{t.key}</span>
          <span class="text-xs font-normal opacity-80">{t.caption}</span>
        </span>
      </BigButton>
    {/each}
  </div>
</StepShell>
