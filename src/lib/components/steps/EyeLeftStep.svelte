<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="目の色（左）" canGoNext={palette.eyeLeft !== null}>
  <div class="space-y-6">
    <section>
      <h3 class="mb-2 text-sm font-medium">この肌になじむ色</h3>
      <CandidateGrid
        candidates={palette.eyeSuggestions}
        selected={palette.eyeLeft}
        onpick={(c) => palette.pick('eyeLeft', c)}
      />
    </section>
    <details>
      <summary class="mb-2 cursor-pointer text-sm text-muted-foreground">ほかの色を見る</summary>
      <CandidateGrid
        candidates={palette.eyeChoices}
        selected={palette.eyeLeft}
        onpick={(c) => palette.pick('eyeLeft', c)}
      />
    </details>

    {#if palette.eyeLeft}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          anchor={palette.anchors.eyeLeft ?? palette.eyeLeft}
          value={palette.eyeLeft}
          onchange={(c) => palette.updateColor('eyeLeft', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
