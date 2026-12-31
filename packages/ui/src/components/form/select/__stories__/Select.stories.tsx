import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Select } from '../Select'
import { useState } from 'react'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const meta: Meta<typeof Select> = {
  title: 'Components/Form/Select',
  component: Select,
  tags: ['dev', 'category:forms-and-inputs'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Combo Box',
        text: 'For a long list that needs search, use a {combo box}.',
      },
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'To show a few options all at once, use a {radio group}.',
      },
      {
        title: 'Components/Dropdown Menu',
        text: 'For actions instead of values, use a {dropdown menu}.',
      },
    ],
    actions: { argTypesRegex: '^on.*' },
    layout: 'centered',
    playground: {
      actions: {
        onChange: {
          run: ({ value, updateArgs }: PlaygroundRun) =>
            updateArgs({ value: value }),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [value, setValue] = useState({{value}})'],
            handler: 'setValue',
            bind: { value: 'value' },
          },
        },
      },
    },
  },
  argTypes: {
    fullWidth: {
      control: 'boolean',
      type: 'boolean',
      description:
        'Determines if the select should take up the full width of its container',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Determines if the select is required',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    inputSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'The size of the select',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: 'select',
      options: ['none', 'sm', 'md', 'full'],
      description: 'Corner radius of the select. Use `full` for a pill shape.',
      table: {
        type: { summary: 'none | sm | md | full' },
        defaultValue: { summary: 'sm' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Determines if the select is disabled',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    readOnly: {
      control: 'boolean',
      description: 'Determines if the select is read-only',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    hasError: {
      control: 'boolean',
      description: 'Determines if the select has an error',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    label: {
      control: 'text',
      description: 'Label for the select input',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    options: {
      control: 'object',
      description: 'Options for the select input',
      table: {
        type: { summary: '{ value: string; label: string }[]' },
        defaultValue: { summary: '[]' },
      },
    },
    value: {
      control: 'text',
      description:
        'The current value of the select. If provided, the component will be controlled.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    defaultValue: {
      control: 'text',
      description:
        'The initial value of the select. Use when the component is not controlled.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    onChange: {
      action: 'changed',
      description: 'Callback fired when the value is changed',
      table: {
        type: { summary: '(value: string) => void' },
        defaultValue: { summary: '' },
      },
    },
    onBlur: {
      action: 'blurred',
      description: 'Callback fired when the select is blurred',
      table: {
        type: { summary: '() => void' },
        defaultValue: { summary: '' },
      },
    },
    'aria-label': {
      control: 'text',
      description:
        'Names the select for screen readers when there is no visible `label`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    'aria-describedby': {
      control: false,
      description:
        'The id of help or error text that describes the select. `FormItem` sets it for its error message.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
  },
  args: {
    label: 'Label',
    options: [
      { value: '', label: 'Select an option' },
      { value: 'option1', label: 'Option 1', disabled: true },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ],
    inputSize: 'md',
  },
  decorators: [
    Story => (
      <div className="min-w-[200px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
}

export const Rounded: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      <Select {...args} rounded="none" label="No radius" />
      <Select {...args} rounded="sm" label="Small radius" />
      <Select {...args} rounded="md" label="Medium radius" />
      <Select {...args} rounded="full" label="Pill" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Set `rounded` to match the shape of nearby controls, for example `full` inside a pill toolbar.',
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const ReadOnly: Story = {
  args: {
    readOnly: true,
  },
}

export const WithError: Story = {
  args: {
    hasError: true,
  },
}

export const Controlled: Story = {
  render: args => {
    const [value, setValue] = useState('option2')
    return (
      <div className="min-w-[200px] flex flex-col gap-space-sm">
        <Select {...args} value={value} onChange={setValue} />
        <p className="text-ds-subtle text-ds-body-sm">Chose: {value}</p>
      </div>
    )
  },
}

export const WithoutLabel: Story = {
  args: {
    defaultValue: '',
    label: 'Please select an option p-0 (must be provided for accessibility)',
  },
  decorators: [
    StoryComponent => (
      <div className="max-w-[200px]">
        <StoryComponent />
      </div>
    ),
  ],
}

export const NoLabel: Story = {
  args: {
    label: '',
    'aria-label': 'Plan',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Without a visible label, pass `aria-label` so screen readers can still name the select.',
      },
    },
  },
}
export const Playground: Story = {
  args: { value: 'option2' },
}
