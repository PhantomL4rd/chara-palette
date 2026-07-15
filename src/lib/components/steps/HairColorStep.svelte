<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="髪の色" subtitle="12色から選ぶ" canGoNext={palette.hairPick !== null}>
  <div class="space-y-6">
    <CandidateGrid
      candidates={palette.hairChoices}
      selected={palette.hairPick}
      onpick={(c) => palette.setHair(c)}
    />

    {#if palette.hairPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.hairPick} onchange={(c) => palette.updateColor('hairPick', c)} />
      </div>
    {/if}
  </div>
</StepShell>
