import { type RefObject, useEffect, useRef, useState } from 'react'
import {
  findScrollParent,
  isStuckTo,
  readScrollArea,
} from '@/components/affix/_utils'
import type { AffixSide } from '@/components/affix/types'

interface UseStuckOptions {
  side: AffixSide
  disabled: boolean
  onStuckChange?: (isStuck: boolean) => void
}

export const useStuck = (
  ref: RefObject<HTMLElement | null>,
  { side, disabled, onStuckChange }: UseStuckOptions
) => {
  const [isStuck, setIsStuck] = useState(false)
  const reported = useRef(false)

  useEffect(() => {
    const element = ref.current
    if (!element || disabled) {
      setIsStuck(false)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const offset = parseFloat(getComputedStyle(element)[side]) || 0
      const area = readScrollArea(findScrollParent(element))
      setIsStuck(isStuckTo(side, element.getBoundingClientRect(), area, offset))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    document.addEventListener('scroll', schedule, {
      capture: true,
      passive: true,
    })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', schedule, { capture: true })
      window.removeEventListener('resize', schedule)
    }
  }, [ref, side, disabled])

  useEffect(() => {
    if (reported.current === isStuck) return
    reported.current = isStuck
    onStuckChange?.(isStuck)
  }, [isStuck, onStuckChange])

  return isStuck
}
