<script lang="ts">
  import { toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'

  import { tuningBounds, hueOffset } from '$lib/color/tuning'

  type Props = {
    anchor: Oklch
    value: Oklch
    onchange: (color: Oklch) => void
  }

  let { anchor, value, onchange }: Props = $props()

  const bounds = $derived(tuningBounds(anchor, value))

  function update(patch: Partial<Oklch>) {
    const next = { ...value, ...patch }
    const { minC, maxC } = tuningBounds(anchor, next)
    onchange({ ...next, c: Math.max(minC, Math.min(next.c, maxC)) })
  }
</script>

<div class="space-y-3 rounded-md border border-border bg-card p-4">
  <div class="flex items-center gap-3">
    <span
      class="h-10 w-10 shrink-0 rounded-md border border-border"
      style:background-color={toHex(value)}
    ></span>
    <span class="text-sm text-muted-foreground">選択中の色</span>
  </div>

  <label class="block text-xs text-muted-foreground">
    L (明るさ) <span class="ml-2">{value.l.toFixed(3)}</span>
    <input
      type="range"
      min={bounds.minL}
      max={bounds.maxL}
      step="0.001"
      value={value.l}
      oninput={(e) => update({ l: (e.target as HTMLInputElement).valueAsNumber })}
      class="mt-1 block w-full"
    />
  </label>

  <label class="block text-xs text-muted-foreground">
    C (彩度) <span class="ml-2">{value.c.toFixed(3)}</span>
    <input
      type="range"
      min={bounds.minC}
      max={bounds.maxC}
      disabled={bounds.minC === bounds.maxC}
      step="0.001"
      value={value.c}
      oninput={(e) => update({ c: (e.target as HTMLInputElement).valueAsNumber })}
      class="mt-1 block w-full"
    />
  </label>

  <label class="block text-xs text-muted-foreground">
    H (色相) <span class="ml-2">{value.h.toFixed(1)}°</span>
    <input
      type="range"
      min={-bounds.hueRadius}
      max={bounds.hueRadius}
      aria-valuetext={`${value.h.toFixed(1)}度`}
      step="0.5"
      value={hueOffset(anchor.h, value.h)}
      oninput={(e) =>
        update({ h: (anchor.h + (e.target as HTMLInputElement).valueAsNumber + 360) % 360 })}
      class="mt-1 block w-full"
    />
  </label>
</div>
