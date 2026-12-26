'use client'

import { useRef, useState } from 'react'
import { observeResize } from './observeResize'
import { useIsomorphicLayoutEffect } from '../../utilities/use-isomorphic-layout-effect'

export interface ElementSize {
  width: number
  height: number
}

export const useElementSize = <T extends Element>() => {
  const ref = useRef<T>(null)
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 })

  useIsomorphicLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const { width, height } = el.getBoundingClientRect()
      setSize(prev =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height }
      )
    }
    update()
    return observeResize(el, update)
  }, [])

  return [ref, size] as const
}
