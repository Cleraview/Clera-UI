import { useStoryContext } from './StoryRenderer'
import type { Args } from './docsPage'

export const useArgs = (): [
  Args,
  (updated: Args) => void,
  (argNames?: string[]) => void,
] => {
  const context = useStoryContext()
  return [context.args, context.updateArgs, context.resetArgs]
}
