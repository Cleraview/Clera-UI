import { type RefObject, useCallback, useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import { nearness } from '@/components/scroll-spy/_utils'

const REACH = 64
const NEAR_VARIABLE = '--ds-scroll-spy-near'

const findTicks = (panel: HTMLElement) =>
  panel.querySelectorAll<HTMLElement>('[data-slot="tick"]')

export const useMagnifiedTicks = (panelRef: RefObject<HTMLElement | null>) => {
  const isReducedMotion = useReducedMotion()
  const pointerY = useRef<number | null>(null)
  const frame = useRef(0)

  const update = useCallback(() => {
    frame.current = 0
    const panel = panelRef.current
    const pointer = pointerY.current
    if (!panel || pointer === null) return
    const ticks = Array.from(findTicks(panel))
    const centers = ticks.map(tick => {
      const { top, height } = tick.getBoundingClientRect()
      return top + height / 2
    })
    ticks.forEach((tick, index) =>
      tick.style.setProperty(
        NEAR_VARIABLE,
        nearness(centers[index] - pointer, REACH).toFixed(3)
      )
    )
  }, [panelRef])

  const refresh = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(update)
  }, [update])

  const follow = useCallback(
    (clientY: number) => {
      if (isReducedMotion) return
      pointerY.current = clientY
      refresh()
    },
    [isReducedMotion, refresh]
  )

  const reset = useCallback(() => {
    pointerY.current = null
    cancelAnimationFrame(frame.current)
    frame.current = 0
    if (!panelRef.current) return
    findTicks(panelRef.current).forEach(tick =>
      tick.style.removeProperty(NEAR_VARIABLE)
    )
  }, [panelRef])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return { follow, refresh, reset }
}
