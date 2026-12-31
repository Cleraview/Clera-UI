import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { BAR, ScrollPanel, SettingsList, StackedHeadings } from './affixUsage'
import { CheckoutPage } from './checkout/CheckoutPage'
import { Affix } from '@/components/affix'
import type { AffixProps } from '@/components/affix'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'

const meta: Meta<typeof Affix> = {
  title: 'Components/Affix',
  component: Affix,
  parameters: {
    related: [
      {
        title: 'Components/Toolbar',
        text: 'To group the actions inside it, use a {toolbar}.',
      },
      {
        title: 'Components/Message/Banner',
        text: 'For a message across the top of the app, use a {banner}.',
      },
    ],
    layout: 'centered',
  },
  tags: ['dev', 'category:layout'],
  args: { side: 'top', offset: 0, disabled: false, className: BAR },
  argTypes: {
    side: {
      control: { type: 'inline-radio' },
      options: ['top', 'bottom'],
      description: 'Edge that it sticks to.',
      table: {
        type: { summary: "'top' | 'bottom'" },
        defaultValue: { summary: 'top' },
      },
    },
    offset: {
      control: { type: 'number', min: 0 },
      description:
        'Space to that edge in pixels, for example the height of a header that is always there. For a different space per screen size, pass classes like `top-14 md:top-20` instead.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Turns it off, so it scrolls away with the page.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onStuckChange: {
      action: 'stuck changed',
      description:
        'Runs with `true` when it gets stuck and with `false` when it is back in its place.',
      table: {
        type: { summary: '(isStuck: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    children: {
      control: false,
      description: 'The content that stays in view.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    className: {
      control: 'text',
      description:
        'Extra classes for the element. Use `data-stuck:` for styles that only apply while it is stuck.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
  render: args => (
    <ScrollPanel label="Settings">
      <p className="p-space-md text-ds-body-md text-ds-subtle">
        Scroll this panel. The bar stays when it reaches the edge.
      </p>
      {args.side === 'bottom' && <SettingsList />}
      <Affix {...args}>
        <span className="text-ds-label-md font-semibold text-ds-default">
          Settings
        </span>
        <Button size="sm">Save</Button>
      </Affix>
      <SettingsList />
    </ScrollPanel>
  ),
}
export default meta

type Story = StoryObj<typeof Affix>

export const Default: Story = {}

export const Bottom: Story = {
  args: { side: 'bottom' },
  parameters: {
    docs: {
      description: {
        story:
          'With `side="bottom"` it waits at the bottom edge until its own place scrolls into view.',
      },
    },
  },
}

export const Offset: Story = {
  args: { offset: 44 },
  parameters: {
    docs: {
      description: {
        story: 'Use `offset` to leave room for a header that is always there.',
      },
    },
  },
  render: args => (
    <ScrollPanel label="Settings below a header">
      <div className="sticky top-0 z-20 flex h-11 items-center bg-ds-neutral-bold px-space-md text-ds-label-md font-semibold text-ds-inverse">
        App header, 44 pixels
      </div>
      <p className="p-space-md text-ds-body-md text-ds-subtle">
        The bar stops right under the header.
      </p>
      <Affix {...args}>
        <span className="text-ds-label-md font-semibold text-ds-default">
          Settings
        </span>
        <Button size="sm">Save</Button>
      </Affix>
      <SettingsList />
    </ScrollPanel>
  ),
}

const StuckStatus = (args: AffixProps) => {
  const [isStuck, setIsStuck] = useState(false)
  return (
    <ScrollPanel label="Settings with a status">
      <p className="p-space-md text-ds-body-md text-ds-subtle">
        The badge changes when the bar gets stuck.
      </p>
      <Affix {...args} onStuckChange={setIsStuck}>
        <span className="text-ds-label-md font-semibold text-ds-default">
          Settings
        </span>
        <Badge variant={isStuck ? 'info' : 'light'} size="sm">
          {isStuck ? 'Stuck' : 'In place'}
        </Badge>
      </Affix>
      <SettingsList />
    </ScrollPanel>
  )
}

export const StuckState: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Style the stuck state with `data-stuck:` classes, or use `onStuckChange` to change the content.',
      },
    },
  },
  render: args => <StuckStatus {...args} />,
}

export const Stacked: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Give each one an `offset` as tall as the ones before it, and they pile up under each other. Keep them in the same parent, so none of them leaves early.',
      },
    },
  },
  render: () => <StackedHeadings />,
}

export const Checkout: Story = {
  args: {
    offset: 28,
    className:
      'rounded-md transition-shadow duration-200 motion-reduce:transition-none data-stuck:shadow-ds-elevation-overlay',
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'The order summary stays next to the form while the page scrolls. The `offset` is the same as the margin of the page, so it looks right with `side="top"` and `side="bottom"`.',
      },
    },
    playground: {
      code: {
        imports: [
          "import { CheckoutForm } from './CheckoutForm'",
          "import { OrderSummary } from './OrderSummary'",
        ],
        children: ['<OrderSummary />'],
        wrap: {
          before: [
            '<div className="grid grid-cols-[1fr_20rem] items-start gap-8">',
            '  <CheckoutForm />',
          ],
          after: ['</div>'],
        },
      },
    },
  },
  render: args => <CheckoutPage {...args} />,
}
