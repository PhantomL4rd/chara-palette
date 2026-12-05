<script lang="ts">
  import { toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'
  import Swatch from './Swatch.svelte'

  type Props = {
    candidates: Oklch[]
    selected?: Oklch | null
    onpick: (color: Oklch) => void
    columns?: number
  }

  let { candidates, selected, onpick, columns = 6 }: Props = $props()

  function isSame(a: Oklch, b: Oklch | null | undefined): boolean {
    if (!b) return false
    return toHex(a) === toHex(b)
  }
</script>

<div class="grid gap-2" style:grid-template-columns={`repeat(${columns}, minmax(0, 1fr))`}>
  {#each candidates as color, i (i)}
    <Swatch
      description={`候補 ${i + 1}（明るさ ${color.l.toFixed(2)}、彩度 ${color.c.toFixed(2)}、色相 ${Math.round(color.h)}°）`}
      {color}
      selected={isSame(color, selected)}
      onclick={() => onpick(color)}
    />
  {/each}
</div>
