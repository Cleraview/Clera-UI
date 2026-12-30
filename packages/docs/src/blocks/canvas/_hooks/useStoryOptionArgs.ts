import { useEffect, useRef } from 'react'
import type { CanvasStoryArgs } from '@/blocks/canvas/_utils/storyOptions'

export const STORY_ARG_EVENTS = {
  update: 'updateStoryArgs',
  reset: 'resetStoryArgs',
} as const

type Listener = (...args: never[]) => void

export interface StoryArgsChannel {
  on: (event: string, listener: Listener) => void
  off: (event: string, listener: Listener) => void
  emit: (event: string, payload: unknown) => void
}

interface UseStoryOptionArgsOptions {
  storyId: string
  channel: StoryArgsChannel | undefined
  args: CanvasStoryArgs
  signature: string
}

export const useStoryOptionArgs = ({
  storyId,
  channel,
  args,
  signature,
}: UseStoryOptionArgsOptions) => {
  const appliedKeys = useRef<string[]>([])
  const latestArgs = useRef(args)

  useEffect(() => {
    latestArgs.current = args
  })

  useEffect(() => {
    if (!channel) return
    const nextArgs = latestArgs.current
    const nextKeys = Object.keys(nextArgs)
    const droppedKeys = appliedKeys.current.filter(
      key => !nextKeys.includes(key)
    )
    if (droppedKeys.length)
      channel.emit(STORY_ARG_EVENTS.reset, { storyId, argNames: droppedKeys })
    if (nextKeys.length)
      channel.emit(STORY_ARG_EVENTS.update, { storyId, updatedArgs: nextArgs })
    appliedKeys.current = nextKeys
  }, [channel, storyId, signature])

  useEffect(
    () => () => {
      if (!channel || !appliedKeys.current.length) return
      channel.emit(STORY_ARG_EVENTS.reset, {
        storyId,
        argNames: appliedKeys.current,
      })
      appliedKeys.current = []
    },
    [channel, storyId]
  )
}
