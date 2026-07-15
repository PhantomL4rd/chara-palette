<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="目の色（右）" subtitle="12色から選ぶ" canGoNext={palette.eyeRight !== null}>
  <div class="space-y-6">
    <CandidateGrid
      candidates={palette.eyeChoices}
      selected={palette.eyeRight}
      onpick={(c) => (palette.eyeRight = c)}
    />

    {#if palette.eyeRight}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.eyeRight} onchange={(c) => palette.updateColor('eyeRight', c)} />
      </div>
    {/if}
  </div>
</StepShell>
