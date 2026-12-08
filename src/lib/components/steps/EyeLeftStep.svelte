<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import * as Select from '$lib/components/ui/select'
  import EyeColorPicker from './EyeColorPicker.svelte'
  import StepShell from '../StepShell.svelte'

  const styles = [
    ['自然', 'ナチュラル'],
    ['くすみ', 'くすみ'],
    ['華やか', 'ビビッド'],
    ['ファンタジー', 'パステル'],
    ['ディープ', 'ディープ'],
  ] as const
</script>

<StepShell
  title="瞳の色"
  canGoNext={!!palette.eyeLeft && (!palette.heterochromia || !!palette.eyeRight)}
>
  <div class="space-y-6">
    <div class="flex items-center gap-3">
      <label for="eye-impression" class="text-sm font-medium">瞳の印象</label>
      <Select.Root
        type="single"
        value={palette.eyeStyle}
        onValueChange={(value) => {
          const style = styles.find(([key]) => key === value)
          if (style) palette.eyeStyle = style[0]
        }}
      >
        <Select.Trigger id="eye-impression" class="min-w-48 bg-card">
          {styles.find(([key]) => key === palette.eyeStyle)?.[1]}
        </Select.Trigger>
        <Select.Content>
          {#each styles as [value, label] (value)}
            <Select.Item {value} {label} />
          {/each}
        </Select.Content>
      </Select.Root>
    </div>
    {#if palette.heterochromia}<h3 class="font-medium">左目の色</h3>{/if}
    <EyeColorPicker field="eyeLeft" />
    <button
      type="button"
      class="min-h-12 rounded-md border border-border bg-secondary px-4 text-sm hover:bg-accent"
      aria-expanded={palette.heterochromia}
      aria-controls="right-eye"
      onclick={() => (palette.heterochromia = !palette.heterochromia)}
    >
      {palette.heterochromia ? '両目を同じ色に戻す' : '＋右目を別の色に'}
    </button>
    <section id="right-eye" hidden={!palette.heterochromia}>
      {#if palette.heterochromia}
        <h3 class="mb-3 font-medium">右目の色</h3>
        <EyeColorPicker field="eyeRight" />
      {/if}
    </section>
  </div>
</StepShell>
