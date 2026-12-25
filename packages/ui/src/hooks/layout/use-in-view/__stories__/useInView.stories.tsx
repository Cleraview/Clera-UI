import { useRef } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { cn } from '@/utils/tailwind/tailwind'
import { useInView } from '..'

const Card = ({ once }: { once?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, rootMargin: '-40px' })
  return (
    <div
      ref={ref}
      data-inview={inView || undefined}
      className={cn(
        'flex h-32 items-center justify-center rounded-md border border-ds-default bg-ds-elevation-surface text-label-md text-ds-default shadow-(--shadow-ds-elevation-raised) transition duration-(--duration-ds-slow) ease-(--ease-ds-enter) motion-reduce:transition-none',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      )}
    >
      {inView ? 'In view' : 'Out of view'}
    </div>
  )
}

const InViewDemo = ({ once = false }: { once?: boolean }) => (
  <div className="flex w-80 flex-col gap-space-md">
    <p className="text-label-md text-ds-subtle">
      Scroll the page.{' '}
      {once
        ? 'Each card stays once it has shown.'
        : 'Each card fades out again when it leaves.'}
    </p>
    <div className="h-[60vh]" />
    <Card once={once} />
    <div className="h-[40vh]" />
    <Card once={once} />
    <div className="h-[60vh]" />
  </div>
)

const meta: Meta<typeof InViewDemo> = {
  title: 'Hooks/Layout/useInView',
  component: InViewDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Layout/useScrollProgress',
        text: 'To know how far an element has scrolled, use {useScrollProgress}.',
      },
      {
        title: 'Hooks/Layout/useElementSize',
        text: "To read an element's width and height, use {useElementSize}.",
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
  },
}

export default meta
type Story = StoryObj<typeof InViewDemo>

export const Default: Story = {}

export const Once: Story = {
  args: { once: true },
}
