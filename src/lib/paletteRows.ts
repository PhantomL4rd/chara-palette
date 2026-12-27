import { skinToOklch, toHex, type Oklch } from './color'
import type { SavedState } from './storage'

export function paletteRows(state: SavedState) {
  const rows: { label: string; hex: string; flex: number }[] = []
  function add(label: string, color: Oklch | null, flex: number) {
    if (color) rows.push({ label, hex: toHex(color), flex })
  }
  add(
    '肌',
    skinToOklch({
      customSkin: state.customSkin,
      lightness: state.skinLightness,
      undertone: state.skinUndertone,
    }),
    60,
  )
  add('髪', state.hairPick, 30)
  if (state.meshEnabled) add('メッシュ', state.meshPick, 5)
  add(state.heterochromia ? '瞳（左）' : '瞳', state.eyeLeft, 3)
  if (state.heterochromia) add('瞳（右）', state.eyeRight, 3)
  return rows
}
