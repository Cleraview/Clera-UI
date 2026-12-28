import { useLayoutEffect, useRef, useState } from 'react'
import {
  applyTextEdit,
  backspaceIndent,
  deleteEmptyPair,
  indentLines,
  newlineWithIndent,
  outdentLines,
  typeCharacter,
  type Selection,
  type TextEdit,
} from '@/blocks/playground/json-editor/_utils/editing'

interface UseCodeEditingOptions {
  value: string
  getTextarea: () => HTMLTextAreaElement | null
  onChange: (value: string) => void
}

type KeyEvent = React.KeyboardEvent<HTMLTextAreaElement>

const hasModifier = (event: KeyEvent) =>
  event.ctrlKey || event.metaKey || event.altKey

const isTypedCharacter = (event: KeyEvent) =>
  event.key.length === 1 && !event.ctrlKey && !event.metaKey

const isFocusToggle = (event: KeyEvent) =>
  event.key.toLowerCase() === 'm' &&
  event.ctrlKey &&
  !event.metaKey &&
  !event.altKey &&
  !event.shiftKey

const editFor = (
  event: KeyEvent,
  text: string,
  selection: Selection,
  tabMovesFocus: boolean
): TextEdit | null => {
  if (event.nativeEvent.isComposing) return null
  if (isTypedCharacter(event)) return typeCharacter(text, selection, event.key)
  if (hasModifier(event)) return null
  if (event.key === 'Tab' && !tabMovesFocus)
    return event.shiftKey
      ? outdentLines(text, selection)
      : indentLines(text, selection)
  if (event.key === 'Enter' && !event.shiftKey)
    return newlineWithIndent(text, selection)
  if (event.key === 'Backspace')
    return deleteEmptyPair(text, selection) ?? backspaceIndent(text, selection)
  return null
}

const insertNatively = (textarea: HTMLTextAreaElement, edit: TextEdit) => {
  const ownerDocument = textarea.ownerDocument
  if (typeof ownerDocument.execCommand !== 'function') return false
  textarea.setSelectionRange(edit.from, edit.to)
  if (!edit.insert) return ownerDocument.execCommand('delete')
  return ownerDocument.execCommand('insertText', false, edit.insert)
}

export const useCodeEditing = ({
  value,
  getTextarea,
  onChange,
}: UseCodeEditingOptions) => {
  const [tabMovesFocus, setTabMovesFocus] = useState(false)
  const pendingSelection = useRef<Selection | null>(null)

  useLayoutEffect(() => {
    const selection = pendingSelection.current
    const textarea = getTextarea()
    if (!selection || !textarea) return
    pendingSelection.current = null
    textarea.setSelectionRange(selection.start, selection.end)
  }, [value, getTextarea])

  const apply = (textarea: HTMLTextAreaElement, edit: TextEdit) => {
    const nextText = applyTextEdit(textarea.value, edit)
    if (nextText === textarea.value) {
      textarea.setSelectionRange(edit.selection.start, edit.selection.end)
      return
    }
    pendingSelection.current = edit.selection
    if (insertNatively(textarea, edit)) {
      textarea.setSelectionRange(edit.selection.start, edit.selection.end)
      return
    }
    onChange(nextText)
  }

  const onKeyDown = (event: KeyEvent) => {
    if (isFocusToggle(event)) {
      event.preventDefault()
      setTabMovesFocus(current => !current)
      return true
    }
    const textarea = event.currentTarget
    const selection = {
      start: textarea.selectionStart,
      end: textarea.selectionEnd,
    }
    const edit = editFor(event, textarea.value, selection, tabMovesFocus)
    if (!edit) return false
    event.preventDefault()
    apply(textarea, edit)
    return true
  }

  return { tabMovesFocus, onKeyDown }
}
