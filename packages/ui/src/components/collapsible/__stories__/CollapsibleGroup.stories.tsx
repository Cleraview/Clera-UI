import type { Meta, StoryObj } from '@storybook/nextjs'
import { RiArrowDownSLine } from 'react-icons/ri'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import {
  Collapsible,
  CollapsibleGroup,
  useCollapsibleGroup,
  type CollapsibleGroupDensity,
  type CollapsibleGroupSingleProps,
} from '@/components/collapsible'
import { useCollapsible } from '@/hooks/utilities/use-collapsible'
import { cn } from '@/utils/tailwind'

const DATA_SECTIONS = [
  {
    value: 'region',
    title: 'Region',
    body: 'Where your data is stored and processed. Changing region moves existing data and can take up to an hour.',
  },
  {
    value: 'retention',
    title: 'Retention',
    body: 'How long deleted items can be restored before they are removed for good.',
  },
  {
    value: 'audit',
    title: 'Audit log',
    body: 'Who can read the log, and how far back it goes.',
  },
]

const DataSections = () =>
  DATA_SECTIONS.map(section => (
    <Collapsible
      key={section.value}
      value={section.value}
      title={section.title}
      size="sm"
    >
      <p className="text-ds-subtle">{section.body}</p>
    </Collapsible>
  ))

const DENSITIES: { density: CollapsibleGroupDensity; label: string }[] = [
  { density: 'compact', label: 'compact' },
  { density: 'balanced', label: 'balanced, the default' },
  { density: 'spacious', label: 'spacious' },
]

const GroupToolbar = () => {
  const { openAll, closeAll } = useCollapsibleGroup()
  return (
    <div className="flex justify-end gap-space-xs pb-space-xs">
      <Button size="xs" variant="ghost" onClick={openAll}>
        Expand all
      </Button>
      <Button size="xs" variant="ghost" onClick={closeAll}>
        Collapse all
      </Button>
    </div>
  )
}

const PlanCard = () => {
  const { isOpen, triggerProps, regionProps } = useCollapsible({
    value: 'plan',
  })
  return (
    <div className="rounded-md border border-ds-default p-space-sm">
      <div className="flex items-center gap-space-sm">
        <span className="flex-1 text-ds-label-lg font-semibold text-ds-default">
          Plan
        </span>
        <Badge variant="success">Pro</Badge>
        <Button
          size="xs"
          variant="outlineSecondary"
          icon={
            <RiArrowDownSLine
              aria-hidden
              className={cn(
                'motion-safe:transition-transform',
                isOpen && 'rotate-180'
              )}
            />
          }
          iconPosition="right"
          {...triggerProps}
        >
          {isOpen ? 'Hide' : 'Details'}
        </Button>
      </div>
      <p
        {...regionProps}
        className="pt-space-xs text-ds-body-sm text-ds-subtle data-[state=closed]:hidden"
      >
        20 seats, 1 TB storage, renews on 1 March.
      </p>
    </div>
  )
}

const meta: Meta<typeof CollapsibleGroup> = {
  title: 'Components/Collapsible/Collapsible Group',
  component: CollapsibleGroup,
  parameters: {
    related: [
      {
        title: 'Components/Collapsible',
        text: 'Each section in the group is a {Collapsible}.',
      },
      {
        title: 'Components/Accordion',
        text: 'For a standard list of sections from data, with arrow key navigation, use an {accordion}.',
      },
    ],
    layout: 'centered',
  },
  tags: ['dev', 'category:content-and-media'],
  decorators: [
    Story => (
      <div className="w-[min(420px,calc(100vw-2rem))]">
        <Story />
      </div>
    ),
  ],
  args: {
    density: 'balanced',
    dividers: true,
    collapsible: true,
  },
  argTypes: {
    type: {
      control: false,
      description:
        '`single` keeps one section open at a time. `multiple` lets several stay open.',
      table: {
        type: { summary: "'single' | 'multiple'" },
        defaultValue: { summary: 'single' },
      },
    },
    value: {
      control: false,
      description:
        'The open section, or the open sections with `type="multiple"`. Pass it with `onValueChange` to control the group.',
      table: {
        type: { summary: 'string | string[]' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultValue: {
      control: false,
      description: 'The sections that start open when you do not pass `value`.',
      table: {
        type: { summary: 'string | string[]' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onValueChange: {
      control: false,
      description:
        'Called when sections open or close. It gets a string with `type="single"`, an empty string when none is open, and an array with `type="multiple"`.',
      table: {
        type: {
          summary: '(value: string) => void | (value: string[]) => void',
        },
        defaultValue: { summary: 'undefined' },
      },
    },
    collapsible: {
      control: 'boolean',
      description:
        'With `type="single"`, whether the open section can be closed so that none is open.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    density: {
      control: { type: 'inline-radio' },
      options: ['compact', 'balanced', 'spacious'],
      description:
        'Padding above and below every row. `compact` fits side panels and long lists, `balanced` fits most pages and `spacious` fits a short list that is the main thing on the page.',
      table: {
        type: { summary: "'compact' | 'balanced' | 'spacious'" },
        defaultValue: { summary: 'balanced' },
      },
    },
    dividers: {
      control: 'boolean',
      description:
        'Draws a line between sections. Other children, like a toolbar, get no line.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: false,
      description:
        'The sections. Give each `Collapsible` a unique `value`, or build your own with `useCollapsible({ value })`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'required' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the root element, like a `gap-*`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof CollapsibleGroup>

export const Basic: Story = {
  render: args => {
    const { density, dividers, collapsible, className } =
      args as CollapsibleGroupSingleProps
    return (
      <CollapsibleGroup
        type="single"
        defaultValue="region"
        density={density}
        dividers={dividers}
        collapsible={collapsible}
        className={className}
      >
        <DataSections />
      </CollapsibleGroup>
    )
  },
}

export const Density: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`density` sets the padding of every row at once, so the list fits the surface it sits on.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-space-lg">
      {DENSITIES.map(({ density, label }) => (
        <div key={density} className="flex flex-col gap-space-xs">
          <span className="text-ds-body-sm text-ds-subtle">{label}</span>
          <CollapsibleGroup
            dividers
            density={density}
            defaultValue="region"
            aria-label={`Data settings, ${label}`}
          >
            <DataSections />
          </CollapsibleGroup>
        </div>
      ))}
    </div>
  ),
}

export const ExpandAll: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With `type="multiple"` several sections stay open. `useCollapsibleGroup` gives anything inside the group `openAll` and `closeAll`.',
      },
    },
  },
  render: () => (
    <CollapsibleGroup type="multiple" dividers defaultValue={['region']}>
      <GroupToolbar />
      <DataSections />
    </CollapsibleGroup>
  ),
}

export const CustomItems: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Any disclosure built with `useCollapsible({ value })` joins the group, so your own cards and the `Collapsible` component share one open state.',
      },
    },
  },
  render: () => (
    <CollapsibleGroup defaultValue="plan" className="gap-space-sm">
      <PlanCard />
      <Collapsible value="billing" title="Billing" variant="outline" size="sm">
        <p className="text-ds-subtle">Visa ending in 4242, billed monthly.</p>
      </Collapsible>
      <Collapsible value="members" title="Members" variant="outline" size="sm">
        <p className="text-ds-subtle">12 of 20 seats used.</p>
      </Collapsible>
    </CollapsibleGroup>
  ),
}
