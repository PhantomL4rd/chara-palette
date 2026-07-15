<script lang="ts">
  import type { Snippet } from 'svelte'

  type Props = {
    selected?: boolean
    onclick?: () => void
    children: Snippet
  }

  let { selected = false, onclick, children }: Props = $props()
</script>

<button
  type="button"
  {onclick}
  aria-pressed={selected}
  class="flex w-full items-center gap-4 rounded-xl border-2 p-5 text-left text-lg font-medium transition"
  class:border-primary={selected}
  class:bg-primary={selected}
  class:text-primary-foreground={selected}
  class:border-border={!selected}
  class:bg-card={!selected}
  class:hover:bg-accent={!selected}
>
  {@render children()}
</button>
