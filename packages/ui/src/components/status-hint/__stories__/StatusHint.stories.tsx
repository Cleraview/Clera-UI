import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { RiFlaskLine } from 'react-icons/ri'
import { Button } from '@/components/button'
import { StatusHint } from '@/components/status-hint'
import type {
  StatusHintSlot,
  StatusHintVariant,
} from '@/components/status-hint'
import { POPOVER_ALIGNS, POPOVER_SIDES } from '@/components/popover'

const VARIANTS: StatusHintVariant[] = [
  'info',
  'success',
  'warning',
  'destructive',
  'primary',
  'neutral',
]

const SLOTS: StatusHintSlot[] = [
  'icon',
  'text',
  'label',
  'description',
  'indicator',
  'popover',
  'title',
  'content',
]

const union = (values: readonly string[]) =>
  values.map(value => `'${value}'`).join(' | ')

const meta: Meta<typeof StatusHint> = {
  title: 'Components/Message/Status Hint',
  component: StatusHint,
  parameters: {
    related: [
      {
        title: 'Components/Badge',
        text: 'For a short label with nothing more to say, use a {badge}.',
      },
      {
        title: 'Components/Message/Callout',
        text: 'For a message people must not miss, use a {callout}.',
      },
      {
        title: 'Components/Tooltip',
        text: 'To name an icon button, use a {tooltip}.',
      },
    ],
    layout: 'centered',
    playground: {
      fields: {
        classNames: { $keys: { options: SLOTS, strict: true } },
      },
      code: {
        props: {
          icon: {
            default: null,
            none: { jsx: 'false' },
            flask: {
              jsx: '<RiFlaskLine />',
              imports: ["import { RiFlaskLine } from 'react-icons/ri'"],
            },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:feedback-and-status'],
  args: {
    label: 'Out of date',
    variant: 'info',
    icon: 'default' as never,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'The status in a word or two. It is always visible.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'required' },
      },
    },
    description: {
      control: 'text',
      description:
        'A few more words next to the label. It moves to its own line when there is no room.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: VARIANTS,
      description: 'Color and meaning of the hint. It also picks the icon.',
      table: {
        type: { summary: union(VARIANTS) },
        defaultValue: { summary: 'info' },
      },
    },
    appearance: {
      control: { type: 'inline-radio' },
      options: ['tinted', 'plain'],
      description:
        'Use `tinted` for a soft background, or `plain` for no background inside tables and lists.',
      table: {
        type: { summary: "'tinted' | 'plain'" },
        defaultValue: { summary: 'tinted' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Text size and height. `sm` is 24px tall and `md` is 28px.',
      table: {
        type: { summary: "'sm' | 'md'" },
        defaultValue: { summary: 'md' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['default', 'none', 'flask'],
      description:
        'Icon before the label. Leave it out to get the icon for the `variant`, or pass `false` to show none.',
      mapping: {
        default: undefined,
        none: false,
        flask: <RiFlaskLine />,
      },
      labels: {
        default: 'Variant icon',
        none: 'None',
        flask: 'Flask icon',
      },
      table: {
        type: { summary: 'ReactNode | false' },
        defaultValue: { summary: 'icon for the variant' },
      },
    },
    title: {
      control: 'text',
      description:
        'Heading of the popover. It also names the popover for screen readers. Without it, the `label` does.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    children: {
      control: 'text',
      description:
        'Content of the popover. Without `children` and `title`, the hint is plain text and not a button.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    openOn: {
      control: { type: 'inline-radio' },
      options: ['click', 'hover'],
      description:
        'What opens the popover. With `hover`, a click, a tap and the keyboard still work.',
      table: {
        type: { summary: "'click' | 'hover'" },
        defaultValue: { summary: 'click' },
      },
    },
    side: {
      control: { type: 'select' },
      options: POPOVER_SIDES,
      description:
        'Side of the hint where the popover opens. It flips when there is no room.',
      table: {
        type: { summary: union(POPOVER_SIDES) },
        defaultValue: { summary: 'bottom' },
      },
    },
    align: {
      control: { type: 'select' },
      options: POPOVER_ALIGNS,
      description: 'How the popover lines up with the hint.',
      table: {
        type: { summary: union(POPOVER_ALIGNS) },
        defaultValue: { summary: 'start' },
      },
    },
    popoverSize: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg'],
      description:
        'Width of the popover: 240px, 320px or 384px. It never grows wider than the screen. For another width, pass a class to `classNames.popover`.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    open: {
      control: 'boolean',
      description:
        'Whether the popover is open, when you control it yourself. Pair it with `onOpenChange`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultOpen: {
      control: false,
      description: 'Whether the popover starts open, when it controls itself.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onOpenChange: {
      action: 'open changed',
      description: 'Runs with the new state when the popover opens or closes.',
      table: {
        type: { summary: '(open: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `icon`, `text`, `label`, `description`, `indicator`, `popover`, `title` and `content`. Use `ds-*` token classes so light and dark keep working.',
      table: {
        type: { summary: 'Partial<Record<StatusHintSlot, string>>' },
        defaultValue: { summary: '{}' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the hint itself.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
}
export default meta

type Story = StoryObj<typeof StatusHint>

export const Default: Story = {
  args: {
    variant: 'warning',
    label: 'Out of date',
    description: 'Updated 65 days ago',
    title: 'This page may be out of date',
    children: 'Check the history before you rely on it.',
  },
}

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Each variant brings its own color and icon.',
      },
    },
  },
  render: ({ children: _children, title: _title, ...args }) => (
    <div className="flex max-w-[560px] flex-wrap gap-space-sm">
      <StatusHint {...args} variant="info" label="Beta">
        This feature is still changing.
      </StatusHint>
      <StatusHint {...args} variant="success" label="Synced">
        All 24 files are up to date.
      </StatusHint>
      <StatusHint {...args} variant="warning" label="Out of date">
        Last updated 65 days ago.
      </StatusHint>
      <StatusHint {...args} variant="destructive" label="2 errors">
        Add a title and choose a cover image.
      </StatusHint>
      <StatusHint {...args} variant="primary" label="Suggested">
        Based on the pages your team opens most.
      </StatusHint>
      <StatusHint {...args} variant="neutral" label="Archived">
        Maya archived this project in May.
      </StatusHint>
    </div>
  ),
}

export const Plain: Story = {
  args: { appearance: 'plain' },
  parameters: {
    docs: {
      description: {
        story: 'No background, for tables, lists and other busy places.',
      },
    },
  },
  render: ({ children: _children, title: _title, ...args }) => (
    <div className="flex flex-col items-start gap-space-xs">
      <StatusHint
        {...args}
        variant="success"
        label="Synced"
        description="Just now"
      />
      <StatusHint
        {...args}
        variant="warning"
        label="Out of date"
        description="Updated 65 days ago"
      >
        Check the history before you rely on it.
      </StatusHint>
      <StatusHint
        {...args}
        variant="destructive"
        label="2 errors"
        description="Fix to publish"
      >
        Add a title and choose a cover image.
      </StatusHint>
    </div>
  ),
}

export const TextOnly: Story = {
  args: {
    variant: 'success',
    label: 'Synced',
    description: 'Just now',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Without `children` and `title` there is nothing to open, so the hint is plain text with no arrow.',
      },
    },
  },
}

export const Sizes: Story = {
  render: ({ children: _children, title: _title, ...args }) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <StatusHint {...args} size="sm" label="Small">
        24 pixels tall.
      </StatusHint>
      <StatusHint {...args} size="md" label="Medium">
        28 pixels tall.
      </StatusHint>
    </div>
  ),
}

export const CustomIcon: Story = {
  render: ({ children: _children, title: _title, ...args }) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <StatusHint {...args} icon={<RiFlaskLine />} label="Experiment">
        Half of your visitors see this version.
      </StatusHint>
      <StatusHint {...args} icon={false} label="No icon">
        The label says enough on its own.
      </StatusHint>
    </div>
  ),
}

export const RichContent: Story = {
  args: {
    variant: 'destructive',
    label: '2 errors',
    description: 'Fix to publish',
    title: 'Before you publish',
  },
  parameters: {
    docs: {
      description: {
        story: 'The popover takes any content, like a list and a link.',
      },
    },
  },
  render: args => (
    <StatusHint {...args}>
      <ul className="mb-space-sm list-disc ps-5">
        <li>Add a title</li>
        <li>Choose a cover image</li>
      </ul>
      <a href="#checklist" className="font-semibold underline">
        See the checklist
      </a>
    </StatusHint>
  ),
}

export const PopoverPosition: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Use `side` and `align` to place the popover and `popoverSize` to set its width.',
      },
    },
  },
  render: ({ children: _children, title: _title, ...args }) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <StatusHint {...args} popoverSize="sm" label="Small, below">
        A short note.
      </StatusHint>
      <StatusHint
        {...args}
        side="top"
        align="center"
        popoverSize="lg"
        label="Large, above"
      >
        More room for a longer explanation, a list or a small form.
      </StatusHint>
    </div>
  ),
}

