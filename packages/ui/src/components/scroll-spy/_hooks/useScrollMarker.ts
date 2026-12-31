import { type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import {
  fillMarker,
  readLinkBox,
  stretchMarker,
} from '@/components/scroll-spy/_utils'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import type { ScrollSpyVariant } from '@/components/scroll-spy/types'
import type { ScrollSpyProgress } from '@/hooks/layout/use-scroll-spy'

const readBoxes = (root: HTMLElement) =>
  Array.from(
    root.querySelectorAll<HTMLElement>('[data-scroll-spy-target]')
  ).map(link => readLinkBox(root, link))

const matchDotSize = (
  root: HTMLElement,
  marker: HTMLElement,
  index: number
) => {
  const dots = root.querySelectorAll<HTMLElement>('[data-slot="dot"]')
  const size = dots[index]?.offsetWidth ?? 0
  marker.style.setProperty('--ds-scroll-spy-size', `${size}px`)
  return marker.offsetWidth
}

export const useScrollMarker = (
  rootRef: RefObject<HTMLElement | null>,
  variant: ScrollSpyVariant
) => {
  const markerRef = useRef<HTMLSpanElement>(null)
  const lastProgress = useRef<ScrollSpyProgress | null>(null)
  const [markedIndex, setMarkedIndex] = useState(0)
  const isReducedMotion = useReducedMotion()
  const followsScroll = variant === 'dots' || variant === 'progress'

  const draw = useCallback(
    (progress: ScrollSpyProgress) => {
      lastProgress.current = progress
      const root = rootRef.current
      const marker = markerRef.current
      if (!followsScroll || !root || !marker) return
      const boxes = readBoxes(root)
      if (!boxes[progress.index]) return
      const { index, top, height } =
        variant === 'dots'
          ? stretchMarker(
              boxes,
              progress,
              matchDotSize(root, marker, progress.index),
              isReducedMotion
            )
          : fillMarker(boxes, progress)
      marker.style.setProperty('--ds-scroll-spy-top', `${top}px`)
      marker.style.setProperty('--ds-scroll-spy-height', `${height}px`)
      setMarkedIndex(index)
    },
    [rootRef, variant, followsScroll, isReducedMotion]
  )

  useEffect(() => {
    const redraw = () => {
      if (lastProgress.current) draw(lastProgress.current)
    }
    redraw()
    const root = rootRef.current
    if (!followsScroll || !root || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(redraw)
    observer.observe(root)
    return () => observer.disconnect()
  }, [draw, followsScroll, rootRef])

  return { markerRef, markedIndex, draw }
}
