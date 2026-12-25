import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { FaCheck } from 'react-icons/fa'
import { HiXMark } from 'react-icons/hi2'
import { Switch } from '..'

type PlaygroundRun = {
  value: unknown
  updateArgs: (args: Record<string, unknown>) => void
}

const meta: Meta<typeof Switch> = {
  title: 'Components/Form/Switch',
  component: Switch,
  tags: ['dev', 'category:forms-and-inputs'],
  parameters: {
    related: [
      {
        title: 'Components/Form/Checkbox',
        text: 'For a choice that is saved with a form, use a {checkbox}.',
      },
      {
        title: 'Components/Form/Radio/Radio Group',
        text: 'For more than two options, use a {radio group}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          checkedChildren: {
            none: null,
            check: {
              jsx: '<FaCheck />',
              imports: ["import { FaCheck } from 'react-icons/fa'"],
            },
          },
          unCheckedChildren: {
            none: null,
            x: {
              jsx: '<HiXMark />',
              imports: ["import { HiXMark } from 'react-icons/hi2'"],
            },
          },
        },
      },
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
    autoFocus: {
      control: 'boolean',
      description: 'Whether get focus when component mounted',
      table: { defaultValue: { summary: 'false' } },
    },
    checked: {
      control: 'boolean',
      description: 'Determine whether the Switch is checked',
      table: { defaultValue: { summary: 'false' } },
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Initial checked state',
      table: { defaultValue: { summary: 'false' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disable switch',
      table: { defaultValue: { summary: 'false' } },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg'],
      description:
        'Size of the track and thumb. `sm` is 16px tall, `md` 20px and `lg` 24px.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: [
        'primary',
        'secondary',
        'success',
        'info',
        'warning',
        'destructive',
        'light',
      ],
      description: 'Color of the track when the switch is on.',
      table: {
        type: {
          summary:
            "'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'destructive' | 'light'",
        },
        defaultValue: { summary: 'primary' },
      },
    },
    label: {
      control: 'text',
      description:
        'Visible text next to the switch that names it. Clicking it toggles the switch. Without a label, pass `aria-label` so screen readers can name the switch.',
      table: { type: { summary: 'ReactNode' } },
    },
    checkedChildren: {
      control: 'text',
      description:
        'The content shown inside the track when the switch is on. It is decorative, screen readers announce the state on their own.',
    },
    unCheckedChildren: {
      control: 'text',
      description:
        'The content shown inside the track when the switch is off. It is decorative, screen readers announce the state on their own.',
    },
    onChange: {
      action: 'changed',
      description: 'Trigger when the checked state is changing',
    },
    onClick: {
      action: 'clicked',
      description: 'Trigger when clicked',
    },
    className: {
      control: 'text',
      description: 'Additional className applied to root element',
    },
  },
  args: {
    label: 'Email me when an invoice is paid',
    size: 'md',
    variant: 'primary',
    disabled: false,
    checkedChildren: <FaCheck />,
    unCheckedChildren: <HiXMark />,
  },
}

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {
  render: () => {
    const [checked, setChecked] = useState(false)
    const handleChange = (nextChecked: boolean) => {
      setChecked(nextChecked)
    }
    return (
      <Switch
        label="Email me when an invoice is paid"
        checked={checked}
        onChange={handleChange}
      />
    )
  },
}

export const Playground: Story = {
  argTypes: {
    checkedChildren: {
      control: { type: 'inline-radio' },
      options: ['none', 'check'],
      mapping: { none: undefined, check: <FaCheck /> },
    },
    unCheckedChildren: {
      control: { type: 'inline-radio' },
      options: ['none', 'x'],
      mapping: { none: undefined, x: <HiXMark /> },
    },
  },
  args: {
    checked: false,
    checkedChildren: 'check' as never,
    unCheckedChildren: 'x' as never,
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex items-center gap-space-md">
      <Switch {...args} size="sm" label="Small" defaultChecked />
      <Switch {...args} size="md" label="Medium" defaultChecked />
      <Switch {...args} size="lg" label="Large" defaultChecked />
    </div>
  ),
  args: {
    checkedChildren: undefined,
    unCheckedChildren: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          'The three sizes. `md` is the default and fits next to body text.',
      },
    },
  },
}

export const Variants: Story = {
  render: args => (
    <div className="flex flex-wrap items-center gap-space-md">
      {(
        [
          'primary',
          'secondary',
          'success',
          'info',
          'warning',
          'destructive',
          'light',
        ] as const
      ).map(variant => (
        <Switch
          key={variant}
          {...args}
          variant={variant}
          label={variant.charAt(0).toUpperCase() + variant.slice(1)}
          defaultChecked
        />
      ))}
    </div>
  ),
  args: {
    checkedChildren: undefined,
    unCheckedChildren: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: 'The track color when the switch is on.',
      },
    },
  },
}

export const WithLabels: Story = {
  render: args => (
    <div className="flex items-center gap-space-md">
      <Switch {...args} size="sm" label="Small" defaultChecked />
      <Switch {...args} size="md" label="Medium" defaultChecked />
      <Switch {...args} size="lg" label="Large" defaultChecked />
    </div>
  ),
  args: {
    checkedChildren: 'On',
    unCheckedChildren: 'Off',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Text or icons inside the track. Both share one space, so the width stays the same when it toggles. They are hidden from screen readers, so the switch still needs a `label` that says what it controls.',
      },
    },
  },
}
