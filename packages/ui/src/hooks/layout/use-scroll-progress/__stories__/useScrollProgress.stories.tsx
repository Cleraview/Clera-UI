import { useRef } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { cn } from '@/utils/tailwind/tailwind'
import { useScrollProgress } from '..'

const steps = ['Install', 'Theme', 'Build']

const ProgressDemo = () => {
  const ref = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(ref)
  const active = Math.min(steps.length - 1, Math.floor(progress * steps.length))

  return (
    <div className="mx-auto w-80">
      <p className="py-space-xl text-label-md text-ds-subtle">
        Scroll down. The card stays pinned while the progress runs from 0 to 1.
      </p>
      <div ref={ref} className="h-[300vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-space-md">
          <div className="h-1.5 overflow-hidden rounded-full bg-ds-neutral">
            <div
              className="h-full origin-left bg-ds-primary-bold"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <ol className="flex flex-col gap-space-xs">
            {steps.map((step, index) => (
              <li
                key={step}
                aria-current={index === active ? 'step' : undefined}
                className={cn(
                  'rounded-md border px-space-md py-space-sm text-label-md transition-colors motion-reduce:transition-none',
                  index === active
                    ? 'border-ds-primary bg-ds-primary text-ds-primary'
                    : 'border-ds-default text-ds-subtle'
                )}
              >
                {step}
              </li>
            ))}
          </ol>
          <span className="text-label-sm text-ds-subtle">
            Progress: {progress.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="h-[50vh]" />
    </div>
  )
}

const meta: Meta<typeof ProgressDemo> = {
  title: 'Hooks/Layout/useScrollProgress',
  component: ProgressDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Layout/useInView',
        text: 'To know only whether an element is visible, use {useInView}.',
      },
    ],
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta
type Story = StoryObj<typeof ProgressDemo>

export const Default: Story = {}
