<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="メッシュの色"
  subtitle="同系色＋アクセントから選ぶ"
  canSkip={palette.meshPick === null}
  canGoNext={palette.meshPick !== null}
>
  <div class="space-y-6">
    <CandidateGrid
      candidates={palette.meshChoices}
      selected={palette.meshPick}
      onpick={(c) => palette.pick('meshPick', c)}
    />

    {#if palette.meshPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          anchor={palette.anchors.meshPick ?? palette.meshPick}
          value={palette.meshPick}
          onchange={(c) => palette.updateColor('meshPick', c)}
        />
      </div>
    {/if}
  </div>
</StepShell>
