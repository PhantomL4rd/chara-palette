import type { EyeStyle, HairImpression, LipFamily, Oklch, SkinUndertone } from './color/types'

const KEY = 'chara-palette:v1:saves'

export type SavedPalette = {
  id: string
  name: string
  createdAt: string
  state: SavedState
}

export type SavedState = {
  skinLightness: number
  skinUndertone: SkinUndertone
  hairTheme: HairImpression
  hairPick: Oklch | null
  meshEnabled: boolean
  meshPick: Oklch | null
  eyeStyle: EyeStyle
  eyeLeft: Oklch | null
  heterochromia: boolean
  eyeRight: Oklch | null
  lipFamily: LipFamily
  lipPick: Oklch | null
  cheekPick: Oklch | null
  eyeshadowPick: Oklch | null
  facepaintPick: Oklch | null
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined'
}

export function loadSaves(): SavedPalette[] {
  if (!isBrowser()) return []
  const raw = localStorage.getItem(KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as SavedPalette[]
  } catch {
    return []
  }
}

function persist(saves: SavedPalette[]): void {
  if (!isBrowser()) return
  localStorage.setItem(KEY, JSON.stringify(saves))
}

export function addSave(name: string, state: SavedState): SavedPalette {
  const entry: SavedPalette = {
    id: crypto.randomUUID(),
    name: name.trim() || '無題',
    createdAt: new Date().toISOString(),
    state,
  }
  const saves = [entry, ...loadSaves()]
  persist(saves)
  return entry
}

export function removeSave(id: string): void {
  persist(loadSaves().filter((s) => s.id !== id))
}

export function renameSave(id: string, name: string): void {
  persist(loadSaves().map((s) => (s.id === id ? { ...s, name: name.trim() || '無題' } : s)))
}
