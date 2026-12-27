export type PlaygroundShortcut = 'fullscreen' | 'panel' | 'measure' | 'rulers'

const SHORTCUT_KEYS: Record<string, PlaygroundShortcut> = {
  f: 'fullscreen',
  F: 'fullscreen',
  '\\': 'panel',
  m: 'measure',
  M: 'measure',
  r: 'rulers',
  R: 'rulers',
}

const TYPING_ROLES = ['textbox', 'combobox', 'searchbox', 'spinbutton']

const isTypingTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return true
  return TYPING_ROLES.includes(target.getAttribute('role') ?? '')
}

interface ShortcutEvent {
  key: string
  target: EventTarget | null
  altKey: boolean
  ctrlKey: boolean
  metaKey: boolean
}

export const playgroundShortcut = (
  event: ShortcutEvent
): PlaygroundShortcut | null => {
  if (event.altKey || event.ctrlKey || event.metaKey) return null
  if (isTypingTarget(event.target)) return null
  return SHORTCUT_KEYS[event.key] ?? null
}
