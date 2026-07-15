<script lang="ts">
  import type { HairImpression } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'

  const themes: HairImpression[] = ['くすみ', 'ナチュラル', '鮮やか']
</script>

<section class="space-y-4">
  <h2 class="text-lg font-semibold">Step 2. 髪</h2>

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

  <CandidateGrid
    candidates={palette.hairChoices}
    selected={palette.hairPick}
    onpick={(c) => palette.setHair(c)}
  />

  {#if palette.hairPick}
    <FineTuner value={palette.hairPick} onchange={(c) => palette.updateColor('hairPick', c)} />
  {/if}
</section>
