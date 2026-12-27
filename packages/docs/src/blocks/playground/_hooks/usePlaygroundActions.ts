import { useEffect, useRef, useState } from 'react'
import { summarizePayload } from '@/utils/playground/playground'
import { STORY_EVENTS } from '@/blocks/playground/_hooks/usePlaygroundStory'
import type { PlaygroundStoryState } from '@/blocks/playground/_hooks/usePlaygroundStory'
import type { PlaygroundActionEntry } from '@/blocks/playground/types'
import { ACTION_MERGE_MS } from '@/blocks/playground/_utils/playgroundOptions'

type ActionEvent = {
  id?: string
  data?: { name?: string; args?: unknown }
}

interface UsePlaygroundActionsOptions {
  story: PlaygroundStoryState
  reload: () => void
  restore: (label: string) => void
}

const toPayload = (value: unknown) => {
  if (value === undefined) return []
  return Array.isArray(value) ? value : [value]
}

export const usePlaygroundActions = ({
  story,
  reload,
  restore,
}: UsePlaygroundActionsOptions) => {
  const [entries, setEntries] = useState<PlaygroundActionEntry[]>([])
  const counter = useRef(0)
  const seen = useRef(new Map<string, number>())
  const latest = useRef({ story, reload, restore })

  useEffect(() => {
    latest.current = { story, reload, restore }
  })

  const { channel } = story

  useEffect(() => {
    const onAction = (event: ActionEvent) => {
      const {
        story: current,
        reload: reloadStory,
        restore: showRestore,
      } = latest.current
      const actionName = event.data?.name ?? 'action'
      const key =
        Object.entries(current.argTypes).find(
          ([, argType]) => argType.action === actionName
        )?.[0] ?? actionName
      const value = event.data?.args
      const payload = toPayload(value)
      const now = Date.now()
      const last = seen.current.get(key)
      seen.current.set(key, now)
      if (last !== undefined && now - last < ACTION_MERGE_MS) return
      counter.current += 1
      setEntries(list => [
        {
          id: `${event.id ?? key}-${counter.current}`,
          name: key,
          time: new Date(),
          summary: summarizePayload(payload),
        },
        ...list,
      ])
      current.parameters.actions?.[key]?.run?.({
        args: current.args,
        payload,
        value,
        updateArgs: current.updateArgs,
        reload: reloadStory,
        restore: showRestore,
      })
    }
    channel.on(STORY_EVENTS.action, onAction)
    return () => channel.off(STORY_EVENTS.action, onAction)
  }, [channel])

  return { entries, clearEntries: () => setEntries([]) }
}
