import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { observeResize, useElementSize } from '..'

const SizeDemo = () => {
  const [ref, size] = useElementSize<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className="flex h-40 w-72 min-w-32 min-h-20 resize items-center justify-center overflow-auto rounded-md border border-dashed border-ds-input bg-ds-elevation-surface-sunken text-ds-label-md text-ds-default"
    >
      {Math.round(size.width)} × {Math.round(size.height)}
    </div>
  )
}

const ObserveDemo = () => {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [resizes, setResizes] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    return observeResize(el, () => setResizes(count => count + 1))
  }, [])

  return (
    <div className="flex w-72 flex-col gap-space-xs">
      <textarea
        ref={ref}
        aria-label="Resizable note"
        defaultValue="Drag the corner to resize me."
        className="min-h-20 resize rounded-md border border-ds-input bg-ds-elevation-surface p-space-sm text-ds-label-md text-ds-default"
      />
      <span className="text-ds-label-sm text-ds-subtle">
        Resize callbacks: {resizes}
      </span>
    </div>
  )
}

const meta: Meta<typeof SizeDemo> = {
  title: 'Hooks/Layout/useElementSize',
  component: SizeDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Layout/useMediaQuery',
        text: 'To respond to the viewport instead, use {useMediaQuery}.',
      },
      {
        title: 'Hooks/Layout/useInView',
        text: 'To know when an element is on screen, use {useInView}.',
      },
    ],
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof SizeDemo>

export const Default: Story = {}

export const ObserveResize: Story = {
  render: () => <ObserveDemo />,
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}
