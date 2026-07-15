<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="フェイスペイント"
  subtitle="使わない場合はスキップ"
  canSkip={palette.facepaintPick === null}
  canGoNext={palette.facepaintPick !== null}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">候補（6色）</div>
      <CandidateGrid
        candidates={palette.facepaintChoices}
        selected={palette.facepaintPick}
        onpick={(c) => (palette.facepaintPick = c)}
      />
    </div>

    {#if palette.facepaintPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          value={palette.facepaintPick}
          onchange={(c) => palette.updateColor('facepaintPick', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
