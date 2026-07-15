<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="チーク"
  subtitle="肌に合う候補から選ぶ"
  canSkip={palette.cheekPick === null}
  canGoNext={palette.cheekPick !== null}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">候補（6色）</div>
      <CandidateGrid
        candidates={palette.cheekChoices}
        selected={palette.cheekPick}
        onpick={(c) => (palette.cheekPick = c)}
      />
    </div>

    {#if palette.cheekPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          value={palette.cheekPick}
          onchange={(c) => palette.updateColor('cheekPick', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
