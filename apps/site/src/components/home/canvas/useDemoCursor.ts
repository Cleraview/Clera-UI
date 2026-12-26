import { useCallback, useRef } from 'react'
import type React from 'react'
import type { DemoCursorRefs } from './DemoCursor'
import type { Playback } from './playback'

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'

interface Point {
  x: number
  y: number
}

export const useDemoCursor = (
  stage: React.RefObject<HTMLDivElement | null>,
  playback: React.RefObject<Playback | null>,
  reduced: boolean
) => {
  const cursor = useRef<HTMLDivElement>(null)
  const arrow = useRef<SVGSVGElement>(null)
  const ripple = useRef<HTMLSpanElement>(null)
  const position = useRef<Point>({ x: -80, y: 360 })
  const refs: DemoCursorRefs = { cursor, arrow, ripple }

  const run = useCallback(
    async (animation: Animation | undefined) => {
      const current = playback.current
      if (!animation || !current) return
      await current.track(animation)
    },
    [playback]
  )

  const dwell = useCallback(
    async (ms: number) => {
      await playback.current?.gate()
      await run(
        cursor.current?.animate([], { duration: reduced ? ms * 1.5 : ms })
      )
    },
    [playback, reduced, run]
  )

  const moveTo = useCallback(
    async (target: string) => {
      await playback.current?.gate()
      const stageEl = stage.current
      const cursorEl = cursor.current
      const targetEl = stageEl?.querySelector(`[data-demo-target="${target}"]`)
      if (!stageEl || !cursorEl || !targetEl) return
      const box = stageEl.getBoundingClientRect()
      const rect = targetEl.getBoundingClientRect()
      const next = {
        x: rect.left - box.left + rect.width * 0.55,
        y: rect.top - box.top + rect.height * 0.6,
      }
      const from = position.current
      const to = `translate(${next.x}px, ${next.y}px)`
      position.current = next
      if (reduced) {
        cursorEl.style.transform = to
        return
      }
      const distance = Math.hypot(next.x - from.x, next.y - from.y)
      const animation = cursorEl.animate(
        [
          { transform: `translate(${from.x}px, ${from.y}px)` },
          { transform: to },
        ],
        {
          duration: Math.min(1300, 450 + distance * 0.9),
          easing: EASE,
          fill: 'forwards',
        }
      )
      await run(animation)
      cursorEl.style.transform = to
      animation.cancel()
    },
    [playback, reduced, run, stage]
  )

  const click = useCallback(async () => {
    await playback.current?.gate()
    if (reduced) return
    void run(
      ripple.current?.animate(
        [
          { transform: 'scale(0.4)', opacity: 0.7 },
          { transform: 'scale(2.2)', opacity: 0 },
        ],
        { duration: 520, easing: 'ease-out' }
      )
    ).catch(() => undefined)
    await run(
      arrow.current?.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(0.82)' },
          { transform: 'scale(1)' },
        ],
        { duration: 260, easing: 'ease-in-out' }
      )
    )
  }, [playback, reduced, run])

  return { refs, moveTo, click, dwell }
}
