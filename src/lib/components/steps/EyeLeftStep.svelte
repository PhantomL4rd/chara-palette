<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="目の色（左）" subtitle="12色から選ぶ" canGoNext={palette.eyeLeft !== null}>
  <div class="space-y-6">
    <CandidateGrid
      candidates={palette.eyeChoices}
      selected={palette.eyeLeft}
      onpick={(c) => (palette.eyeLeft = c)}
    />

    {#if palette.eyeLeft}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.eyeLeft} onchange={(c) => palette.updateColor('eyeLeft', c)} />
      </div>
    {/if}
  </div>
</StepShell>
