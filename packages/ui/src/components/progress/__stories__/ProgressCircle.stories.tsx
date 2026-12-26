import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiCheck, FiUploadCloud } from 'react-icons/fi'
import { ProgressCircle, type ProgressCircleProps } from '..'

const VARIANTS = [
  'primary',
  'success',
  'info',
  'warning',
  'destructive',
  'neutral',
] as const

const meta: Meta<typeof ProgressCircle> = {
  title: 'Components/Progress/Progress Circle',
  component: ProgressCircle,
  parameters: {
    related: [
      {
        title: 'Components/Progress/Progress Bar',
        text: 'For progress across a wide space, use a {progress bar}.',
      },
      {
        title: 'Components/Progress/Progress Border',
        text: 'To show progress around an existing element, use a {progress border}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          formatValue: {
            percent: null,
            fraction: { jsx: '(value, max) => `${value}/${max}`' },
            remaining: { jsx: '(value, max) => `${max - value}`' },
          },
          children: {
            none: null,
            'upload icon': {
              jsx: '<FiUploadCloud aria-hidden="true" />',
              imports: ["import { FiUploadCloud } from 'react-icons/fi'"],
            },
            'check icon': {
              jsx: '<FiCheck aria-hidden="true" />',
              imports: ["import { FiCheck } from 'react-icons/fi'"],
            },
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
        'Current progress. Pass `null` or leave it out for a spinning ring.',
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
      description: 'Color of the filled part of the ring.',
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
      description:
        'Diameter of the ring, 24px, 32px, 48px or 64px. The value in the middle is hidden at `xs`.',
      table: {
        type: { summary: "'xs' | 'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    thickness: {
      control: { type: 'range', min: 1, max: 12, step: 1 },
      description:
        'Stroke width in px. Defaults to 3, 3, 4 or 6 depending on `size`.',
      table: {
        type: { summary: 'number' },
      },
    },
    label: {
      control: 'text',
      description:
        'Text shown next to the ring. It also becomes the accessible name.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    showValue: {
      control: 'boolean',
      description:
        'Show the formatted value in the middle of the ring. Hidden while indeterminate and at `xs`.',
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
        fraction: (value: number, max: number) => `${value}/${max}`,
        remaining: (value: number, max: number) => `${max - value}`,
      },
      description: 'Formats the value shown by `showValue`.',
      table: {
        type: { summary: '(value: number, max: number) => string' },
        defaultValue: { summary: 'percentage, e.g. "40%"' },
      },
    },
    children: {
      control: { type: 'select' },
      options: ['none', 'upload icon', 'check icon'],
      mapping: {
        none: undefined,
        'upload icon': <FiUploadCloud aria-hidden="true" />,
        'check icon': <FiCheck aria-hidden="true" />,
      },
      description:
        'Custom content for the middle of the ring. Replaces the value from `showValue`.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the wrapper.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  args: {
    value: 64,
    max: 100,
    variant: 'primary',
    size: 'md',
    showValue: true,
    formatValue: 'percent' as never,
    children: 'none' as never,
  },
}

export default meta
type Story = StoryObj<typeof ProgressCircle>

export const Default: Story = {
  args: {
    'aria-label': 'Upload progress',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Uploading files',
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
  render: args => (
    <div className="flex flex-wrap items-center gap-4">
      {VARIANTS.map(variant => (
        <ProgressCircle
          key={variant}
          {...args}
          variant={variant}
          aria-label={`${variant} progress`}
        />
      ))}
    </div>
  ),
  argTypes: {
    variant: { control: false },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex items-center gap-4">
      {(['xs', 'sm', 'md', 'lg'] as const).map(size => (
        <ProgressCircle
          key={size}
          {...args}
          size={size}
          aria-label={`${size} progress`}
        />
      ))}
    </div>
  ),
  argTypes: {
    size: { control: false },
  },
}

export const CustomContent: Story = {
  args: {
    size: 'lg',
    value: 100,
    variant: 'success',
    children: 'check icon' as never,
    'aria-label': 'Upload complete',
  },
}

const LiveCircle = (args: ProgressCircleProps) => {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setValue(v => (v >= 100 ? 0 : v + 5)), 300)
    return () => clearInterval(id)
  }, [])
  return (
    <ProgressCircle
      {...args}
      value={value}
      variant={value === 100 ? 'success' : args.variant}
    />
  )
}

export const Live: Story = {
  args: {
    label: 'Uploading',
  },
  render: args => <LiveCircle {...args} />,
  parameters: {
    controls: { exclude: ['value'] },
    chromatic: { disableSnapshot: true },
  },
}
