<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell
  title="メッシュ"
  subtitle="使わない場合はスキップ"
  canSkip={!palette.meshEnabled || palette.meshPick === null}
  canGoNext={!palette.meshEnabled || palette.meshPick !== null}
>
  <div class="space-y-6">
    <label class="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={palette.meshEnabled}
        onchange={(e) => {
          palette.meshEnabled = (e.target as HTMLInputElement).checked
          if (!palette.meshEnabled) palette.meshPick = null
        }}
      />
      メッシュを使う
    </label>

    {#if palette.meshEnabled}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">候補（12色：同系色＋アクセント）</div>
        <CandidateGrid
          candidates={palette.meshChoices}
          selected={palette.meshPick}
          onpick={(c) => (palette.meshPick = c)}
        />
      </div>

      {#if palette.meshPick}
        <div>
          <div class="mb-2 text-xs text-muted-foreground">微調整</div>
          <FineTuner
            value={palette.meshPick}
            onchange={(c) => palette.updateColor('meshPick', c)}
          />
        </div>
      {/if}
    {/if}
  </div>
</StepShell>
