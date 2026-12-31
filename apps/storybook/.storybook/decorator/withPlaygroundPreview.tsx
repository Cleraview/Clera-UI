import { useCallback } from 'react'
import type React from 'react'
import { addons, useArgs } from 'storybook/preview-api'
import { UPDATE_STORY_ARGS } from 'storybook/internal/core-events'
import {
  isPlaygroundPreview,
  PlaygroundPreview,
  type PreviewActionEvent,
} from '@clera/docs'

const ACTION_EVENT = 'storybook/actions/action-event'

type Args = Record<string, unknown>

const PlaygroundPreviewStory: React.FC<{
  Story: React.ComponentType
  storyId: string
  fill: boolean
  fullBleed: boolean
  updateArgs: (args: Args) => void
}> = ({ Story, storyId, fill, fullBleed, updateArgs }) => {
  const subscribeActions = useCallback(
    (listener: (event: PreviewActionEvent) => void) => {
      const channel = addons.getChannel()
      channel.on(ACTION_EVENT, listener)
      return () => channel.off(ACTION_EVENT, listener)
    },
    []
  )

  const subscribeArgs = useCallback(
    (listener: (args: Args) => void) => {
      const channel = addons.getChannel()
      const onUpdate = (payload: { storyId: string; updatedArgs: Args }) => {
        if (payload.storyId === storyId) listener(payload.updatedArgs)
      }
      channel.on(UPDATE_STORY_ARGS, onUpdate)
      return () => channel.off(UPDATE_STORY_ARGS, onUpdate)
    },
    [storyId]
  )

  return (
    <PlaygroundPreview
      fill={fill}
      fullBleed={fullBleed}
      onArgs={updateArgs}
      subscribeActions={subscribeActions}
      subscribeArgs={subscribeArgs}
    >
      <Story />
    </PlaygroundPreview>
  )
}

export const withPlaygroundPreview = (
  Story: React.ComponentType,
  context: { id: string; viewMode?: string; parameters: { layout?: string } }
): React.ReactElement => {
  const [, updateArgs] = useArgs()
  if (context.viewMode !== 'story' || !isPlaygroundPreview(location.search))
    return <Story />
  return (
    <PlaygroundPreviewStory
      Story={Story}
      storyId={context.id}
      fill={(context.parameters.layout ?? 'centered') !== 'centered'}
      fullBleed={context.parameters.layout === 'fullscreen'}
      updateArgs={updateArgs}
    />
  )
}
