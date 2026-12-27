import { playgroundShortcut } from '@/blocks/playground/_utils/playgroundShortcut'

const keyEvent = (
  key: string,
  target: EventTarget | null = document.body,
  modifiers: Partial<Record<'altKey' | 'ctrlKey' | 'metaKey', boolean>> = {}
) => ({
  key,
  target,
  altKey: false,
  ctrlKey: false,
  metaKey: false,
  ...modifiers,
})

describe('blocks/playground/_utils/playgroundShortcut', () => {
  it('maps F, backslash, M and R to their tools', () => {
    expect(playgroundShortcut(keyEvent('f'))).toBe('fullscreen')
    expect(playgroundShortcut(keyEvent('F'))).toBe('fullscreen')
    expect(playgroundShortcut(keyEvent('\\'))).toBe('panel')
    expect(playgroundShortcut(keyEvent('m'))).toBe('measure')
    expect(playgroundShortcut(keyEvent('R'))).toBe('rulers')
  })

  it('ignores other keys and keys with modifiers', () => {
    expect(playgroundShortcut(keyEvent('g'))).toBeNull()
    expect(
      playgroundShortcut(keyEvent('f', document.body, { metaKey: true }))
    ).toBeNull()
    expect(
      playgroundShortcut(keyEvent('f', document.body, { ctrlKey: true }))
    ).toBeNull()
  })

  it('ignores keys typed into fields', () => {
    const input = document.createElement('input')
    const editable = document.createElement('div')
    Object.defineProperty(editable, 'isContentEditable', { value: true })
    const combobox = document.createElement('button')
    combobox.setAttribute('role', 'combobox')
    expect(playgroundShortcut(keyEvent('f', input))).toBeNull()
    expect(playgroundShortcut(keyEvent('f', editable))).toBeNull()
    expect(playgroundShortcut(keyEvent('f', combobox))).toBeNull()
  })
})
