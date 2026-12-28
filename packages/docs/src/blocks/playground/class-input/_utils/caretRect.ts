import {
  toAnchorRect,
  type AnchorRect,
} from '@/blocks/playground/class-input/_hooks/useClassAutocomplete'

const charWidths = new Map<string, number>()

const charWidthFor = (element: HTMLElement, font: string) => {
  const cached = charWidths.get(font)
  if (cached) return cached
  const probe = element.ownerDocument.createElement('span')
  probe.textContent = 'M'.repeat(20)
  probe.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${font}`
  element.ownerDocument.body.appendChild(probe)
  const width = probe.getBoundingClientRect().width / 20
  probe.remove()
  if (width) charWidths.set(font, width)
  return width
}

export const textareaCaretRect = (
  element: HTMLInputElement | HTMLTextAreaElement,
  caret: number
): AnchorRect => {
  const style = element.ownerDocument.defaultView?.getComputedStyle(element)
  const before = element.value.slice(0, caret)
  const line = before.split('\n').length - 1
  const column = before.length - before.lastIndexOf('\n') - 1
  const lineHeight = parseFloat(style?.lineHeight ?? '') || 20
  const rect = element.getBoundingClientRect()
  return toAnchorRect({
    left:
      rect.left +
      (parseFloat(style?.paddingLeft ?? '') || 0) +
      column * charWidthFor(element, style?.font ?? ''),
    top:
      rect.top + (parseFloat(style?.paddingTop ?? '') || 0) + line * lineHeight,
    width: 1,
    height: lineHeight,
  })
}
