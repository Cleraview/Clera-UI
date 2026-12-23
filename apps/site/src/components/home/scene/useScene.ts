'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@clera/ui'
import {
  createPlayback,
  PlaybackCancelled,
} from '~/components/home/canvas/playback'
import type { Playback } from '~/components/home/canvas/playback'
import { useDemoCursor } from '~/components/home/canvas/useDemoCursor'

export interface SceneControls<S> {
  update: (patch: Partial<S>) => void
  moveTo: (target: string) => Promise<void>
  click: () => Promise<void>
  dwell: (ms: number) => Promise<void>
  type: (key: keyof S, text: string, speed?: number) => Promise<void>
  count: (key: keyof S, total: number, speed?: number) => Promise<void>
  shows: (target: string) => boolean
}

export type SceneScript<S> = (controls: SceneControls<S>) => Promise<void>

export interface SceneProps {
  running: boolean
}

export const useScene = <S extends object>(
  initial: S,
  final: S,
  script: SceneScript<S>,
  running: boolean,
  rewind?: SceneScript<S>
) => {
  const stage = useRef<HTMLDivElement>(null)
  const playback = useRef<Playback | null>(null)
  const reduced = useReducedMotion()
  const [state, setState] = useState(initial)
  const { refs, moveTo, click, dwell, home } = useDemoCursor(
    stage,
    playback,
    reduced
  )

  useEffect(() => {
    if (reduced) {
      setState(final)
      return
    }
    const current = createPlayback()
    playback.current = current
    current.setRunning(false)
    const update = (patch: Partial<S>) =>
      setState(previous => ({ ...previous, ...patch }))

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

    const type = async (key: keyof S, text: string, speed = 70) => {
      let shown = -1
      await timeline(text.length * speed, time => {
        const count = Math.min(text.length, Math.floor(time / speed) + 1)
        if (count === shown) return
        shown = count
        update({ [key]: text.slice(0, count) } as Partial<S>)
      })
      update({ [key]: text } as Partial<S>)
    }

    const count = async (key: keyof S, total: number, speed = 110) => {
      let shown = -1
      await timeline(total * speed, time => {
        const next = Math.min(total, Math.floor(time / speed) + 1)
        if (next === shown) return
        shown = next
        update({ [key]: next } as Partial<S>)
      })
      update({ [key]: total } as Partial<S>)
    }

    const shows = (target: string) =>
      (stage.current
        ?.querySelector(`[data-demo-target="${target}"]`)
        ?.getBoundingClientRect().width ?? 0) > 0

    const loop = async () => {
      for (;;) {
        const controls = { update, moveTo, click, dwell, type, count, shows }
        await script(controls)
        await dwell(600)
        if (rewind) await rewind(controls)
        setState(initial)
        await home()
        await dwell(500)
      }
    }

    loop().catch(error => {
      if (!(error instanceof PlaybackCancelled)) throw error
    })

    return () => {
      current.dispose()
      playback.current = null
    }
  }, [reduced, initial, final, script, rewind, moveTo, click, dwell, home])

  useEffect(() => {
    playback.current?.setRunning(running)
  }, [running, reduced])

  return { stage, refs, state, reduced }
}
