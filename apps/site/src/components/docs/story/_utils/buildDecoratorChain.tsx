import type React from 'react'
import { chartLayoutDecorator } from '@clera/docs/blocks/centerStory'
import { useCurrentStory } from '~/contexts/current-story/CurrentStoryContext'
import type { Decorator, ResolvedStory } from '~/utils/storybook/types'

const PROJECT_DECORATORS = [chartLayoutDecorator as unknown as Decorator]

export const buildDecoratorChain = (
  story: ResolvedStory
): React.ComponentType => {
  const Base: React.FC = () => {
    const context = useCurrentStory()
    return <>{story.render(context.args, context)}</>
  }
  return [
    ...story.decorators,
    ...PROJECT_DECORATORS,
  ].reduce<React.ComponentType>((Inner, decorator) => {
    const Decorated: React.FC = () => {
      const context = useCurrentStory()
      return <>{decorator(Inner, context)}</>
    }
    return Decorated
  }, Base)
}
