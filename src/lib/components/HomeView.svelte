<script lang="ts">
  import { Palette } from '@lucide/svelte'
  import { toHex } from '$lib/color'
  import { palette } from '$lib/state.svelte'
  import { loadSaves, removeSave, type SavedPalette } from '$lib/storage'

  let saves = $state<SavedPalette[]>(loadSaves())

  function startNew() {
    palette.reset()
    palette.view = 'wizard'
  }

  function load(entry: SavedPalette) {
    palette.restore(entry.state)
    palette.view = 'wizard'
    palette.gotoSection('result')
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

<main class="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-8">
  <div class="mb-8 text-center">
    <div class="mb-4 flex justify-center -space-x-1" aria-hidden="true">
      <span
        class="h-5 w-5 rounded-full ring-2 ring-background"
        style:background-color="var(--ctp-rosewater)"
      ></span>
      <span
        class="h-5 w-5 rounded-full ring-2 ring-background"
        style:background-color="var(--ctp-peach)"
      ></span>
      <span
        class="h-5 w-5 rounded-full ring-2 ring-background"
        style:background-color="var(--ctp-sapphire)"
      ></span>
      <span
        class="h-5 w-5 rounded-full ring-2 ring-background"
        style:background-color="var(--ctp-maroon)"
      ></span>
    </div>
    <h2 class="text-2xl font-semibold">キャラクターパレット</h2>
    <p class="mt-1 text-sm text-muted-foreground">
      肌・髪・瞳・リップ——順番に選ぶだけで、あなたらしい配色が完成します
    </p>
  </div>

  <button
    type="button"
    onclick={startNew}
    class="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-base font-medium text-primary-foreground transition hover:opacity-90"
  >
    <Palette class="size-5" />
    新規作成
  </button>

  <div class="mt-8 space-y-3 rounded-lg border border-border bg-card p-4">
    <h3 class="text-sm font-semibold">保存済みパレット</h3>

    {#if saves.length === 0}
      <p class="text-sm text-muted-foreground">保存済みパレットはまだありません</p>
    {:else}
      <div class="space-y-2 pt-1">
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
              <div class="text-xs text-muted-foreground">{formatDate(s.createdAt)}</div>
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
</main>
