export interface Scrollport {
  top: number
  height: number
  scrollTop: number
  maxScroll: number
  isAtEnd: boolean
}

const END_TOLERANCE = 2

export const readScrollport = (scroller: HTMLElement | null): Scrollport => {
  const target = scroller ?? document.documentElement
  const { scrollTop, clientHeight, scrollHeight } = target
  const maxScroll = scrollHeight - clientHeight
  return {
    top: scroller
      ? scroller.getBoundingClientRect().top + scroller.clientTop
      : 0,
    height: clientHeight,
    scrollTop,
    maxScroll,
    isAtEnd: scrollTop > 0 && scrollTop >= maxScroll - END_TOLERANCE,
  }
}
