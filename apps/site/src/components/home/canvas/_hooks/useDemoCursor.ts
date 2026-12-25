import { useCallback, useRef } from 'react'
import type React from 'react'
import type { DemoCursorRefs } from '~/components/home/canvas/DemoCursor'
import { PlaybackCancelled } from '~/components/home/canvas/_utils/playback'
import type { Playback } from '~/components/home/canvas/_utils/playback'

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'

interface Point {
  x: number
  y: number
}

const START: Point = { x: -80, y: 360 }

export const useDemoCursor = (
  stage: React.RefObject<HTMLDivElement | null>,
  playback: React.RefObject<Playback | null>,
  reduced: boolean
) => {
  const cursor = useRef<HTMLDivElement>(null)
  const arrow = useRef<SVGSVGElement>(null)
  const ripple = useRef<HTMLSpanElement>(null)
  const position = useRef<Point>(START)
  const refs: DemoCursorRefs = { cursor, arrow, ripple }

  const gate = useCallback(() => {
    const current = playback.current
    if (!current) return Promise.reject(new PlaybackCancelled())
    return current.gate()
  }, [playback])

  const run = useCallback(
    async (animation: Animation | undefined) => {
      const current = playback.current
      if (!current) {
        animation?.cancel()
        throw new PlaybackCancelled()
      }
      if (!animation) return
      await current.track(animation)
    },
    [playback]
  )

  const dwell = useCallback(
    async (ms: number) => {
      await gate()
      const clock = cursor.current ?? stage.current
      if (!clock) throw new PlaybackCancelled()
      await run(clock.animate([], { duration: reduced ? ms * 1.5 : ms }))
    },
    [gate, reduced, run, stage]
  )

  const glide = useCallback(
    async (next: Point) => {
      const cursorEl = cursor.current
      if (!cursorEl) return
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
    [reduced, run]
  )

  const moveTo = useCallback(
    async (target: string) => {
      await gate()
      const stageEl = stage.current
      const targetEl = stageEl?.querySelector(`[data-demo-target="${target}"]`)
      if (!stageEl || !targetEl) return
      const box = stageEl.getBoundingClientRect()
      const rect = targetEl.getBoundingClientRect()
      const scale = stageEl.offsetWidth ? box.width / stageEl.offsetWidth : 1
      await glide({
        x: (rect.left - box.left + rect.width * 0.55) / scale,
        y: (rect.top - box.top + rect.height * 0.6) / scale,
      })
    },
    [gate, glide, stage]
  )

  const home = useCallback(async () => {
    await gate()
    await glide(START)
  }, [gate, glide])

  const click = useCallback(async () => {
    await gate()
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
  }, [gate, reduced, run])

  return { refs, moveTo, click, dwell, home }
}
