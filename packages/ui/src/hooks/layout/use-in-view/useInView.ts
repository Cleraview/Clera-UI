'use client'

import { type RefObject, useEffect, useState } from 'react'

export interface UseInViewOptions {
  once?: boolean
  rootMargin?: string
  threshold?: number | number[]
}

export const useInView = (
  ref: RefObject<Element | null>,
  { once = false, rootMargin, threshold }: UseInViewOptions = {}
) => {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { rootMargin, threshold }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, once, rootMargin, threshold])

  return inView
}
