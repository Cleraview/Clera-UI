import { useCallback, useContext, useEffect, useState } from 'react'
import { DocsContext, useOf } from '@storybook/addon-docs/blocks'
import type {
  PlaygroundArgTypes,
  PlaygroundArgs,
  PlaygroundParameters,
  PlaygroundStoryExport,
} from '@/blocks/playground/types'

export const STORY_EVENTS = {
  update: 'updateStoryArgs',
  updated: 'storyArgsUpdated',
  reset: 'resetStoryArgs',
  action: 'storybook/actions/action-event',
} as const

export const PLAYGROUND_EVENT = 'clera/playground'
export const PLAYGROUND_FULLSCREEN_EVENT = 'clera/playground-fullscreen'

type ComponentLike = { displayName?: string }

const componentName = (component: unknown, title: string) => {
  const target = component as ComponentLike | undefined
  const titleName = (title.split('/').pop() ?? '').replace(/\s+/g, '')
  return target?.displayName || titleName
}

type Listener = (...args: never[]) => void

export interface PlaygroundChannel {
  on: (event: string, listener: Listener) => void
  off: (event: string, listener: Listener) => void
  emit: (event: string, payload: unknown) => void
}

export interface PlaygroundStoryState {
  id: string
  channel: PlaygroundChannel
  args: PlaygroundArgs
  initialArgs: PlaygroundArgs
  argTypes: PlaygroundArgTypes
  parameters: PlaygroundParameters
  fill: boolean
  name: string
  updateArgs: (updated: PlaygroundArgs) => void
  resetArgs: (argNames?: string[]) => void
}

export const usePlaygroundStory = (
  of: PlaygroundStoryExport
): PlaygroundStoryState => {
  const context = useContext(DocsContext)
  const { story } = useOf(of, ['story'])
  const [args, setArgs] = useState<PlaygroundArgs>(() => {
    const storyContext = context.getStoryContext(story) as {
      args: PlaygroundArgs
      unmappedArgs?: PlaygroundArgs
    }
    return storyContext.unmappedArgs ?? storyContext.args
  })

  useEffect(() => {
    const onUpdated = ({
      storyId,
      args: next,
    }: {
      storyId: string
      args: PlaygroundArgs
    }) => {
      if (storyId === story.id) setArgs(next)
    }
    context.channel.on(STORY_EVENTS.updated, onUpdated)
    return () => context.channel.off(STORY_EVENTS.updated, onUpdated)
  }, [context, story.id])

  const updateArgs = useCallback(
    (updatedArgs: PlaygroundArgs) =>
      context.channel.emit(STORY_EVENTS.update, {
        storyId: story.id,
        updatedArgs,
      }),
    [context, story.id]
  )

  const resetArgs = useCallback(
    (argNames?: string[]) =>
      context.channel.emit(STORY_EVENTS.reset, {
        storyId: story.id,
        argNames,
      }),
    [context, story.id]
  )

  return {
    id: story.id,
    channel: context.channel as unknown as PlaygroundChannel,
    args,
    initialArgs: story.initialArgs as PlaygroundArgs,
    argTypes: story.argTypes as unknown as PlaygroundArgTypes,
    parameters: (story.parameters.playground ?? {}) as PlaygroundParameters,
    fill: (story.parameters.layout ?? 'centered') !== 'centered',
    name: componentName(story.component, story.title),
    updateArgs,
    resetArgs,
  }
}
