<script lang="ts">
  import { LIP_FAMILIES } from '$lib/color/makeup'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
</script>

<section class="space-y-6">
  <h2 class="text-lg font-semibold">Step 5. 化粧</h2>

  <div class="space-y-3">
    <h3 class="text-sm font-medium">リップ</h3>
    <div class="flex flex-wrap gap-2">
      {#each LIP_FAMILIES as family (family)}
        <button
          type="button"
          onclick={() => (palette.lipFamily = family)}
          class="rounded-md border border-border px-3 py-1.5 text-sm transition"
          class:bg-primary={palette.lipFamily === family}
          class:text-primary-foreground={palette.lipFamily === family}
          class:bg-secondary={palette.lipFamily !== family}
        >
          {family}
        </button>
      {/each}
    </div>
    <CandidateGrid
      candidates={palette.lipChoices}
      selected={palette.lipPick}
      onpick={(c) => (palette.lipPick = c)}
    />
    {#if palette.lipPick}
      <FineTuner value={palette.lipPick} onchange={(c) => palette.updateColor('lipPick', c)} />
    {/if}
  </div>

  <div class="space-y-3">
    <h3 class="text-sm font-medium">チーク</h3>
    <CandidateGrid
      candidates={palette.cheekChoices}
      selected={palette.cheekPick}
      onpick={(c) => (palette.cheekPick = c)}
    />
    {#if palette.cheekPick}
      <FineTuner
        value={palette.cheekPick}
        onchange={(c) => palette.updateColor('cheekPick', c)}
      />
    {/if}
  </div>

  <div class="space-y-3">
    <h3 class="text-sm font-medium">アイシャドウ</h3>
    <CandidateGrid
      candidates={palette.eyeshadowChoices}
      selected={palette.eyeshadowPick}
      onpick={(c) => (palette.eyeshadowPick = c)}
    />
    {#if palette.eyeshadowPick}
      <FineTuner
        value={palette.eyeshadowPick}
        onchange={(c) => palette.updateColor('eyeshadowPick', c)}
      />
    {/if}
  </div>

  <div class="space-y-3">
    <h3 class="text-sm font-medium">フェイスペイント</h3>
    <CandidateGrid
      candidates={palette.facepaintChoices}
      selected={palette.facepaintPick}
      onpick={(c) => (palette.facepaintPick = c)}
    />
    {#if palette.facepaintPick}
      <FineTuner
        value={palette.facepaintPick}
        onchange={(c) => palette.updateColor('facepaintPick', c)}
      />
    {/if}
  </div>
</section>
