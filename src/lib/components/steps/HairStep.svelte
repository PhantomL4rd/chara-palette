<script lang="ts">
  import type { HairImpression } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'

  const themes: HairImpression[] = ['くすみ', 'ナチュラル', '鮮やか']
</script>

<StepShell title="髪の色" subtitle="印象を選び、色を選ぶ" canGoNext={palette.hairPick !== null}>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">印象</div>
      <div class="flex gap-2">
        {#each themes as theme (theme)}
          <button
            type="button"
            onclick={() => (palette.hairTheme = theme)}
            class="rounded-md border border-border px-3 py-1.5 text-sm transition"
            class:bg-primary={palette.hairTheme === theme}
            class:text-primary-foreground={palette.hairTheme === theme}
            class:bg-secondary={palette.hairTheme !== theme}
          >
            {theme}
          </button>
        {/each}
      </div>
    </div>

    <div>
      <div class="mb-2 text-xs text-muted-foreground">候補（12色）</div>
      <CandidateGrid
        candidates={palette.hairChoices}
        selected={palette.hairPick}
        onpick={(c) => palette.setHair(c)}
      />
    </div>

    {#if palette.hairPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.hairPick} onchange={(c) => palette.updateColor('hairPick', c)} />
      </div>
    {/if}
  </div>
</StepShell>
