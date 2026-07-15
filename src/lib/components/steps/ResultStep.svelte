<script lang="ts">
  import { toHex } from '$lib/color'
  import type { Oklch } from '$lib/color/types'
  import { palette } from '$lib/state.svelte'
  import { addSave, loadSaves, removeSave, type SavedPalette } from '$lib/storage'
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
  let saveName = $state('')
  let saves = $state<SavedPalette[]>(loadSaves())

  async function copy(label: string, hex: string) {
    await navigator.clipboard.writeText(hex)
    copied = label
    setTimeout(() => (copied = null), 1200)
  }

  function save() {
    const entry = addSave(saveName || `パレット ${saves.length + 1}`, palette.snapshot())
    saves = [entry, ...saves]
    saveName = ''
  }

  function load(entry: SavedPalette) {
    palette.restore(entry.state)
    palette.goto(0)
  }

  function del(id: string) {
    removeSave(id)
    saves = saves.filter((s) => s.id !== id)
  }

  function formatDate(iso: string): string {
    const d = new Date(iso)
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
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

  <div class="mt-8 space-y-3 rounded-lg border border-border bg-card p-4">
    <h3 class="text-sm font-semibold">お気に入りに保存</h3>
    <div class="flex gap-2">
      <input
        type="text"
        bind:value={saveName}
        placeholder="名前（例: 主人公）"
        class="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm"
      />
      <button
        type="button"
        onclick={save}
        class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        保存
      </button>
    </div>

    {#if saves.length > 0}
      <div class="space-y-2 pt-2">
        <div class="text-xs text-muted-foreground">保存済み（{saves.length}件）</div>
        {#each saves as s (s.id)}
          {@const preview = [
            s.state.hairPick && toHex(s.state.hairPick),
            s.state.eyeLeft && toHex(s.state.eyeLeft),
            s.state.lipPick && toHex(s.state.lipPick),
          ].filter(Boolean) as string[]}
          <div class="flex items-center gap-2 rounded-md border border-border bg-background p-2">
            <div class="flex gap-1">
              {#each preview as hex (hex)}
                <span class="h-6 w-6 rounded-sm border border-border" style:background-color={hex}
                ></span>
              {/each}
            </div>
            <div class="flex-1 overflow-hidden">
              <div class="truncate text-sm font-medium">{s.name}</div>
              <div class="text-[10px] text-muted-foreground">{formatDate(s.createdAt)}</div>
            </div>
            <button
              type="button"
              onclick={() => load(s)}
              class="rounded-md border border-border bg-secondary px-2 py-1 text-xs hover:bg-accent"
            >
              呼び出す
            </button>
            <button
              type="button"
              onclick={() => del(s.id)}
              class="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-destructive hover:bg-accent"
            >
              削除
            </button>
          </div>
        {/each}
      </div>
    {/if}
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
