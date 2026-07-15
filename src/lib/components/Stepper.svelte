<script lang="ts">
  import { palette, SECTIONS, STEPS } from '$lib/state.svelte'

  const currentSection = $derived(STEPS[palette.step].section)
  const currentSectionIndex = $derived(SECTIONS.findIndex((s) => s.key === currentSection))
</script>

<nav aria-label="ステップ" class="border-b border-border bg-card/40">
  <ol
    class="mx-auto flex w-full max-w-4xl items-center justify-center gap-0.5 overflow-x-auto px-3 py-3"
  >
    {#each SECTIONS as section, i (section.key)}
      {@const isCurrent = section.key === currentSection}
      {@const isDone = i < currentSectionIndex}
      <li class="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onclick={() => palette.gotoSection(section.key)}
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
          <span class="whitespace-nowrap">{section.label}</span>
        </button>
        {#if i < SECTIONS.length - 1}
          <span class="text-border" aria-hidden="true">→</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
