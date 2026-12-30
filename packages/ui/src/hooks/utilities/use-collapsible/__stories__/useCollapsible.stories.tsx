import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { RiArrowDownSLine, RiFilter3Line } from 'react-icons/ri'
import { Button } from '@/components/button'
import { Switch } from '@/components/form'
import { cn } from '@/utils/tailwind'
import { useCollapsible, type UseCollapsibleOptions } from '..'

const ORDER_LINES = [
  { label: 'Subtotal', value: '$84.00' },
  { label: 'Shipping', value: '$6.00' },
  { label: 'Tax', value: '$7.20' },
]

const OrderDetails = (options: UseCollapsibleOptions) => {
  const { isOpen, triggerProps, regionProps } = useCollapsible(options)
  return (
    <div className="flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-space-xs rounded-md border border-ds-default p-space-sm">
      <div className="flex items-center justify-between">
        <span className="text-ds-label-lg font-semibold text-ds-default">
          Total $97.20
        </span>
        <Button
          variant="ghost"
          size="sm"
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
          Order details
        </Button>
      </div>
      <dl
        {...regionProps}
        className="flex flex-col gap-1 border-t border-ds-default pt-space-xs text-ds-body-sm data-[state=closed]:hidden"
      >
        {ORDER_LINES.map(line => (
          <div key={line.label} className="flex justify-between">
            <dt className="text-ds-subtle">{line.label}</dt>
            <dd className="text-ds-default">{line.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const FILTERS = ['In stock only', 'Free shipping', 'On sale']

const FilterPanel = () => {
  const { triggerId, triggerProps, regionProps, setOpen } = useCollapsible()
  const closePanel = () => {
    setOpen(false)
    document.getElementById(triggerId)?.focus()
  }
  return (
    <div className="flex w-[min(28rem,calc(100vw-2rem))] flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <span className="text-ds-label-lg font-semibold text-ds-default">
          Desk lamps
        </span>
        <Button
          variant="outlineSecondary"
          size="sm"
          icon={<RiFilter3Line aria-hidden />}
          {...triggerProps}
        >
          Filters
        </Button>
      </div>
      <p className="text-ds-body-sm text-ds-subtle">24 results</p>
      <div
        {...regionProps}
        role="region"
        aria-labelledby={triggerId}
        className="flex flex-col gap-space-sm rounded-md bg-ds-elevation-surface-sunken p-space-sm data-[state=closed]:hidden"
      >
        {FILTERS.map(filter => (
          <Switch key={filter} label={filter} />
        ))}
        <Button size="sm" className="self-end" onClick={closePanel}>
          Done
        </Button>
      </div>
    </div>
  )
}

const meta: Meta<typeof OrderDetails> = {
  title: 'Hooks/Utilities/useCollapsible',
  component: OrderDetails,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Components/Collapsible',
        text: 'For a ready made section with a title and a fold animation, use {Collapsible}.',
      },
      {
        title: 'Components/Accordion',
        text: 'For a group of sections, use {Accordion}.',
      },
    ],
    layout: 'centered',
  },
  argTypes: {
    defaultOpen: {
      control: 'boolean',
      description: 'Whether it starts open when you do not control it.',
    },
    disabled: {
      control: 'boolean',
      description: 'Stops the trigger from opening and closing it.',
    },
  },
  args: {
    defaultOpen: false,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof OrderDetails>

export const Default: Story = {}

export const TriggerElsewhere: Story = {
  render: () => <FilterPanel />,
}
