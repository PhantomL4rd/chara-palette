<script lang="ts">
  import { LIP_FAMILIES } from '$lib/color/makeup'
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="リップの系統" subtitle="どんなリップにしますか" autoAdvance>
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
    {#each LIP_FAMILIES as f (f)}
      <BigButton
        selected={palette.lipFamily === f}
        onclick={() => {
          palette.lipFamily = f
          palette.next()
        }}
      >
        <span>{f}</span>
      </BigButton>
    {/each}
  </div>
</StepShell>
