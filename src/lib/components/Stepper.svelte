<script lang="ts">
  import { palette, STEPS } from '$lib/state.svelte'
</script>

<nav aria-label="ステップ" class="border-b border-border bg-card/40">
  <ol
    class="mx-auto flex w-full max-w-4xl items-center justify-center gap-0.5 overflow-x-auto px-3 py-3"
  >
    {#each STEPS as step, i (step.key)}
      {@const isCurrent = i === palette.step}
      {@const isDone = i < palette.step}
      <li class="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onclick={() => palette.goto(i)}
          class="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs transition"
          class:text-primary={isCurrent}
          class:font-semibold={isCurrent}
          class:text-muted-foreground={!isCurrent && !isDone}
          class:text-foreground={isDone}
          class:hover:bg-accent={!isCurrent}
        >
          <span
            class="flex h-5 w-5 items-center justify-center rounded-full border text-[10px]"
            class:border-primary={isCurrent}
            class:bg-primary={isCurrent}
            class:text-primary-foreground={isCurrent}
            class:border-foreground={isDone}
            class:bg-foreground={isDone}
            class:text-background={isDone}
            class:border-border={!isCurrent && !isDone}
          >
            {isDone ? '✓' : i + 1}
          </span>
          <span class="whitespace-nowrap">{step.shortLabel}</span>
        </button>
        {#if i < STEPS.length - 1}
          <span class="text-border" aria-hidden="true">→</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