export const OpenOnHover: Story = {
  args: {
    openOn: 'hover',
    label: 'Beta',
    description: 'What is this?',
    children: 'This feature is still changing. Expect small updates each week.',
  },
}

export const Controlled: Story = {
  args: {
    label: 'Beta',
    children: 'This feature is still changing.',
  },
  render: function ControlledHint(args) {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <div className="flex flex-wrap items-center gap-space-sm">
        <StatusHint {...args} open={isOpen} onOpenChange={setIsOpen} />
        <Button
          size="sm"
          variant="outlineSecondary"
          onClick={() => setIsOpen(true)}
        >
          Show the hint
        </Button>
      </div>
    )
  },
}

export const CustomSections: Story = {
  args: {
    variant: 'info',
    label: 'Two people are editing',
    description: 'Live',
    title: 'Maya Chen and Sam Ortiz',
    children: 'Changes are saved every few seconds.',
    className: 'rounded-full border border-ds-info px-4 hover:bg-ds-neutral',
    classNames: {
      icon: 'text-ds-info',
      text: 'gap-x-3',
      label: 'font-bold',
      description: 'text-ds-info',
      indicator: 'text-ds-info',
      popover: 'w-72 rounded-md border-ds-info bg-ds-info',
      title: 'text-ds-heading-sm',
      content: 'text-ds-subtle',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Every part can be restyled. `className` sets the hint and `classNames` sets each part, the popover included.',
      },
    },
  },
}
