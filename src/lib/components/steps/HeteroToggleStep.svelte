<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="異色目" subtitle="左右で違う色にしますか" autoAdvance>
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
    <BigButton
      selected={palette.heterochromia === true}
      onclick={() => {
        palette.heterochromia = true
        palette.next()
      }}
    >
      <span>異色目にする</span>
    </BigButton>
    <BigButton
      selected={palette.heterochromia === false}
      onclick={() => {
        palette.heterochromia = false
        palette.eyeRight = null
        palette.next()
      }}
    >
      <span>同じ色にする</span>
    </BigButton>
  </div>
</StepShell>
