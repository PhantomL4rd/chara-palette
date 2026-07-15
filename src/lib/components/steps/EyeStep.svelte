<script lang="ts">
  import type { EyeRelation } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'

  const relations: EyeRelation[] = ['髪と同じ', '少し鮮やか', 'コントラスト強め']
</script>

<section class="space-y-4">
  <h2 class="text-lg font-semibold">Step 4. 目</h2>

  {#if !palette.hairPick}
    <p class="text-sm text-muted-foreground">先に髪の色を選んでくださいませ。</p>
  {:else}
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

    <div>
      <div class="mb-2 text-xs text-muted-foreground">左目（主）</div>
      <CandidateGrid
        candidates={palette.eyeChoices}
        selected={palette.eyeLeft}
        onpick={(c) => (palette.eyeLeft = c)}
      />
    </div>

    {#if palette.eyeLeft}
      <FineTuner value={palette.eyeLeft} onchange={(c) => palette.updateColor('eyeLeft', c)} />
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
        <FineTuner
          value={palette.eyeRight}
          onchange={(c) => palette.updateColor('eyeRight', c)}
        />
      {/if}
    {/if}
  {/if}
</section>
