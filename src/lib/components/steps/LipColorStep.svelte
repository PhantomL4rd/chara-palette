<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="リップの色"
  subtitle="6色から選ぶ"
  canSkip={palette.lipPick === null}
  canGoNext={palette.lipPick !== null}
>
  <div class="space-y-6">
    <CandidateGrid
      candidates={palette.lipChoices}
      selected={palette.lipPick}
      onpick={(c) => (palette.lipPick = c)}
    />

    {#if palette.lipPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.lipPick} onchange={(c) => palette.updateColor('lipPick', c)} />
      </div>
    {/if}
  </div>
</StepShell>
