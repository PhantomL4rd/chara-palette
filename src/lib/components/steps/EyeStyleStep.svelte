<script lang="ts">
  import type { EyeStyle } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'

  const styles: { key: EyeStyle; caption: string }[] = [
    { key: '自然', caption: 'リアルなブラウン・ヘーゼル・ブルー・グレー系' },
    { key: 'くすみ', caption: '彩度を抑えたスモーキーな瞳' },
    { key: '華やか', caption: '高彩度のジュエルトーン' },
    { key: 'ファンタジー', caption: 'ルビー・バイオレット・ゴールド等' },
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
          <span>{s.key}</span>
          <span class="text-xs font-normal opacity-80">{s.caption}</span>
        </span>
      </BigButton>
    {/each}
  </div>
</StepShell>
