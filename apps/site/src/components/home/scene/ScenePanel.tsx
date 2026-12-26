'use client'

import { useEffect, useRef, useState } from 'react'
import type React from 'react'
import { FiPause, FiPlay } from 'react-icons/fi'
import { Button, useInView, useReducedMotion } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import type { SceneProps } from '~/components/home/scene/_hooks/useScene'
import './scene.style.css'

const PANEL =
  'relative overflow-hidden rounded-2xl bg-ds-primary bg-[radial-gradient(80%_90%_at_15%_0%,color-mix(in_oklab,var(--chart-ds-categorical-3)_45%,transparent),transparent),radial-gradient(70%_80%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_35%,transparent),transparent)]'

export interface ScenePanelProps {
  scene: React.ComponentType<SceneProps>
  label: string
  active?: boolean
  surface?: boolean
  restart?: boolean
  className?: string
}

export const ScenePanel: React.FC<ScenePanelProps> = ({
  scene: Scene,
  label,
  active = true,
  surface = true,
  restart = false,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const near = useInView(ref, { once: true, rootMargin: '300px' })
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [run, setRun] = useState(0)
  const live = active && inView
  const running = live && !paused

  useEffect(() => {
    if (!live) return
    setRun(current => (restart || current === 0 ? current + 1 : current))
  }, [live, restart])

  return (
    <div ref={ref} className={cn(surface ? PANEL : 'relative', className)}>
      <div
        aria-hidden
        inert
        data-running={running || undefined}
        className="scene absolute inset-0 select-none"
      >
        {(near || run > 0) && <Scene key={run} running={running} />}
      </div>
      {!reduced && (
        <Button
          type="button"
          variant="outlineSecondary"
          size="sm"
          rounded="full"
          aria-label={`${paused ? 'Play' : 'Pause'} the ${label} animation`}
          icon={paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
          onClick={() => setPaused(value => !value)}
          className="absolute top-space-sm right-space-sm z-30 bg-ds-elevation-surface"
        />
      )}
    </div>
  )
}
