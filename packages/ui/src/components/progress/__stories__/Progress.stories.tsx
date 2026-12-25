import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Progress, type ProgressProps } from '..'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress/Progress Bar',
  component: Progress,
  parameters: {
    related: [
      {
        title: 'Components/Progress/Progress Circle',
        text: 'For compact progress in a tight space, use a {progress circle}.',
      },
      {
        title: 'Components/Progress/Progress Border',
        text: 'To show progress around an existing element, use a {progress border}.',
      },
      {
        title: 'Components/Skeleton',
        text: 'When progress cannot be measured, use a {skeleton}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          formatValue: {
            percent: null,
            fraction: { jsx: '(value, max) => `${value} of ${max}`' },
            remaining: { jsx: '(value, max) => `${max - value} left`' },
          },
        },
      },
    },
  },
  decorators: [
    Story => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  tags: ['dev', 'category:feedback-and-status'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description:
        'Current progress. Pass `null` or leave it out for an indeterminate bar.',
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
      options: [
        'primary',
        'success',
        'info',
        'warning',
        'destructive',
        'neutral',
      ],
      description: 'Color of the filled part of the bar.',
      table: {
        type: {
          summary:
            "'primary' | 'success' | 'info' | 'warning' | 'destructive' | 'neutral'",
        },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
      description: 'Height of the bar.',
      table: {
        type: { summary: "'xs' | 'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    label: {
      control: 'text',
      description:
        'Text shown above the bar. It also becomes the accessible name.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    showValue: {
      control: 'boolean',
      description:
        'Show the formatted value above the bar. Hidden while indeterminate.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    formatValue: {
      control: { type: 'inline-radio' },
      options: ['percent', 'fraction', 'remaining'],
      mapping: {
        percent: undefined,
        fraction: (value: number, max: number) => `${value} of ${max}`,
        remaining: (value: number, max: number) => `${max - value} left`,
      },
      description: 'Formats the value shown by `showValue`.',
      table: {
        type: { summary: '(value: number, max: number) => string' },
        defaultValue: { summary: 'percentage, e.g. "40%"' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the wrapper.',
      table: {
        type: { summary: 'string' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Additional classes for the inner parts. `track` is the progressbar element and `indicator` is the filled bar.',
      table: {
        type: { summary: '{ track?: string; indicator?: string }' },
      },
    },
  },
  args: {
    value: 40,
    max: 100,
    variant: 'primary',
    size: 'md',
    showValue: false,
    formatValue: 'percent' as never,
  },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  args: {
    'aria-label': 'Upload progress',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Uploading files',
    value: 64,
    showValue: true,
  },
}

export const Indeterminate: Story = {
  args: {
    value: null,
    label: 'Preparing upload',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}

export const Variants: Story = {
  args: {
    value: 60,
  },
  render: args => (
    <div className="flex flex-col gap-4">
      {(
        [
          'primary',
          'success',
          'info',
          'warning',
          'destructive',
          'neutral',
        ] as const
      ).map(variant => (
        <Progress
          key={variant}
          {...args}
          variant={variant}
          aria-label={`${variant} progress`}
        />
      ))}
    </div>
  ),
  parameters: {
    controls: { exclude: ['variant'] },
  },
}

export const Sizes: Story = {
  args: {
    value: 60,
  },
  render: args => (
    <div className="flex flex-col gap-4">
      {(['xs', 'sm', 'md', 'lg'] as const).map(size => (
        <Progress
          key={size}
          {...args}
          size={size}
          aria-label={`${size} progress`}
        />
      ))}
    </div>
  ),
  parameters: {
    controls: { exclude: ['size'] },
  },
}

export const CustomFormat: Story = {
  args: {
    label: 'Steps completed',
    value: 3,
    max: 5,
    showValue: true,
    formatValue: 'fraction' as never,
  },
}

const AnimatedProgress = (args: ProgressProps) => {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setValue(v => (v >= 100 ? 0 : v + 5))
    }, 300)
    return () => clearInterval(id)
  }, [])
  return (
    <Progress
      {...args}
      value={value}
      variant={value === 100 ? 'success' : args.variant}
    />
  )
}

export const Live: Story = {
  args: {
    label: 'Uploading',
    showValue: true,
  },
  render: args => <AnimatedProgress {...args} />,
  parameters: {
    controls: { exclude: ['value'] },
    chromatic: { disableSnapshot: true },
  },
}
