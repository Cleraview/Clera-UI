import { useCurrentStory } from '~/contexts/current-story/CurrentStoryContext'
import type { Args } from '~/utils/storybook/types'

export const useArgs = (): [
  Args,
  (updated: Args) => void,
  (argNames?: string[]) => void,
] => {
  const context = useCurrentStory()
  return [context.args, context.updateArgs, context.resetArgs]
}
