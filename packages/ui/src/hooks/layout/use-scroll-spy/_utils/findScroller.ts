const SCROLLING = /auto|scroll|overlay/

const isScroller = (element: HTMLElement) =>
  element.scrollHeight > element.clientHeight &&
  SCROLLING.test(getComputedStyle(element).overflowY)

export const findScroller = (element: HTMLElement): HTMLElement | null => {
  const { body, documentElement } = element.ownerDocument
  let parent = element.parentElement
  while (parent && parent !== body && parent !== documentElement) {
    if (isScroller(parent)) return parent
    parent = parent.parentElement
  }
  return null
}
