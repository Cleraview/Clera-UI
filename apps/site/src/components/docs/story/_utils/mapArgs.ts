import type { Args, ResolvedStory } from '~/utils/storybook/types'

export const mapArgs = (
  args: Args,
  argTypes: ResolvedStory['argTypes']
): Args =>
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
