'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type React from 'react'
import { useInView, useReducedMotion } from '@clera/ui'
import { HeroPauseButton } from '~/components/home/hero/HeroPauseButton'
import { useHeroMotion } from '~/contexts/hero-motion/HeroMotionContext'
import {
  AI_EDGES,
  AiTaskFrames,
  INITIAL_AI_STATE,
} from './ai-tasks/AiTaskFrames'
import type { AiState, TaskId } from './ai-tasks/AiTaskFrames'
import { Connectors } from './Connectors'
import { DemoCursor } from './DemoCursor'
import {
  DemoFrames,
  FINAL_DEMO_STATE,
  FRAME_EDGES,
  INITIAL_DEMO_STATE,
} from './frames'
import type { DemoState } from './frames'
import { createStageMotion } from '~/components/home/canvas/_utils/motion'
import {
  createPlayback,
  PlaybackCancelled,
} from '~/components/home/canvas/_utils/playback'
import type { Playback } from '~/components/home/canvas/_utils/playback'
import { playAiTasks, playBuild } from '~/components/home/canvas/_utils/scripts'
import { useConnectorPaths } from '~/components/home/canvas/_hooks/useConnectorPaths'
import { useDemoCursor } from '~/components/home/canvas/_hooks/useDemoCursor'
import '../scene/scene.style.css'
import './canvas.style.css'

export const HeroCanvas: React.FC = () => {
  const stage = useRef<HTMLDivElement>(null)
  const buildLayer = useRef<HTMLDivElement>(null)
  const aiLayer = useRef<HTMLDivElement>(null)
  const playback = useRef<Playback | null>(null)
  const reduced = useReducedMotion()
  const inView = useInView(stage)
  const { paused } = useHeroMotion()
  const [build, setBuild] = useState<DemoState>(INITIAL_DEMO_STATE)
  const [selected, setSelected] = useState<string | null>(null)
  const [ai, setAi] = useState<AiState>(INITIAL_AI_STATE)
  const buildConnectors = useConnectorPaths(buildLayer, FRAME_EDGES)
  const aiConnectors = useConnectorPaths(aiLayer, AI_EDGES)
  const { refs, moveTo, click, dwell } = useDemoCursor(stage, playback, reduced)
  const running = inView && !paused && !reduced

  const updateBuild = useCallback(
    (patch: Partial<DemoState>) =>
      setBuild(previous => ({ ...previous, ...patch })),
    []
  )

  const updateAi = useCallback(
    (patch: Partial<AiState>) => setAi(previous => ({ ...previous, ...patch })),
    []
  )

  const setTask = useCallback(
    (
      id: TaskId,
      patch: { status?: AiState['status'][TaskId]; progress?: number }
    ) =>
      setAi(previous => ({
        ...previous,
        status: patch.status
          ? { ...previous.status, [id]: patch.status }
          : previous.status,
        progress:
          patch.progress === undefined
            ? previous.progress
            : { ...previous.progress, [id]: patch.progress },
      })),
    []
  )

  useEffect(() => {
    if (reduced) {
      buildLayer.current?.removeAttribute('data-intro-pending')
      setBuild(FINAL_DEMO_STATE)
      setSelected(null)
      return
    }
    const current = createPlayback()
    playback.current = current
    current.setRunning(false)
    const motion = createStageMotion(current)
    const layerOne = buildLayer.current
    const layerTwo = aiLayer.current

    const timeline = async (
      duration: number,
      onFrame: (time: number) => void
    ) => {
      await current.gate()
      const animation = stage.current?.animate([], { duration })
      if (!animation) return
      let frame = 0
      const tick = () => {
        onFrame(Number(animation.currentTime ?? 0))
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      try {
        await current.track(animation)
      } finally {
        cancelAnimationFrame(frame)
      }
    }

    const context = { moveTo, click, dwell, timeline, motion }

    const cycle = async () => {
      for (;;) {
        const one = buildLayer.current
        const two = aiLayer.current
        if (!one || !two) return
        if (one.hasAttribute('data-intro-pending')) {
          await dwell(200)
          await motion.popIn(one, {
            stagger: 110,
            selector: '[data-demo-frame]',
            onDone: () => one.removeAttribute('data-intro-pending'),
          })
        }
        await playBuild(
          { ...context, layer: buildLayer },
          updateBuild,
          setSelected
        )
        motion.reset(two)
        await motion.slide(one, two)
        motion.uncreep(one)
        setBuild(INITIAL_DEMO_STATE)
        await playAiTasks({ ...context, layer: aiLayer }, updateAi, setTask)
        await motion.popOut(two)
        motion.show(two, false)
        setAi(INITIAL_AI_STATE)
        await dwell(250)
        await motion.popIn(one)
      }
    }

    cycle().catch(error => {
      if (!(error instanceof PlaybackCancelled)) throw error
    })

    return () => {
      current.dispose()
      playback.current = null
      if (layerOne) {
        motion.reset(layerOne)
        motion.show(layerOne, true)
      }
      if (layerTwo) {
        motion.reset(layerTwo)
        motion.show(layerTwo, false)
      }
      setBuild(INITIAL_DEMO_STATE)
      setSelected(null)
      setAi(INITIAL_AI_STATE)
    }
  }, [reduced, click, dwell, moveTo, updateAi, updateBuild, setTask])

  useEffect(() => {
    playback.current?.setRunning(running)
  }, [running, reduced])

  return (
    <div className="hero-in hero-in-slow relative mx-auto hidden max-w-6xl px-space-xl pb-space-4xl [--hero-delay:500ms] md:block">
      <div
        ref={stage}
        data-running={running || undefined}
        className="scene relative h-[27rem]"
      >
        <div aria-hidden inert className="absolute inset-0">
          <div
            ref={buildLayer}
            data-intro-pending=""
            className="absolute inset-0"
          >
            <Connectors connectors={buildConnectors} lit={reduced} />
            <DemoFrames state={build} selected={selected} />
          </div>
          <div
            ref={aiLayer}
            className="absolute inset-0"
            style={{ visibility: 'hidden', opacity: 0 }}
          >
            <Connectors connectors={aiConnectors} entering />
            <AiTaskFrames state={ai} />
          </div>
          {reduced ? null : <DemoCursor refs={refs} name="You" />}
        </div>
      </div>
      <div className="absolute right-space-xl bottom-space-xl">
        <HeroPauseButton />
      </div>
    </div>
  )
}
