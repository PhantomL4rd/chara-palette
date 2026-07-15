<script lang="ts">
  import { skinToOklch, toHex } from '$lib/color'
  import { SKIN_L_MAX, SKIN_L_MIN, SKIN_PRESETS } from '$lib/color/skin'
  import { palette } from '$lib/state.svelte'
  import StepShell from '../StepShell.svelte'

  const preview = $derived(
    toHex(skinToOklch({ lightness: palette.skinLightness, undertone: palette.skinUndertone })),
  )

  const nearest = $derived(
    SKIN_PRESETS.reduce((prev, cur) =>
      Math.abs(cur.l - palette.skinLightness) < Math.abs(prev.l - palette.skinLightness)
        ? cur
        : prev,
    ),
  )
</script>

<StepShell title="肌の明るさ" subtitle="スライダーで焦げ具合を調整">
  <div class="space-y-6">
    <div class="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
      <span
        class="h-20 w-20 shrink-0 rounded-md border border-border"
        style:background-color={preview}
      ></span>
      <div class="flex flex-col">
        <span class="text-lg font-medium">{nearest.label}</span>
        <code class="text-xs text-muted-foreground">{preview}</code>
      </div>
    </div>

    <div>
      <div class="mb-2 flex justify-between text-xs text-muted-foreground">
        <span>焦げ</span>
        <span>明るい</span>
      </div>
      <input
        type="range"
        min={SKIN_L_MIN}
        max={SKIN_L_MAX}
        step="0.01"
        bind:value={palette.skinLightness}
        class="w-full"
      />
      <div class="mt-2 flex justify-between text-[10px] text-muted-foreground">
        {#each [...SKIN_PRESETS].reverse() as p (p.l)}
          <button
            type="button"
            onclick={() => (palette.skinLightness = p.l)}
            class="hover:text-foreground"
          >
            {p.label}
          </button>
        {/each}
      </div>
    </div>
  </div>
</StepShell>
