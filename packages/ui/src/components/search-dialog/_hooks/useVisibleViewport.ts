import { useEffect } from 'react'

export const VIEWPORT_TOP_VAR = '--search-dialog-viewport-top'
export const VIEWPORT_HEIGHT_VAR = '--search-dialog-viewport-height'

export const useVisibleViewport = (isOpen: boolean) => {
  useEffect(() => {
    const viewport =
      typeof window === 'undefined' ? null : window.visualViewport
    if (!isOpen || !viewport) return

    const root = document.documentElement
    let frame = 0

    const write = () => {
      frame = 0
      root.style.setProperty(VIEWPORT_TOP_VAR, `${viewport.offsetTop}px`)
      root.style.setProperty(VIEWPORT_HEIGHT_VAR, `${viewport.height}px`)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write)
    }

    write()
    viewport.addEventListener('resize', schedule)
    viewport.addEventListener('scroll', schedule)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      viewport.removeEventListener('resize', schedule)
      viewport.removeEventListener('scroll', schedule)
      root.style.removeProperty(VIEWPORT_TOP_VAR)
      root.style.removeProperty(VIEWPORT_HEIGHT_VAR)
    }
  }, [isOpen])
}
