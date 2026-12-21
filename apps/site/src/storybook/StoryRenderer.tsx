'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type React from 'react'
import { chartLayoutDecorator } from '@clera/docs/blocks/centerStory'
import {
  STORY_EVENTS,
  useDocsPage,
  type Args,
  type Decorator,
  type ResolvedStory,
  type StoryContext,
} from './docsPage'

const PROJECT_DECORATORS = [chartLayoutDecorator as unknown as Decorator]

const StoryContextValue = createContext<StoryContext | null>(null)

export const useStoryContext = () => {
  const value = useContext(StoryContextValue)
  if (!value) throw new Error('useArgs must be called inside a story')
  return value
}

const mapArgs = (args: Args, argTypes: ResolvedStory['argTypes']): Args =>
  Object.fromEntries(
    Object.entries(args).map(([name, value]) => {
      const mapping = argTypes[name]?.mapping as
        | Record<string, unknown>
        | undefined
      return [
        name,
        mapping && typeof value === 'string' && value in mapping
          ? mapping[value]
          : value,
      ]
    })
  )

const buildChain = (story: ResolvedStory): React.ComponentType => {
  const Base: React.FC = () => {
    const context = useStoryContext()
    return <>{story.render(context.args, context)}</>
  }
  return [
    ...story.decorators,
    ...PROJECT_DECORATORS,
  ].reduce<React.ComponentType>((Inner, decorator) => {
    const Decorated: React.FC = () => {
      const context = useStoryContext()
      return <>{decorator(Inner, context)}</>
    }
    return Decorated
  }, Base)
}

export const StoryRenderer: React.FC<{ story: ResolvedStory }> = ({
  story,
}) => {
  const { channel, argsOf } = useDocsPage()
  const [args, setArgs] = useState<Args>(() => argsOf(story))

  useEffect(() => {
    const onUpdated = (payload: { storyId: string; args: Args }) => {
      if (payload.storyId === story.id) setArgs(payload.args)
    }
    channel.on(STORY_EVENTS.updated, onUpdated as never)
    return () => channel.off(STORY_EVENTS.updated, onUpdated as never)
  }, [channel, story.id])

  const context = useMemo<StoryContext>(
    () => ({
      id: story.id,
      name: story.name,
      title: story.title,
      args: mapArgs(args, story.argTypes),
      initialArgs: story.initialArgs,
      argTypes: story.argTypes,
      parameters: story.parameters,
      globals: {},
      viewMode: 'docs',
      updateArgs: updatedArgs =>
        channel.emit(STORY_EVENTS.update, { storyId: story.id, updatedArgs }),
      resetArgs: argNames =>
        channel.emit(STORY_EVENTS.reset, { storyId: story.id, argNames }),
    }),
    [args, channel, story]
  )

  const Chain = useMemo(() => buildChain(story), [story])

  return (
    <StoryContextValue.Provider value={context}>
      <Chain />
    </StoryContextValue.Provider>
  )
}
