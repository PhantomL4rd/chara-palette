<script lang="ts">
  import { palette } from '$lib/state.svelte'
</script>

<div
  class="sticky bottom-0 z-10 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/70"
>
  <div class="mx-auto max-w-6xl px-6 py-3">
    <div class="mb-2 text-xs text-muted-foreground">プレビュー（面積比）</div>
    <div class="flex h-10 w-full overflow-hidden rounded-md border border-border">
      {#each palette.rows as seg (seg.label)}
        <div
          class="flex items-center justify-center text-[10px] font-medium"
          style:flex-grow={seg.flex}
          style:background-color={seg.hex}
          title={seg.label}
        >
          <span
            class="text-black"
            style="text-shadow: -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff;"
            >{seg.label}</span
          >
        </div>
      {/each}
    </div>
  </div>
</div>
