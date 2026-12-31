const pixels = (value: string) => parseFloat(value) || 0

export const sectionInset = (
  section: HTMLElement,
  scroller: HTMLElement | null,
  offset: number
) => {
  const scrolling = scroller ?? document.documentElement
  const reserved =
    pixels(getComputedStyle(section).scrollMarginTop) +
    pixels(getComputedStyle(scrolling).scrollPaddingTop)
  return Math.max(offset, reserved)
}
