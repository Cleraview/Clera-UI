import type { ArgTypes } from '@storybook/nextjs-vite'
import type { BubbleGroupProps } from '..'
import { bubbleArgTypes } from './bubbleArgTypes'
import { danielaAvatar } from './bubbleSamples'

export const bubbleGroupArgTypes: Partial<ArgTypes<BubbleGroupProps>> = {
  side: {
    control: { type: 'inline-radio' },
    options: ['start', 'end'],
    description: 'Side of every message in the group.',
    table: {
      type: { summary: "'start' | 'end'" },
      defaultValue: { summary: "'start'" },
    },
  },
  variant: {
    control: { type: 'inline-radio' },
    options: [
      'primary',
      'light',
      'outline',
      'ghost',
      'success',
      'info',
      'warning',
      'destructive',
    ],
    description:
      'Color of every message in the group. Defaults to `primary` on the end side and `light` on the start side.',
    table: {
      type: {
        summary:
          "'primary' | 'light' | 'outline' | 'ghost' | 'success' | 'info' | 'warning' | 'destructive'",
      },
      defaultValue: { summary: 'from side' },
    },
  },
  name: {
    control: 'text',
    description:
      'Sender name, shown above the first message and used as the group label.',
    table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
  },
  avatar: {
    control: { type: 'inline-radio' },
    options: ['none', 'avatar'],
    mapping: { none: undefined, avatar: danielaAvatar },
    description:
      'Sender avatar, shown beside the last message, or the first one when `avatarAlign` is `top`.',
    table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
  },
  avatarAlign: bubbleArgTypes.avatarAlign,
  timePlacement: bubbleArgTypes.timePlacement,
  reactionsPlacement: bubbleArgTypes.reactionsPlacement,
  reactionsVariant: bubbleArgTypes.reactionsVariant,
  tail: {
    control: 'boolean',
    description:
      'Adds a tail to the last message, pointing at the sender avatar.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
}
