'use client'

import { useCallback, useEffect, useState } from 'react'
import type React from 'react'
import { PlaygroundPreview, type PreviewActionEvent } from '@clera/docs'
import { StoryRenderer } from '~/components/docs/story/StoryRenderer'
import { DocsContextBridge } from '~/contexts/docs/DocsContext'
import {
  DocsPageProvider,
  useDocsPage,
} from '~/contexts/docs-page/DocsPageContext'
import { STORY_EVENTS } from '~/utils/storybook/storyEvents'
import type { Args, StoriesModule } from '~/utils/storybook/types'
import { findStoryById } from './_utils/findStoryById'

const useRequestedStoryId = () => {
  const [storyId, setStoryId] = useState<string | null>(null)
  useEffect(() => {
    setStoryId(new URLSearchParams(window.location.search).get('story'))
  }, [])
  return storyId
}

const PreviewStory: React.FC = () => {
  const page = useDocsPage()
  const story = findStoryById(page, useRequestedStoryId())
  const { channel } = page
  const storyId = story?.id

  const onArgs = useCallback(
    (args: Args) => {
      if (storyId)
        channel.emit(STORY_EVENTS.update, { storyId, updatedArgs: args })
    },
    [channel, storyId]
  )

  const subscribeActions = useCallback(
    (listener: (event: PreviewActionEvent) => void) => {
      channel.on(STORY_EVENTS.action, listener as never)
      return () => channel.off(STORY_EVENTS.action, listener as never)
    },
    [channel]
  )

  const subscribeArgs = useCallback(
    (listener: (args: Args) => void) => {
      const onUpdate = (payload: { storyId: string; updatedArgs: Args }) => {
        if (payload.storyId === storyId) listener(payload.updatedArgs)
      }
      channel.on(STORY_EVENTS.update, onUpdate as never)
      return () => channel.off(STORY_EVENTS.update, onUpdate as never)
    },
    [channel, storyId]
  )

  if (!story) return null
  const fill = (story.parameters.layout ?? 'centered') !== 'centered'
  return (
    <PlaygroundPreview
      fill={fill}
      fullBleed={story.parameters.layout === 'fullscreen'}
      onArgs={onArgs}
      subscribeActions={subscribeActions}
      subscribeArgs={subscribeArgs}
    >
      <StoryRenderer story={story} />
    </PlaygroundPreview>
  )
}

export const previewPage = (loaded: unknown[]) => {
  const modules = loaded as StoriesModule[]
  const PreviewPage: React.FC = () => (
    <DocsPageProvider modules={modules}>
      <DocsContextBridge>
        <PreviewStory />
      </DocsContextBridge>
    </DocsPageProvider>
  )
  return PreviewPage
}
