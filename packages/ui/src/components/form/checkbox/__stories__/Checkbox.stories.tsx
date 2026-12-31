import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Checkbox } from '../Checkbox'
import { Card } from '@/components/card'
import { cn } from '@/utils/tailwind'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Form/Checkbox',
  component: Checkbox,
  tags: ['dev', 'category:forms-and-inputs'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Checkbox/Checkbox Group',
        text: 'For several related options, use a {checkbox group}.',
      },
      {
        title: 'Components/Form/Switch',
        text: 'For a setting that applies right away, use a {switch}.',
      },
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'When only one option is allowed, use a {radio group}.',
      },
    ],
    layout: 'centered',
    playground: {
      actions: {
        onChange: {
          run: ({ value, updateArgs }: PlaygroundRun) =>
            updateArgs({ checked: value }),
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [checked, setChecked] = useState({{checked}})'],
            handler: 'setChecked',
            bind: { checked: 'checked' },
          },
        },
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'The label to display next to the checkbox.',
      table: { type: { summary: 'ReactNode' } },
    },
    checked: {
      control: 'boolean',
      description:
        'The controlled checked state of the checkbox. Must be used with `onChange`.',
      table: { type: { summary: 'boolean' } },
    },
    defaultChecked: {
      control: 'boolean',
      description: 'The default checked state for an uncontrolled checkbox.',
      table: { type: { summary: 'boolean' } },
    },
    inputSize: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description:
        'Size of the box, the check mark and the label text. Matches the field sizes of `Input` and `Select`.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents user interaction with the checkbox.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Marks the checkbox as required for form submission.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onChange: {
      action: 'checked changed',
      description: 'Event handler called when the checked state changes.',
      table: { type: { summary: '(checked: boolean) => void' } },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for custom styling.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    label: 'Accept terms and conditions',
    disabled: false,
    required: false,
  },
}
export default meta

type Story = StoryObj<typeof Checkbox>

export const Default: Story = {
  render: args => {
    const [checked, setChecked] = useState(false)
    return <Checkbox {...args} checked={checked} onChange={setChecked} />
  },
  args: {
    label: 'Click me',
  },
}

export const Checked: Story = {
  render: args => {
    return <Checkbox {...args} checked={true} />
  },
  args: {
    label: 'I am checked by default',
  },
}

export const Disabled: Story = {
  render: args => {
    return (
      <div className="flex flex-col gap-4">
        <Checkbox {...args} label="Disabled (Unchecked)" />
        <Checkbox {...args} label="Disabled (Checked)" checked={true} />
      </div>
    )
  },
  args: {
    disabled: true,
  },
}

export const CustomLabel: Story = {
  render: args => {
    const [checked, setChecked] = useState(false)
    return (
      <Card
        padding={null}
        className={cn(
          'border border-ds-default',
          checked
            ? 'bg-ds-accent-violet-subtlest border-ds-selected'
            : 'hover:bg-ds-neutral-hovered/10 transition-colors duration-200'
        )}
      >
        <Card.Content className="flex flex-col gap-space-md">
          <Checkbox
            {...args}
            checked={checked}
            onChange={setChecked}
            className="p-space-md"
            label={
              <div className="flex flex-col gap-space-xs">
                <label>
                  I agree to the{' '}
                  <a href="#" className="text-ds-primary underline">
                    Terms and Conditions
                  </a>
                </label>
                <label className="text-ds-body-md text-ds-subtlest">
                  By checking this box, you consent to our collection and use of
                  your data as described in our Privacy Policy.
                </label>
              </div>
            }
          />
        </Card.Content>
      </Card>
    )
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Checkbox
          key={size}
          {...args}
          inputSize={size}
          defaultChecked
          label={`Email me about updates (${size})`}
        />
      ))}
    </div>
  ),
  parameters: {
    controls: { exclude: ['inputSize'] },
    docs: {
      description: {
        story:
          'The box, check mark and label grow together. Each size uses the same label text as the field of the same size.',
      },
    },
  },
}

export const Playground: Story = {
  args: { checked: false },
}
