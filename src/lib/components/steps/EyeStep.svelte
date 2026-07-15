<script lang="ts">
  import type { EyeRelation } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import StepShell from '../StepShell.svelte'

  const relations: EyeRelation[] = ['髪と同じ', '少し鮮やか', 'コントラスト強め']
</script>

<StepShell
  title="目の色"
  subtitle="髪との関係性を選び、色を選ぶ"
  canGoNext={palette.eyeLeft !== null && (!palette.heterochromia || palette.eyeRight !== null)}
>
  <div class="space-y-6">
    <div>
      <div class="mb-2 text-xs text-muted-foreground">髪との関係</div>
      <div class="flex gap-2">
        {#each relations as rel (rel)}
          <button
            type="button"
            onclick={() => (palette.eyeRelation = rel)}
            class="rounded-md border border-border px-3 py-1.5 text-sm transition"
            class:bg-primary={palette.eyeRelation === rel}
            class:text-primary-foreground={palette.eyeRelation === rel}
            class:bg-secondary={palette.eyeRelation !== rel}
          >
            {rel}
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
