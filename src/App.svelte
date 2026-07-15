<script lang="ts">
  import { ModeWatcher, toggleMode } from 'mode-watcher'
  import SkinStep from '$lib/components/steps/SkinStep.svelte'
  import HairStep from '$lib/components/steps/HairStep.svelte'
  import MeshStep from '$lib/components/steps/MeshStep.svelte'
  import EyeStep from '$lib/components/steps/EyeStep.svelte'
  import LipStep from '$lib/components/steps/LipStep.svelte'
  import CheekStep from '$lib/components/steps/CheekStep.svelte'
  import EyeshadowStep from '$lib/components/steps/EyeshadowStep.svelte'
  import FacepaintStep from '$lib/components/steps/FacepaintStep.svelte'
  import ResultStep from '$lib/components/steps/ResultStep.svelte'
  import PaletteBar from '$lib/components/PaletteBar.svelte'
  import { palette, STEPS } from '$lib/state.svelte'

  const stepKey = $derived(STEPS[palette.step].key)
</script>

<ModeWatcher />

<div class="flex min-h-screen flex-col bg-background text-foreground">
  <header class="border-b border-border">
    <div class="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
      <div>
        <h1 class="text-xl font-semibold">chara-palette</h1>
        <p class="text-xs text-muted-foreground">キャラクターの髪・肌・目の配色ジェネレータ</p>
      </div>
      <button
        type="button"
        onclick={toggleMode}
        class="rounded-md border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground hover:bg-accent"
      >
        テーマ切替
      </button>
    </div>
  </header>

  <main class="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
    {#if stepKey === 'skin'}
      <SkinStep />
    {:else if stepKey === 'hair'}
      <HairStep />
    {:else if stepKey === 'mesh'}
      <MeshStep />
    {:else if stepKey === 'eye'}
      <EyeStep />
    {:else if stepKey === 'lip'}
      <LipStep />
    {:else if stepKey === 'cheek'}
      <CheekStep />
    {:else if stepKey === 'eyeshadow'}
      <EyeshadowStep />
    {:else if stepKey === 'facepaint'}
      <FacepaintStep />
    {:else if stepKey === 'result'}
      <ResultStep />
    {/if}
  </main>

  <PaletteBar />
</div>
