# chara-palette

キャラクターの髪・肌・目の配色ジェネレータ

## Stack

- Svelte 5 + Vite
- Tailwind CSS v4
- shadcn-svelte（手動セットアップ）+ Catppuccin (Latte / Macchiato)
- oxlint / oxfmt
- colorjs.io (Oklch)
- mode-watcher

## Development

```bash
bun install
bun run dev
```

### Scripts

- `bun run dev` — 開発サーバー
- `bun run build` — 本番ビルド
- `bun run preview` — ビルド確認
- `bun run check` — 型チェック
- `bun run lint` — oxlint
- `bun run fmt` — oxfmt + prettier (.svelte)
