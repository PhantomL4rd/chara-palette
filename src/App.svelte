<script lang="ts">
  import { ModeWatcher } from 'mode-watcher'
  import { SlidersHorizontal } from '@lucide/svelte'
  import SkinUndertoneStep from '$lib/components/steps/SkinUndertoneStep.svelte'
  import SkinLightnessStep from '$lib/components/steps/SkinLightnessStep.svelte'
  import HairColorStep from '$lib/components/steps/HairColorStep.svelte'
  import MeshToggleStep from '$lib/components/steps/MeshToggleStep.svelte'
  import MeshColorStep from '$lib/components/steps/MeshColorStep.svelte'
  import EyeStyleStep from '$lib/components/steps/EyeStyleStep.svelte'
  import EyeLeftStep from '$lib/components/steps/EyeLeftStep.svelte'
  import HeteroToggleStep from '$lib/components/steps/HeteroToggleStep.svelte'
  import EyeRightStep from '$lib/components/steps/EyeRightStep.svelte'
  import ResultStep from '$lib/components/steps/ResultStep.svelte'
  import PaletteBar from '$lib/components/PaletteBar.svelte'
  import SideDrawer from '$lib/components/SideDrawer.svelte'
  import Stepper from '$lib/components/Stepper.svelte'
  import AboutView from '$lib/components/AboutView.svelte'
  import HomeView from '$lib/components/HomeView.svelte'
  import { palette, STEPS } from '$lib/state.svelte'

  let about = $state(window.location.hash === '#about')
  function goHome() {
    palette.view = 'home'
    if (about) window.location.hash = ''
  }

  const stepKey = $derived(STEPS[palette.step].key)
</script>

<svelte:window onhashchange={() => (about = window.location.hash === '#about')} />
<ModeWatcher />

<div class="flex min-h-screen flex-col bg-background text-foreground">
  <header class="border-b border-border bg-background">
    <div class="mx-auto flex h-12 max-w-4xl items-center px-4">
      <h1 class="flex-1 text-base font-semibold">
        <button
          type="button"
          onclick={goHome}
          class="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <SlidersHorizontal class="size-5" />
          キャラクターパレット
        </button>
      </h1>
      <SideDrawer />
    </div>
  </header>

  {#if about}
    <AboutView />
  {:else if palette.view === 'home'}
    <HomeView />
  {:else}
    <Stepper />

    <main class="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
      {#if stepKey === 'skin-undertone'}
        <SkinUndertoneStep />
      {:else if stepKey === 'skin-lightness'}
        <SkinLightnessStep />
      {:else if stepKey === 'hair-color'}
        <HairColorStep />
      {:else if stepKey === 'mesh-toggle'}
        <MeshToggleStep />
      {:else if stepKey === 'mesh-color'}
        <MeshColorStep />
      {:else if stepKey === 'eye-style'}
        <EyeStyleStep />
      {:else if stepKey === 'eye-left'}
        <EyeLeftStep />
      {:else if stepKey === 'hetero-toggle'}
        <HeteroToggleStep />
      {:else if stepKey === 'eye-right'}
        <EyeRightStep />
      {:else if stepKey === 'result'}
        <ResultStep />
      {/if}
    </main>

    <PaletteBar />
  {/if}
</div>
