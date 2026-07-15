<script lang="ts">
  import { ModeWatcher, toggleMode } from 'mode-watcher'
  import SkinStep from '$lib/components/steps/SkinStep.svelte'
  import HairStep from '$lib/components/steps/HairStep.svelte'
  import MeshStep from '$lib/components/steps/MeshStep.svelte'
  import EyeStep from '$lib/components/steps/EyeStep.svelte'
  import MakeupStep from '$lib/components/steps/MakeupStep.svelte'
  import PaletteBar from '$lib/components/PaletteBar.svelte'
</script>

<ModeWatcher />

<div class="flex min-h-screen flex-col bg-background text-foreground">
  <header class="border-b border-border">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <div>
        <h1 class="text-xl font-semibold">chara-palette</h1>
        <p class="text-xs text-muted-foreground">キャラクターの髪・肌・目の配色ジェネレータ</p>
      </div>
      <button
        type="button"
        onclick={toggleMode}
        class="rounded-md border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground hover:bg-accent"
      >
        Toggle theme
      </button>
    </div>
  </header>

  <main class="mx-auto w-full max-w-6xl flex-1 space-y-10 px-6 py-8">
    <SkinStep />
    <HairStep />
    <MeshStep />
    <EyeStep />
    <MakeupStep />
  </main>

  <PaletteBar />
</div>
