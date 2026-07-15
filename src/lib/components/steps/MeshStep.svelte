<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
</script>

<section class="space-y-4">
  <div class="flex items-center justify-between">
    <h2 class="text-lg font-semibold">Step 3. メッシュ</h2>
    <label class="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={palette.meshEnabled}
        onchange={(e) => {
          palette.meshEnabled = (e.target as HTMLInputElement).checked
          if (!palette.meshEnabled) palette.meshPick = null
        }}
      />
      使う
    </label>
  </div>

  {#if !palette.hairPick}
    <p class="text-sm text-muted-foreground">先に髪の色を選んでくださいませ。</p>
  {:else if palette.meshEnabled}
    <CandidateGrid
      candidates={palette.meshChoices}
      selected={palette.meshPick}
      onpick={(c) => (palette.meshPick = c)}
    />
    {#if palette.meshPick}
      <FineTuner value={palette.meshPick} onchange={(c) => palette.updateColor('meshPick', c)} />
    {/if}
  {/if}
</section>
