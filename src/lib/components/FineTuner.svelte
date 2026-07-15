<script lang="ts">
  import { maxChromaForLh, toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'

  type Props = {
    value: Oklch
    onchange: (color: Oklch) => void
  }

  let { value, onchange }: Props = $props()

  const maxC = $derived(maxChromaForLh(value.l, value.h))
  const clampedC = $derived(Math.min(value.c, maxC))

  function update(patch: Partial<Oklch>) {
    const next = { ...value, ...patch }
    const bound = maxChromaForLh(next.l, next.h)
    onchange({ ...next, c: Math.min(next.c, bound) })
  }
</script>

<div class="space-y-3 rounded-md border border-border bg-card p-4">
  <div class="flex items-center gap-3">
    <span
      class="h-10 w-10 shrink-0 rounded-md border border-border"
      style:background-color={toHex(value)}
    ></span>
    <code class="text-sm text-muted-foreground">{toHex(value)}</code>
  </div>

  <label class="block text-xs text-muted-foreground">
    L (明るさ) <span class="ml-2">{value.l.toFixed(3)}</span>
    <input
      type="range"
      min="0"
      max="1"
      step="0.001"
      value={value.l}
      oninput={(e) => update({ l: (e.target as HTMLInputElement).valueAsNumber })}
      class="mt-1 block w-full"
    />
  </label>

  <label class="block text-xs text-muted-foreground">
    C (彩度) <span class="ml-2">{clampedC.toFixed(3)} / max {maxC.toFixed(3)}</span>
    <input
      type="range"
      min="0"
      max={maxC.toFixed(3)}
      step="0.001"
      value={clampedC}
      oninput={(e) => update({ c: (e.target as HTMLInputElement).valueAsNumber })}
      class="mt-1 block w-full"
    />
  </label>

  <label class="block text-xs text-muted-foreground">
    H (色相) <span class="ml-2">{value.h.toFixed(1)}°</span>
    <input
      type="range"
      min="0"
      max="360"
      step="0.5"
      value={value.h}
      oninput={(e) => update({ h: (e.target as HTMLInputElement).valueAsNumber })}
      class="mt-1 block w-full"
    />
  </label>
</div>
