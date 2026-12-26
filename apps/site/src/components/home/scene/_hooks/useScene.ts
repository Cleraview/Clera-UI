'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@clera/ui'
import {
  createPlayback,
  PlaybackCancelled,
} from '~/components/home/canvas/_utils/playback'
import type { Playback } from '~/components/home/canvas/_utils/playback'
import { useDemoCursor } from '~/components/home/canvas/_hooks/useDemoCursor'

export interface SceneControls<S> {
  update: (patch: Partial<S>) => void
  moveTo: (target: string) => Promise<void>
  click: () => Promise<void>
  dwell: (ms: number) => Promise<void>
  type: (key: keyof S, text: string, speed?: number) => Promise<void>
  count: (key: keyof S, total: number, speed?: number) => Promise<void>
  shows: (target: string) => boolean
  zoom: (target: string, scale?: number, duration?: number) => Promise<void>
  unzoom: (duration?: number) => Promise<void>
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
  const camera = useRef('translate(0px, 0px) scale(1)')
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

    const frame = async (to: string, duration: number) => {
      await current.gate()
      const stageEl = stage.current
      if (!stageEl) throw new PlaybackCancelled()
      const from = camera.current
      camera.current = to
      if (from === to) return
      const animation = stageEl.animate(
        [{ transform: from }, { transform: to }],
        { duration, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
      )
      await current.track(animation)
      stageEl.style.transform = to
      animation.cancel()
    }

    const zoom = async (target: string, scale = 1.6, duration = 1100) => {
      const stageEl = stage.current
      const targetEl = stageEl?.querySelector(`[data-demo-target="${target}"]`)
      if (!stageEl || !targetEl) return
      const width = stageEl.offsetWidth
      const height = stageEl.offsetHeight
      const box = stageEl.getBoundingClientRect()
      const rect = targetEl.getBoundingClientRect()
      const ratio = width ? box.width / width : 1
      const centerX = (rect.left - box.left + rect.width / 2) / ratio
      const centerY = (rect.top - box.top + rect.height / 2) / ratio
      const clamp = (value: number, size: number) =>
        Math.min(0, Math.max(size - size * scale, value))
      const x = clamp(width / 2 - centerX * scale, width)
      const y = clamp(height / 2 - centerY * scale, height)
      await frame(`translate(${x}px, ${y}px) scale(${scale})`, duration)
    }

    const unzoom = (duration = 1000) =>
      frame('translate(0px, 0px) scale(1)', duration)

    const loop = async () => {
      for (;;) {
        const controls = {
          update,
          moveTo,
          click,
          dwell,
          type,
          count,
          shows,
          zoom,
          unzoom,
        }
        await script(controls)
        await dwell(600)
        if (rewind) await rewind(controls)
        setState(initial)
        await unzoom()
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
