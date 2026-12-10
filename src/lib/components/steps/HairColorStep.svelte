<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import { eyeImpressions } from '$lib/color'
  import * as Select from '$lib/components/ui/select'
  import CandidateGrid from '../CandidateGrid.svelte'
  import FineTuner from '../FineTuner.svelte'
  import MeshColorPicker from './MeshColorPicker.svelte'
  import StepShell from '../StepShell.svelte'

  const options = $derived([
    {
      value: 'inherit',
      label: `瞳と同じ印象（${palette.eyeStyle === '華やか' ? 'ビビッド' : eyeImpressions[palette.eyeStyle]}）`,
      theme: null,
    },
    ...Object.values(eyeImpressions).map((theme) => ({
      value: theme,
      label: theme === '鮮やか' ? 'ビビッド' : theme,
      theme,
    })),
  ])
</script>

<StepShell
  title="髪の色"
  canGoNext={!!palette.hairPick && (!palette.meshEnabled || !!palette.meshPick)}
>
  <div class="space-y-6">
    <div class="flex items-center gap-3">
      <label for="hair-impression" class="text-sm font-medium">髪の印象</label>
      <Select.Root
        type="single"
        value={palette.hairOverride ?? 'inherit'}
        onValueChange={(value) => {
          const option = options.find((option) => option.value === value)
          if (option) palette.hairOverride = option.theme
        }}
      >
        <Select.Trigger id="hair-impression" class="min-w-48 bg-card">
          {options.find((option) => option.theme === palette.hairOverride)?.label}
        </Select.Trigger>
        <Select.Content>
          {#each options as option (option.value)}
            <Select.Item value={option.value} label={option.label} />
          {/each}
        </Select.Content>
      </Select.Root>
    </div>
    <section>
      <h3 class="mb-2 text-sm font-medium">この肌になじむ色</h3>
      <CandidateGrid
        candidates={palette.hairSuggestions}
        selected={palette.hairPick}
        onpick={(c) => palette.pick('hairPick', c)}
      />
    </section>
    <section>
      <h3 class="mb-2 text-sm font-medium">この肌になじむモノトーン</h3>
      <CandidateGrid
        candidates={palette.neutralSuggestions}
        selected={palette.hairPick}
        onpick={(c) => palette.pick('hairPick', c)}
      />
    </section>
    <details>
      <summary class="mb-2 cursor-pointer text-sm text-muted-foreground">ほかの色を見る</summary>
      <CandidateGrid
        candidates={palette.hairChoices}
        selected={palette.hairPick}
        onpick={(c) => palette.pick('hairPick', c)}
      />
    </details>

    {#if palette.hairPick}
      <div>
        <div class="mb-2 text-xs text-muted-foreground">微調整</div>
        <FineTuner
          anchor={palette.anchors.hairPick ?? palette.hairPick}
          value={palette.hairPick}
          onchange={(c) => palette.updateColor('hairPick', c)}
        />
      </div>
    {/if}
    {#if palette.hairPick}
      <button
        type="button"
        class="min-h-12 rounded-md border border-border bg-secondary px-4 text-sm hover:bg-accent"
        aria-expanded={palette.meshEnabled}
        aria-controls="mesh-colors"
        onclick={() => (palette.meshEnabled = !palette.meshEnabled)}
      >
        {palette.meshEnabled ? 'メッシュを外す' : '＋メッシュを追加'}
      </button>
      <section id="mesh-colors" hidden={!palette.meshEnabled}>
        {#if palette.meshEnabled}
          <h3 class="mb-3 font-medium">メッシュの色</h3>
          <MeshColorPicker />
        {/if}
      </section>
    {/if}
  </div>
</StepShell>
