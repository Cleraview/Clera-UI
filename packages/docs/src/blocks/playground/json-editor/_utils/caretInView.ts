import { textareaCaretRect } from '@/blocks/playground/class-input/_utils'

interface Box {
  top: number
  bottom: number
  left: number
  right: number
}

export const isBoxInside = (inner: Box, outer: Box) =>
  inner.top >= outer.top &&
  inner.bottom <= outer.bottom &&
  inner.left >= outer.left &&
  inner.right <= outer.right

export const isCaretInView = (
  textarea: HTMLTextAreaElement,
  frame: HTMLElement
) =>
  isBoxInside(
    textareaCaretRect(textarea, textarea.selectionStart ?? 0),
    frame.getBoundingClientRect()
  )
