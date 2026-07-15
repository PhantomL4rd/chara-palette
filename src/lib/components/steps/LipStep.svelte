<script lang="ts">
  import { LIP_FAMILIES } from '$lib/color/makeup'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="リップ"
  subtitle="家族を選び、色を選ぶ"
  canSkip={palette.lipPick === null}
  canGoNext={palette.lipPick !== null}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">家族</div>
      <div class="flex flex-wrap gap-2">
        {#each LIP_FAMILIES as family (family)}
          <button
            type="button"
            onclick={() => (palette.lipFamily = family)}
            class="rounded-md border border-border px-3 py-1.5 text-sm transition"
            class:bg-primary={palette.lipFamily === family}
            class:text-primary-foreground={palette.lipFamily === family}
            class:bg-secondary={palette.lipFamily !== family}
          >
            {family}
          </button>
        {/each}
      </div>
    </div>

    <div>
      <div class="mb-2 text-xs text-muted-foreground">候補（6色）</div>
      <CandidateGrid
        candidates={palette.lipChoices}
        selected={palette.lipPick}
        onpick={(c) => (palette.lipPick = c)}
      />
    </div>

    {#if palette.lipPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.lipPick} onchange={(c) => palette.updateColor('lipPick', c)} />
      </div>
    {/if}
  </div>
</StepShell>
