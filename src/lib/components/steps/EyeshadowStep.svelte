<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="アイシャドウ"
  subtitle="肌に合う候補から選ぶ"
  canSkip={palette.eyeshadowPick === null}
  canGoNext={palette.eyeshadowPick !== null}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">候補（6色）</div>
      <CandidateGrid
        candidates={palette.eyeshadowChoices}
        selected={palette.eyeshadowPick}
        onpick={(c) => (palette.eyeshadowPick = c)}
      />
    </div>

    {#if palette.eyeshadowPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          value={palette.eyeshadowPick}
          onchange={(c) => palette.updateColor('eyeshadowPick', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
