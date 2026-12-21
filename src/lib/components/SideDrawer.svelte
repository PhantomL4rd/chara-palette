<script lang="ts">
  import { FileText, Home, Info, Menu, MessageCircle, VenetianMask, X } from '@lucide/svelte'

  let drawer: HTMLDialogElement
  const links = [
    { label: 'ホーム', icon: Home, href: 'https://pl4rd.com/' },
    { label: '利用規約', icon: FileText, href: 'https://pl4rd.com/terms' },
    { label: 'プライバシーポリシー', icon: VenetianMask, href: 'https://pl4rd.com/privacy' },
    {
      label: 'お問い合わせ',
      icon: MessageCircle,
      href: 'https://contact.pl4rd.com/?service=chara-palette',
    },
  ]
</script>

<button
  type="button"
  aria-label="メニューを開く"
  aria-haspopup="dialog"
  onclick={() => drawer.showModal()}
  class="rounded-md p-2 transition-colors hover:bg-accent"
>
  <Menu class="size-6" />
</button>

<dialog
  bind:this={drawer}
  aria-labelledby="drawer-title"
  class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-card-foreground backdrop:bg-black/50"
>
  <form method="dialog" aria-hidden="true" class="absolute inset-0">
    <button type="submit" tabindex="-1" aria-label="閉じる" class="h-full w-full"></button>
  </form>
  <div class="panel absolute inset-y-0 right-0 w-64 max-w-full overflow-y-auto bg-card/90 shadow-xl">
    <div class="flex items-center justify-between border-b border-border p-4">
      <h2 id="drawer-title" class="font-bold">メニュー</h2>
      <button
        type="button"
        aria-label="メニューを閉じる"
        onclick={() => drawer.close()}
        class="rounded-md p-2 transition-colors hover:bg-accent"
      >
        <X class="size-5" />
      </button>
    </div>
    <nav class="p-2">
      <a
        href="#about"
        onclick={() => drawer.close()}
        class="flex items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors hover:bg-accent"
      >
        <Info class="size-5" />このサイトについて
      </a>
      <p class="mt-2 border-t border-border px-3 py-2 text-xs text-muted-foreground">外部リンク</p>
      {#each links as link (link.href)}
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onclick={() => drawer.close()}
          class="flex items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors hover:bg-accent"
        >
          <link.icon class="size-5" />{link.label}
        </a>
      {/each}
    </nav>
  </div>
</dialog>

<style>
  @media (prefers-reduced-motion: no-preference) {
    dialog[open] .panel {
      animation: slide-in 300ms ease-out;
    }
    @keyframes slide-in {
      from {
        transform: translateX(100%);
      }
    }
  }
</style>
