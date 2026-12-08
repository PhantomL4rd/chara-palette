<script lang="ts">
  import { toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'

  type Props = {
    color: Oklch
    selected?: boolean
    description: string
    label?: string
    size?: 'sm' | 'md' | 'lg'
    onclick?: () => void
  }

  let { color, selected = false, description, label, size = 'md', onclick }: Props = $props()

  const sizeClass = $derived(
    {
      sm: 'h-8 w-8',
      md: 'h-14 w-14',
      lg: 'h-20 w-20',
    }[size],
  )
</script>

<button
  type="button"
  {onclick}
  aria-pressed={selected}
  title={label ?? description}
  class="group flex flex-col items-center gap-1 rounded-md p-1 transition hover:bg-accent"
  class:cursor-default={!onclick}
>
  <span
    class="{sizeClass} max-w-full rounded-md border-2 transition"
    class:border-primary={selected}
    class:border-border={!selected}
    style:background-color={toHex(color)}
  ></span>
  {#if label}
    <span class="text-xs text-muted-foreground">{label}</span>
  {/if}
</button>
