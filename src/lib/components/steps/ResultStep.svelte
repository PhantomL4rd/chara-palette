<script lang="ts">
  import { toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import { addSave } from '$lib/storage'
  import StepShell from '../StepShell.svelte'

  type Row = { label: string; color: Oklch | null }

  const rows = $derived<Row[]>([
    { label: '肌', color: palette.skin },
    { label: '髪', color: palette.hairPick },
    { label: 'メッシュ', color: palette.meshPick },
    { label: '目（左）', color: palette.eyeLeft },
    { label: '目（右）', color: palette.eyeRight },
    { label: 'リップ', color: palette.lipPick },
    { label: 'チーク', color: palette.cheekPick },
    { label: 'アイシャドウ', color: palette.eyeshadowPick },
    { label: 'フェイスペイント', color: palette.facepaintPick },
  ])

  let copied = $state<string | null>(null)
  let saved = $state(false)

  async function copy(label: string, hex: string) {
    await navigator.clipboard.writeText(hex)
    copied = label
    setTimeout(() => (copied = null), 1200)
  }

  function save() {
    addSave(palette.snapshot())
    saved = true
    setTimeout(() => (saved = false), 1200)
  }
</script>

<StepShell title="完成" subtitle="HEXをコピーしてゲームに入力">
  <div class="space-y-2">
    {#each rows as row (row.label)}
      {#if row.color}
        {@const hex = toHex(row.color)}
        <div class="flex items-center gap-3 rounded-md border border-border bg-card p-3">
          <span
            class="h-10 w-10 shrink-0 rounded-md border border-border"
            style:background-color={hex}
          ></span>
          <div class="flex-1">
            <div class="text-sm font-medium">{row.label}</div>
            <code class="text-xs text-muted-foreground">{hex}</code>
          </div>
          <button
            type="button"
            onclick={() => copy(row.label, hex)}
            class="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs text-secondary-foreground hover:bg-accent"
          >
            {copied === row.label ? 'コピー済み' : 'コピー'}
          </button>
        </div>
      {/if}
    {/each}
  </div>

  <div
    class="mt-8 flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-4"
  >
    <h3 class="text-sm font-semibold">お気に入り</h3>
    <button
      type="button"
      onclick={save}
      class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
    >
      {saved ? '保存しました' : '保存'}
    </button>
  </div>

  <div class="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
    <button
      type="button"
      onclick={() => palette.back()}
      class="rounded-md border border-border bg-secondary px-4 py-2 text-sm text-secondary-foreground hover:bg-accent"
    >
      戻る
    </button>
    <button
      type="button"
      onclick={() => palette.goto(0)}
      class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
    >
      最初から
    </button>
  </div>
</StepShell>
