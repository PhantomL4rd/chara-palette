<script lang="ts">
  import { meshCandidates, meshModes, type MeshMode } from '$lib/color'
  import { palette } from '$lib/state.svelte'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'

  let mode = $state<MeshMode>('なじませる')
  const candidates = $derived.by(() => {
    if (!palette.hairPick) return []
    const eyes = palette.eyeLeft ? [palette.eyeLeft] : []
    if (palette.heterochromia && palette.eyeRight) eyes.push(palette.eyeRight)
    return meshCandidates(palette.hairPick, mode, eyes)
  })
</script>

<div class="space-y-6">
  <div class="flex gap-1 rounded-lg bg-secondary p-1" role="group" aria-label="メッシュの印象">
    {#each meshModes as option}
      <button
        type="button"
        class="min-h-11 flex-1 rounded-md text-sm aria-pressed:bg-card aria-pressed:font-medium aria-pressed:shadow-sm"
        aria-pressed={mode === option}
        onclick={() => (mode = option)}
      >
        {option}
      </button>
    {/each}
  </div>
  <CandidateGrid
    {candidates}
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
