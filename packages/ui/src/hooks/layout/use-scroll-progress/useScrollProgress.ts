'use client'

import { type RefObject, useEffect, useState } from 'react'

export interface UseScrollProgressOptions {
  offsetTop?: number
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export const readScrollProgress = (
  rect: { top: number; height: number },
  viewportHeight: number,
  offsetTop = 0
) => {
  const track = rect.height - (viewportHeight - offsetTop)
  if (track <= 0) return rect.top <= offsetTop ? 1 : 0
  return clamp((offsetTop - rect.top) / track)
}

export const useScrollProgress = (
  ref: RefObject<Element | null>,
  { offsetTop = 0 }: UseScrollProgressOptions = {}
) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    let pending = false
    const update = () => {
      pending = false
      const next = readScrollProgress(
        element.getBoundingClientRect(),
        window.innerHeight,
        offsetTop
      )
      setProgress(current =>
        Math.abs(current - next) < 0.001 ? current : next
      )
    }
    const schedule = () => {
      if (pending) return
      pending = true
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (pending) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ref, offsetTop])

  return progress
}
