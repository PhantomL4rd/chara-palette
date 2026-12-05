<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="目の色（右）" canGoNext={palette.eyeRight !== null}>
  <div class="space-y-6">
    <section>
      <h3 class="mb-2 text-sm font-medium">この肌になじむ色</h3>
      <CandidateGrid
        candidates={palette.eyeSuggestions}
        selected={palette.eyeRight}
        onpick={(c) => palette.pick('eyeRight', c)}
      />
    </section>
    <details>
      <summary class="mb-2 cursor-pointer text-sm text-muted-foreground">ほかの色を見る</summary>
      <CandidateGrid
        candidates={palette.eyeChoices}
        selected={palette.eyeRight}
        onpick={(c) => palette.pick('eyeRight', c)}
      />
    </details>

    {#if palette.eyeRight}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          anchor={palette.anchors.eyeRight ?? palette.eyeRight}
          value={palette.eyeRight}
          onchange={(c) => palette.updateColor('eyeRight', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
