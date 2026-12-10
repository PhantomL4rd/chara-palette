<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  let { field }: { field: 'eyeLeft' | 'eyeRight' } = $props()
</script>

<div class="space-y-6">
  <section>
    <h3 class="mb-2 text-sm font-medium">この肌になじむ色</h3>
    <CandidateGrid
      candidates={palette.eyeSuggestions}
      selected={palette[field]}
      onpick={(c) => palette.pick(field, c)}
    />
  </section>
  <section>
    <h3 class="mb-2 text-sm font-medium">この肌になじむモノトーン</h3>
    <CandidateGrid
      candidates={palette.neutralSuggestions}
      selected={palette[field]}
      onpick={(c) => palette.pick(field, c)}
    />
  </section>
  <details>
    <summary class="mb-2 cursor-pointer text-sm text-muted-foreground">ほかの色を見る</summary>
    <CandidateGrid
      candidates={palette.eyeChoices}
      selected={palette[field]}
      onpick={(c) => palette.pick(field, c)}
    />
  </details>

  {#if palette[field]}
    <div>
      <div class="mb-2 text-xs text-muted-foreground">微調整</div>
      <FineTuner
        anchor={palette.anchors[field] ?? palette[field]}
        value={palette[field]}
        onchange={(c) => palette.updateColor(field, c)}
      />
    </div>
  {/if}
</div>
