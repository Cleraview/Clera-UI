import React, { isValidElement } from 'react'
import type { ReactNode } from 'react'
import { CanvasShell } from '@/blocks/canvas/CanvasShell'
import { StoryCanvas } from '@/blocks/canvas/StoryCanvas'
import { findStoryOf } from '@/blocks/canvas/_utils/storyOf'

export {
  COLLAPSED_HEIGHT,
  COLLAPSE_TOLERANCE,
  COPY_RESET_MS,
} from '@/blocks/canvas/CanvasShell'

type CanvasProps = {
  children: React.ReactNode
}

type ComponentWithDisplayName = {
  displayName?: string
}

const findSlot = (children: ReactNode, displayName: string) =>
  React.Children.toArray(children).find(
    child =>
      isValidElement(child) &&
      (child.type as ComponentWithDisplayName).displayName === displayName
  )

export const Canvas = ({ children }: CanvasProps) => {
  const story = findSlot(children, 'Canvas.Story')
  const source = findSlot(children, 'Canvas.Source')
  const storyOf = story ? findStoryOf(story) : undefined

  if (story && storyOf !== undefined)
    return <StoryCanvas of={storyOf} story={story} source={source} />

  return <CanvasShell preview={story} source={source} />
}

const StoryWrapper = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
)
StoryWrapper.displayName = 'Canvas.Story'

const SourceWrapper = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
)
SourceWrapper.displayName = 'Canvas.Source'

Canvas.Story = StoryWrapper
Canvas.Source = SourceWrapper
