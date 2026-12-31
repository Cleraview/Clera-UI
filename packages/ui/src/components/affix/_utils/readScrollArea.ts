export interface ScrollArea {
  top: number
  bottom: number
  canScrollUp: boolean
  canScrollDown: boolean
}

const canScroll = ({ scrollTop, clientHeight, scrollHeight }: HTMLElement) => ({
  canScrollUp: scrollTop > 0,
  canScrollDown: Math.ceil(scrollTop + clientHeight) < scrollHeight,
})

export const readScrollArea = (
  scrollParent: HTMLElement | null
): ScrollArea => {
  if (!scrollParent) {
    const root = document.documentElement
    return { top: 0, bottom: root.clientHeight, ...canScroll(root) }
  }
  const { paddingTop, paddingBottom } = getComputedStyle(scrollParent)
  const top = scrollParent.getBoundingClientRect().top + scrollParent.clientTop
  return {
    top: top + (parseFloat(paddingTop) || 0),
    bottom: top + scrollParent.clientHeight - (parseFloat(paddingBottom) || 0),
    ...canScroll(scrollParent),
  }
}
