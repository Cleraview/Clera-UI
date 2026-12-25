import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Burst } from '@/components/animate'
import { cn } from '@/utils/tailwind/tailwind'
import { useBurst } from '..'

const BurstDemo = ({ duration = 700 }: { duration?: number }) => {
  const burst = useBurst({ duration })
  return (
    <div className="flex flex-col items-center gap-space-sm">
      <button
        type="button"
        onClick={() => burst.fire()}
        className="relative inline-flex size-12 cursor-pointer items-center justify-center rounded-full text-2xl hover:bg-ds-neutral-subtle-hovered"
      >
        <span
          key={burst.count}
          aria-hidden="true"
          className={cn(burst.playing && 'animate-ds-react')}
        >
          🎉
        </span>
        <span className="sr-only">Celebrate</span>
        {burst.playing && <Burst key={`burst-${burst.count}`} distance={24} />}
      </button>
      <span className="text-label-sm text-ds-subtle">
        Fired {burst.count} {burst.count === 1 ? 'time' : 'times'}
      </span>
    </div>
  )
}

const meta: Meta<typeof BurstDemo> = {
  title: 'Hooks/Motion/useBurst',
  component: BurstDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Components/Reaction Picker',
        text: 'To see the burst in a real component, look at the {reaction picker}.',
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
    duration: {
      control: { type: 'number', min: 100, step: 100 },
      description:
        'How long `playing` stays `true` after a fire, in milliseconds.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '700' } },
    },
  },
  args: { duration: 700 },
}

export default meta
type Story = StoryObj<typeof BurstDemo>

export const Default: Story = {}
