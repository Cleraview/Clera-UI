'use client'

import { useEffect, useRef, useState } from 'react'
import type React from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { Button, useReducedMotion } from '@clera/ui'
import { DemoCursor } from './DemoCursor'
import { DemoFrames, FRAME_EDGES, INITIAL_DEMO_STATE } from './frames'
import type { DemoState } from './frames'
import { createPlayback, PlaybackCancelled } from './playback'
import type { Playback } from './playback'
import { useConnectorPaths } from './useConnectorPaths'
import { useDemoCursor } from './useDemoCursor'

const useInView = (ref: React.RefObject<HTMLElement | null>) => {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting)
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

export const HeroCanvas: React.FC = () => {
  const stage = useRef<HTMLDivElement>(null)
  const playback = useRef<Playback | null>(null)
  const reduced = useReducedMotion()
  const inView = useInView(stage)
  const [paused, setPaused] = useState(false)
  const [state, setState] = useState<DemoState>(INITIAL_DEMO_STATE)
  const [selected, setSelected] = useState<string | null>(null)
  const connectors = useConnectorPaths(stage, FRAME_EDGES)
  const { refs, moveTo, click, dwell } = useDemoCursor(stage, playback, reduced)
  const running = inView && !paused

  useEffect(() => {
    const current = createPlayback()
    playback.current = current
    current.setRunning(false)
    const update = (patch: Partial<DemoState>) =>
      setState(previous => ({ ...previous, ...patch }))

    const script = async () => {
      await dwell(600)
      for (;;) {
        await moveTo('notify')
        setSelected('signup')
        await click()
        update({ notify: true })
        await dwell(500)
        await moveTo('create')
        await click()
        update({ created: true })
        await dwell(1100)
        update({ created: false })
        await moveTo('upgrade')
        setSelected('usage')
        await click()
        update({ storage: 92 })
        await dwell(900)
        await moveTo('publish')
        setSelected('release')
        await click()
        update({ published: true })
        await dwell(1200)
        await moveTo('team')
        setSelected('team')
        await dwell(1500)
        setSelected(null)
        setState(INITIAL_DEMO_STATE)
        await dwell(900)
      }
    }

    script().catch(error => {
      if (!(error instanceof PlaybackCancelled)) throw error
    })

    return () => {
      current.dispose()
      playback.current = null
    }
  }, [click, dwell, moveTo])

  useEffect(() => {
    playback.current?.setRunning(running)
  }, [running, reduced])

  return (
    <div className="relative mx-auto hidden max-w-6xl px-space-xl pb-space-4xl md:block">
      <div ref={stage} className="relative h-[27rem]">
        <div aria-hidden inert className="absolute inset-0">
          <svg className="pointer-events-none absolute inset-0 size-full overflow-visible">
            {connectors.map(connector => (
              <g key={connector.id}>
                <path
                  d={connector.d}
                  fill="none"
                  stroke="var(--border-color-ds-bold)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="home-connector"
                  style={{ animationPlayState: running ? 'running' : 'paused' }}
                />
                {[connector.start, connector.end].map(point => (
                  <circle
                    key={`${point.x}-${point.y}`}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill="var(--background-color-ds-elevation-surface)"
                    stroke="var(--border-color-ds-bold)"
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            ))}
          </svg>
          <DemoFrames state={state} selected={selected} />
          <DemoCursor refs={refs} name="You" />
        </div>
      </div>
      <div className="absolute right-space-xl bottom-space-xl">
        <Button
          type="button"
          variant="outlineSecondary"
          size="sm"
          rounded="full"
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          icon={paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
          onClick={() => setPaused(value => !value)}
        />
      </div>
    </div>
  )
}
