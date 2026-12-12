import type { ArgTypes } from '@storybook/nextjs-vite'
import type { AvatarGroupProps } from '..'

export const avatarGroupArgTypes: Partial<ArgTypes<AvatarGroupProps>> = {
  size: {
    control: { type: 'inline-radio' },
    options: ['xs', 'sm', 'md', 'lg', 'xl'],
    description: 'Size of every avatar in the group.',
    table: {
      type: { summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'" },
      defaultValue: { summary: "'md'" },
    },
  },
  shape: {
    control: { type: 'inline-radio' },
    options: ['circle', 'square'],
    description: 'Shape of every avatar in the group.',
    table: {
      type: { summary: "'circle' | 'square'" },
      defaultValue: { summary: "'circle'" },
    },
  },
  max: {
    control: { type: 'number', min: 1, max: 7 },
    description:
      'How many avatars show before the rest collapse into a `+N` avatar.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
  },
  total: {
    control: { type: 'number', min: 0 },
    description:
      'The real number of people when you only pass some of them, so `+N` counts the rest.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
  },
  items: {
    control: false,
    description:
      'People to show, each with an `id` and the props of one `Avatar`. Use it instead of children.',
    table: {
      type: { summary: 'AvatarGroupItem[]' },
      defaultValue: { summary: '-' },
    },
  },
  overflowLabel: {
    control: false,
    description: 'Accessible name of the `+N` avatar.',
    table: {
      type: { summary: '(count: number) => string' },
      defaultValue: { summary: '"N more people"' },
    },
  },
  renderOverflow: {
    control: false,
    description:
      'Renders your own `+N`, for example a button that opens the full list.',
    table: {
      type: { summary: '(count: number) => ReactNode' },
      defaultValue: { summary: '-' },
    },
  },
}
