<script lang="ts">
  import { toHex } from '$lib/color'
  import { palette } from '$lib/state.svelte'

  type Segment = { label: string; hex: string; flex: number }

  const segments = $derived.by<Segment[]>(() => {
    const arr: Segment[] = [{ label: '肌', hex: toHex(palette.skin), flex: 60 }]
    if (palette.hairPick) arr.push({ label: '髪', hex: toHex(palette.hairPick), flex: 30 })
    if (palette.meshPick) arr.push({ label: 'メッシュ', hex: toHex(palette.meshPick), flex: 5 })
    if (palette.eyeLeft) arr.push({ label: '目', hex: toHex(palette.eyeLeft), flex: 3 })
    if (palette.eyeRight) arr.push({ label: '目(右)', hex: toHex(palette.eyeRight), flex: 3 })
    if (palette.lipPick) arr.push({ label: 'リップ', hex: toHex(palette.lipPick), flex: 2 })
    if (palette.cheekPick) arr.push({ label: 'チーク', hex: toHex(palette.cheekPick), flex: 2 })
    if (palette.eyeshadowPick)
      arr.push({ label: 'アイシャドウ', hex: toHex(palette.eyeshadowPick), flex: 2 })
    if (palette.facepaintPick)
      arr.push({ label: 'ペイント', hex: toHex(palette.facepaintPick), flex: 2 })
    return arr
  })
</script>

<div
  class="sticky bottom-0 z-10 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/70"
>
  <div class="mx-auto max-w-6xl px-6 py-3">
    <div class="mb-2 text-xs text-muted-foreground">プレビュー（面積比）</div>
    <div class="flex h-10 w-full overflow-hidden rounded-md border border-border">
      {#each segments as seg (seg.label)}
        <div
          class="flex items-center justify-center text-[10px] font-medium"
          style:flex-grow={seg.flex}
          style:background-color={seg.hex}
          title={`${seg.label} ${seg.hex}`}
        >
          <span
            class="text-black"
            style="text-shadow: -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff;"
            >{seg.label}</span
          >
        </div>
      {/each}
    </div>
  </div>
</div>
