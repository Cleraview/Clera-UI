'use client'

import { useCallback, useRef, useState } from 'react'
import { useReducedMotion } from '@clera/ui'
import { gsap, Observer, ScrollTrigger, useGSAP } from '~/utils/motion/gsap'

const STAGE_TOP = 96

export const usePinnedSteps = (count: number) => {
  const track = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const go = useRef<(index: number) => void>(() => {})
  const current = useRef(0)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      let moving = false
      let settled = true
      let armed = false
      let arming = 0
      let lastDelta = 0
      let observer: Observer | null = null

      const armAfter = (ms: number) => {
        armed = false
        window.clearTimeout(arming)
        arming = window.setTimeout(() => {
          armed = true
        }, ms)
      }

      const onWheel = (event: WheelEvent) => {
        const delta = Math.abs(event.deltaY)
        if (armed && !moving && delta > Math.max(lastDelta * 1.6, 6)) {
          settled = true
        }
        lastDelta = delta
      }

      const positionOf = (index: number) => {
        const st = trigger.current
        if (!st) return 0
        return st.start + (st.end - st.start) * ((index + 0.5) / count)
      }

      go.current = (index: number) => {
        if (!trigger.current || index < 0 || index >= count) return
        moving = true
        settled = false
        gsap.to(window, {
          scrollTo: { y: positionOf(index), autoKill: false },
          duration: reduced ? 0 : 0.75,
          ease: 'power2.inOut',
          overwrite: true,
          onComplete: () => {
            moving = false
            armAfter(200)
          },
        })
      }

      const step = (direction: number) => {
        if (moving || !settled) return
        const next = current.current + direction
        if (next < 0 || next >= count) {
          observer?.disable()
          return
        }
        go.current(next)
      }

      const enter = () => {
        requestAnimationFrame(() => {
          if (!observer || !trigger.current?.isActive) return
          settled = false
          observer.enable()
          armAfter(200)
        })
      }

      const target = fill.current ?? { progress: 0 }
      const tween = gsap.fromTo(
        target,
        fill.current ? { scaleY: 0 } : { progress: 0 },
        {
          ...(fill.current ? { scaleY: 1 } : { progress: 1 }),
          ease: 'none',
          scrollTrigger: {
            trigger: track.current,
            start: `top top+=${STAGE_TOP}`,
            end: 'bottom bottom',
            scrub: reduced ? true : 0.6,
            onUpdate: self => {
              const index = Math.min(
                count - 1,
                Math.floor(self.progress * count)
              )
              if (index === current.current) return
              current.current = index
              setActive(index)
            },
            onEnter: enter,
            onEnterBack: enter,
            onLeave: () => observer?.disable(),
            onLeaveBack: () => observer?.disable(),
          },
        }
      )
      trigger.current = tween.scrollTrigger ?? null

      if (!reduced) {
        observer = Observer.create({
          target: window,
          type: 'wheel,touch',
          wheelSpeed: -1,
          tolerance: 12,
          preventDefault: true,
          onUp: () => step(1),
          onDown: () => step(-1),
          onStopDelay: 0.2,
          onStop: () => {
            settled = true
          },
        })
        observer.disable()
        if (trigger.current?.isActive) observer.enable()
        window.addEventListener('wheel', onWheel, { passive: true })
      }

      ScrollTrigger.refresh()

      return () => {
        window.clearTimeout(arming)
        window.removeEventListener('wheel', onWheel)
        observer?.kill()
        go.current = () => {}
      }
    },
    { scope: track, dependencies: [reduced, count], revertOnUpdate: true }
  )

  const show = useCallback((index: number) => {
    if (index === current.current) return
    go.current(index)
  }, [])

  return { track, fill, active, show }
}
