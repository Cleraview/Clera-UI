import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ProgressBorder, type ProgressBorderProps } from '..'

const VARIANTS = [
  'primary',
  'success',
  'info',
  'warning',
  'destructive',
  'neutral',
] as const

const cardContent = (
  <div className="w-64 rounded-xl border border-ds-default bg-ds-elevation-surface p-4">
    <p className="text-ds-label-md font-medium text-ds-default">
      Quarterly report
    </p>
    <p className="text-ds-label-sm text-ds-subtle">Exporting to PDF</p>
  </div>
)

const buttonContent = (
  <button
    type="button"
    className="rounded-full bg-ds-neutral px-5 py-2 text-ds-label-md font-medium text-ds-default"
  >
    Syncing
  </button>
)

const avatarContent = (
  <div className="flex size-14 items-center justify-center rounded-full bg-ds-neutral text-ds-label-lg font-medium text-ds-default">
    FA
  </div>
)

const squareContent = (
  <div className="flex size-20 items-center justify-center bg-ds-neutral text-ds-label-sm text-ds-subtle">
    Square
  </div>
)

const meta: Meta<typeof ProgressBorder> = {
  title: 'Components/Progress/Progress Border',
  component: ProgressBorder,
  parameters: {
    related: [
      {
        title: 'Components/Progress/Progress Bar',
        text: 'For progress on its own line, use a {progress bar}.',
      },
      {
        title: 'Components/Progress/Progress Circle',
        text: 'For compact progress in a tight space, use a {progress circle}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          radius: {
            auto: null,
            mixed: { jsx: '{ tl: 16, tr: 4, br: 16, bl: 4 }' },
          },
          children: {
            card: {
              jsx: '<div className="w-64 rounded-xl border p-4">\n  <p>Quarterly report</p>\n  <p>Exporting to PDF</p>\n</div>',
            },
            button: { jsx: '<button type="button">Syncing</button>' },
            avatar: { jsx: '<div className="size-14 rounded-full">FA</div>' },
            square: { jsx: '<div className="size-20">Square</div>' },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:feedback-and-status'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description:
        'Current progress. Pass `null` or leave it out for a segment that runs around the border.',
      table: {
        type: { summary: 'number | null' },
        defaultValue: { summary: 'null' },
      },
    },
    max: {
      control: 'number',
      description: 'The value that counts as complete.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '100' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: VARIANTS,
      description: 'Color of the filled part of the border.',
      table: {
        type: {
          summary:
            "'primary' | 'success' | 'info' | 'warning' | 'destructive' | 'neutral'",
        },
        defaultValue: { summary: 'primary' },
      },
    },
    thickness: {
      control: { type: 'range', min: 1, max: 8, step: 1 },
      description: 'Stroke width in px.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '2' },
      },
    },
    radius: {
      control: { type: 'select' },
      options: ['auto', 0, 8, 16, 'mixed'],
      mapping: {
        auto: undefined,
        mixed: { tl: 16, tr: 4, br: 16, bl: 4 },
      },
      description:
        'Corner radius in px, or one per corner as `{ tl, tr, br, bl }`. Leave it out to read the `border-radius` of the wrapped element, which also updates when it resizes.',
      table: {
        type: { summary: 'number | { tl, tr, br, bl }' },
        defaultValue: { summary: 'read from the child' },
      },
    },
    placement: {
      control: { type: 'inline-radio' },
      options: ['inside', 'center'],
      description:
        '`inside` keeps the stroke within the element edge. `center` draws it on the edge, half inside and half outside.',
      table: {
        type: { summary: "'inside' | 'center'" },
        defaultValue: { summary: 'inside' },
      },
    },
    showTrack: {
      control: 'boolean',
      description: 'Show the faint full outline under the progress stroke.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    children: {
      control: { type: 'select' },
      options: ['card', 'button', 'avatar', 'square'],
      mapping: {
        card: cardContent,
        button: buttonContent,
        avatar: avatarContent,
        square: squareContent,
      },
      description:
        'The element to wrap. The border follows its size and corner radius, so wrap a single element.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    className: {
      control: 'text',
      description:
        'Additional classes for the wrapper. It fits its content by default, add `w-full` to stretch it.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  args: {
    value: 40,
    max: 100,
    variant: 'primary',
    thickness: 2,
    radius: 'auto' as never,
    placement: 'inside',
    showTrack: true,
    children: 'card' as never,
    'aria-label': 'Export progress',
  },
}

export default meta
type Story = StoryObj<typeof ProgressBorder>

export const Default: Story = {}

export const Shapes: Story = {
  render: args => (
    <div className="flex flex-wrap items-center gap-6">
      {[cardContent, buttonContent, avatarContent, squareContent].map(
        (content, i) => (
          <ProgressBorder key={i} {...args}>
            {content}
          </ProgressBorder>
        )
      )}
    </div>
  ),
  argTypes: {
    children: { control: false },
  },
  parameters: {
    docs: {
      description: {
        story:
          'The border reads each element radius, so a card, a pill, a circle and a square all get a matching outline.',
      },
    },
  },
}

export const Indeterminate: Story = {
  args: {
    value: null,
    children: 'button' as never,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}

export const Placement: Story = {
  args: {
    thickness: 4,
  },
  render: args => (
    <div className="flex items-center gap-6">
      {(['inside', 'center'] as const).map(placement => (
        <ProgressBorder key={placement} {...args} placement={placement} />
      ))}
    </div>
  ),
  argTypes: {
    placement: { control: false },
  },
}

const LiveBorder = (args: ProgressBorderProps) => {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setValue(v => (v >= 100 ? 0 : v + 4)), 200)
    return () => clearInterval(id)
  }, [])
  return (
    <ProgressBorder
      {...args}
      value={value}
      variant={value === 100 ? 'success' : args.variant}
    />
  )
}

export const Live: Story = {
  render: args => <LiveBorder {...args} />,
  parameters: {
    controls: { exclude: ['value'] },
    chromatic: { disableSnapshot: true },
  },
}
