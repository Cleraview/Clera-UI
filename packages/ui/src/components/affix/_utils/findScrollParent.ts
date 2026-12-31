const SCROLLING = /auto|scroll|hidden|overlay/

export const findScrollParent = (element: HTMLElement): HTMLElement | null => {
  const { body, documentElement } = element.ownerDocument
  let parent = element.parentElement
  while (parent && parent !== body && parent !== documentElement) {
    if (SCROLLING.test(getComputedStyle(parent).overflowY)) return parent
    parent = parent.parentElement
  }
  return null
}
