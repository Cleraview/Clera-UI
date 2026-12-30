import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Button } from '@/components/button'
import { usePresence, usePresenceList } from '..'

const PresenceDemo = ({
  appear = true,
  timeout = 600,
}: {
  appear?: boolean
  timeout?: number
}) => {
  const [open, setOpen] = useState(true)
  const presence = usePresence(open, { appear, timeout })
  return (
    <div className="flex h-40 w-72 flex-col items-center gap-space-md">
      <Button size="sm" variant="outlineLight" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'}
      </Button>
      {presence.mounted && (
        <div
          {...presence.props}
          className="w-full rounded-md border border-ds-default bg-ds-elevation-surface p-space-sm text-ds-body-md text-ds-default shadow-(--shadow-ds-elevation-raised) data-[state=entering]:animate-ds-scale-in data-[state=exiting]:animate-ds-scale-out motion-reduce:animate-none!"
        >
          State is <strong>{presence.state}</strong>
        </div>
      )}
    </div>
  )
}

const meta: Meta<typeof PresenceDemo> = {
  title: 'Hooks/Motion/usePresence',
  component: PresenceDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Components/Animate',
        text: 'For ready made enter and exit motion, use {animate}.',
      },
      {
        title: 'Hooks/Motion/useReducedMotion',
        text: 'To skip motion when people ask for less, use {useReducedMotion}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
  },
  argTypes: {
    appear: {
      control: 'boolean',
      description: 'Plays the enter phase on the first render.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    timeout: {
      control: { type: 'number', min: 0, step: 100 },
      description:
        'Milliseconds before a phase settles if no animation ends it.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '600' } },
    },
  },
  args: { appear: true, timeout: 600 },
}

export default meta
type Story = StoryObj<typeof PresenceDemo>

export const Default: Story = {}

const tags = ['Design', 'Research', 'Release', 'Docs', 'Motion', 'Tokens']

const ListDemo = ({
  appear = false,
  timeout = 600,
}: {
  appear?: boolean
  timeout?: number
}) => {
  const [items, setItems] = useState(tags.slice(0, 3))
  const entries = usePresenceList(items, item => item, { appear, timeout })
  const next = tags.find(tag => !items.includes(tag))
  return (
    <div className="flex w-80 flex-col items-center gap-space-md">
      <Button
        size="sm"
        variant="outlineLight"
        disabled={!next}
        onClick={() => next && setItems([...items, next])}
      >
        Add a tag
      </Button>
      <ul className="flex min-h-8 flex-wrap justify-center gap-space-xs">
        {entries.map(entry => (
          <li
            key={entry.key}
            {...entry.props}
            className="data-[state=entering]:animate-ds-pop-in data-[state=exiting]:animate-ds-scale-out motion-reduce:animate-none!"
          >
            <button
              type="button"
              aria-label={`Remove ${entry.item}`}
              disabled={entry.state === 'exiting'}
              onClick={() =>
                setItems(items.filter(item => item !== entry.item))
              }
              className="cursor-pointer rounded-full border border-ds-default px-space-sm py-0.5 text-ds-label-sm text-ds-default hover:bg-ds-neutral-subtle-hovered"
            >
              {entry.item} ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const List: Story = {
  render: args => <ListDemo {...args} />,
  args: { appear: false },
}
