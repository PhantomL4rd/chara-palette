<script lang="ts">
  import { palette, STEPS } from '$lib/state.svelte'
  import type { Snippet } from 'svelte'

  type Props = {
    title: string
    subtitle?: string
    canSkip?: boolean
    nextLabel?: string
    canGoNext?: boolean
    children: Snippet
  }

  let {
    title,
    subtitle,
    canSkip = false,
    nextLabel = '次へ',
    canGoNext = true,
    children,
  }: Props = $props()

  const isFirst = $derived(palette.step === 0)
  const isLast = $derived(palette.step === STEPS.length - 1)
</script>

<div class="flex min-h-[calc(100vh-8rem)] flex-col">
  <div class="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
    <span>ステップ {palette.step + 1} / {STEPS.length}</span>
    <span class="text-border">·</span>
    <span>{title}</span>
  </div>

  <div class="mb-6">
    <h2 class="text-2xl font-semibold">{title}</h2>
    {#if subtitle}
      <p class="mt-1 text-sm text-muted-foreground">{subtitle}</p>
    {/if}
  </div>

  <div class="flex-1">
    {@render children()}
  </div>

  {#if !isLast}
    <div class="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
      <button
        type="button"
        disabled={isFirst}
        onclick={() => palette.back()}
        class="rounded-md border border-border bg-secondary px-4 py-2 text-sm text-secondary-foreground transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
      >
        戻る
      </button>

      <div class="flex gap-2">
        {#if canSkip}
          <button
            type="button"
            onclick={() => palette.next()}
            class="rounded-md border border-border bg-transparent px-4 py-2 text-sm text-muted-foreground hover:bg-accent"
          >
            スキップ
          </button>
        {/if}
        <button
          type="button"
          disabled={!canGoNext}
          onclick={() => palette.next()}
          class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  {/if}
</div>
