import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  CheckboxGroup,
  type CheckboxOption,
} from '@/components/form/checkbox/CheckboxGroup'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const meta: Meta<typeof CheckboxGroup> = {
  title: 'Components/Form/Checkbox/Checkbox Group',
  component: CheckboxGroup,
  tags: ['category:forms-and-inputs'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Checkbox',
        text: 'For a single option, use a {checkbox}.',
      },
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'When only one option is allowed, use a {radio group}.',
      },
    ],
    layout: 'centered',
    playground: {
      fields: {
        value: { $self: { optionsFrom: 'options' } },
        defaultValue: { $self: { optionsFrom: 'options' } },
      },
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
    layout: {
      control: 'radio',
      options: ['vertical', 'horizontal'],
      description: 'Layout direction for the group',
      table: {
        type: { summary: 'vertical | horizontal' },
        defaultValue: { summary: 'vertical' },
      },
    },
    gap: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Gap size between checkboxes',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    name: {
      control: 'text',
      description:
        'Form field name of every checkbox. It also names the group when there is no aria-label or aria-labelledby.',
      table: { type: { summary: 'string' }, defaultValue: { summary: '-' } },
    },
    'aria-label': {
      control: 'text',
      description:
        'Accessible name of the group, read before each option. Use it when there is no visible group label.',
      table: { type: { summary: 'string' }, defaultValue: { summary: '-' } },
    },
    'aria-labelledby': {
      control: 'text',
      description:
        'Id of a visible element that names the group, like a heading or a legend. It wins over aria-label.',
      table: { type: { summary: 'string' }, defaultValue: { summary: '-' } },
    },
    options: {
      control: 'object',
      description: 'Array of checkbox options',
      table: { type: { summary: 'CheckboxOption[]' } },
    },
    value: {
      control: 'object',
      description: 'Controlled selected values',
      table: { type: { summary: 'string[]' } },
    },
    defaultValue: {
      control: 'object',
      description: 'Uncontrolled initial values',
      table: { type: { summary: 'string[]' } },
    },
    onChange: {
      action: 'changed',
      description: 'Change handler',
      table: { type: { summary: '(values: string[]) => void' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disable all checkboxes',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description: 'Custom className',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    layout: 'vertical',
    gap: 'md',
    name: 'example',
    'aria-label': 'Example options',
    options: [
      { value: 'one', label: 'Option One' },
      { value: 'two', label: 'Option Two' },
      { value: 'three', label: 'Option Three', disabled: true },
    ],
    disabled: false,
  },
}

export default meta

type Story = StoryObj<typeof CheckboxGroup>

const options: CheckboxOption[] = [
  { value: 'one', label: 'Option One' },
  { value: 'two', label: 'Option Two' },
  { value: 'three', label: 'Option Three', disabled: true },
]

export const Playground: Story = {
  args: {
    name: 'example',
    'aria-label': 'Example options',
    options,
    value: ['one'],
  },
}

export const Controlled: Story = {
  render: args => {
    const [vals, setVals] = useState<string[]>(['one'])
    return <CheckboxGroup {...args} value={vals} onChange={setVals} />
  },
  args: { options, 'aria-label': 'Example options' },
}
