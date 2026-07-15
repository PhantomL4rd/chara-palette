<script lang="ts">
  import { palette } from '$lib/state.svelte'
  import BigButton from '../BigButton.svelte'
  import StepShell from '../StepShell.svelte'
</script>

<StepShell title="メッシュ" subtitle="髪に色を挿しますか">
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
    <BigButton selected={palette.meshEnabled === true} onclick={() => (palette.meshEnabled = true)}>
      <span>使う</span>
    </BigButton>
    <BigButton
      selected={palette.meshEnabled === false}
      onclick={() => {
        palette.meshEnabled = false
        palette.meshPick = null
      }}
    >
      <span>使わない</span>
    </BigButton>
  </div>
</StepShell>
