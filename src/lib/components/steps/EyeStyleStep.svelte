<script lang="ts">
  import type { EyeStyle } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'

  const styles: { key: EyeStyle; label: string; caption: string }[] = [
    { key: '自然', label: 'ナチュラル', caption: 'ほどよい彩度の落ち着いた瞳' },
    { key: 'くすみ', label: 'くすみ', caption: '彩度を抑えたスモーキーな瞳' },
    { key: '華やか', label: 'ビビッド', caption: '鮮やかで発色の強い瞳' },
    { key: 'ファンタジー', label: 'パステル', caption: '明るく淡い瞳' },
    { key: 'ディープ', label: 'ディープ', caption: '暗く深みのある瞳' },
  ]
</script>

<StepShell title="目のタイプ" subtitle="どんな瞳にしますか" autoAdvance>
  <div class="space-y-3">
    {#each styles as s (s.key)}
      <BigButton
        selected={palette.eyeStyle === s.key}
        onclick={() => {
          palette.eyeStyle = s.key
          palette.next()
        }}
      >
        <span class="flex flex-col">
          <span>{s.label}</span>
          <span class="text-xs font-normal opacity-80">{s.caption}</span>
        </span>
      </BigButton>
    {/each}
  </div>
</StepShell>
