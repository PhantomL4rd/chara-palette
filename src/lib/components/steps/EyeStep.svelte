<script lang="ts">
  import type { EyeStyle } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'

  const styles: EyeStyle[] = ['自然', '華やか', 'ファンタジー']
</script>

<StepShell
  title="目の色"
  subtitle="タイプを選んで、色を選ぶ"
  canGoNext={palette.eyeLeft !== null && (!palette.heterochromia || palette.eyeRight !== null)}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">タイプ</div>
      <div class="flex gap-2">
        {#each styles as st (st)}
          <button
            type="button"
            onclick={() => (palette.eyeStyle = st)}
            class="rounded-md border border-border px-3 py-1.5 text-sm transition"
            class:bg-primary={palette.eyeStyle === st}
            class:text-primary-foreground={palette.eyeStyle === st}
            class:bg-secondary={palette.eyeStyle !== st}
          >
            {st}
          </button>
        {/each}
      </div>
    </div>

    <div>
      <div class="mb-2 text-xs text-muted-foreground">左目（主）</div>
      <CandidateGrid
        candidates={palette.eyeChoices}
        selected={palette.eyeLeft}
        onpick={(c) => (palette.eyeLeft = c)}
      />
    </div>

    {#if palette.eyeLeft}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner value={palette.eyeLeft} onchange={(c) => palette.updateColor('eyeLeft', c)} />
      </div>
    {/if}

    <label class="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={palette.heterochromia}
        onchange={(e) => {
          palette.heterochromia = (e.target as HTMLInputElement).checked
          if (!palette.heterochromia) palette.eyeRight = null
        }}
      />
      異色目にする
    </label>

    {#if palette.heterochromia}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">右目</div>
        <CandidateGrid
          candidates={palette.eyeChoices}
          selected={palette.eyeRight}
          onpick={(c) => (palette.eyeRight = c)}
        />
      </div>
      {#if palette.eyeRight}
        <div>
          <div class="mb-2 text-xs text-muted-foreground">右目 微調整</div>
          <FineTuner
            value={palette.eyeRight}
            onchange={(c) => palette.updateColor('eyeRight', c)}
          />
        </div>
      {/if}
    {/if}
  </div>
</StepShell>
