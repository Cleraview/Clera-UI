'use client'

import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import { CurrentStoryProvider } from '~/contexts/current-story/CurrentStoryContext'
import { useDocsPage } from '~/contexts/docs-page/DocsPageContext'
import { STORY_EVENTS } from '~/utils/storybook/storyEvents'
import type { Args, ResolvedStory, StoryContext } from '~/utils/storybook/types'
import { buildDecoratorChain } from './_utils/buildDecoratorChain'
import { mapArgs } from './_utils/mapArgs'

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

  const Chain = useMemo(() => buildDecoratorChain(story), [story])

  return (
    <CurrentStoryProvider value={context}>
      <Chain />
    </CurrentStoryProvider>
  )
}
