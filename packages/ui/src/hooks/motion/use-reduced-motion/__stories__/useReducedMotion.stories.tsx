import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useReducedMotion } from '..'

const MotionDemo = () => {
  const reduced = useReducedMotion()
  return (
    <div className="flex w-80 flex-col items-center gap-space-sm rounded-md border border-ds-input p-space-md">
      <div
        className={
          reduced
            ? 'size-10 rounded-full bg-ds-primary-bold'
            : 'size-10 animate-bounce rounded-full bg-ds-primary-bold'
        }
      />
      <span className="text-ds-label-md text-ds-default">
        Reduced motion is {reduced ? 'on' : 'off'}
      </span>
    </div>
  )
}

const meta: Meta<typeof MotionDemo> = {
  title: 'Hooks/Motion/useReducedMotion',
  component: MotionDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Motion/usePresence',
        text: 'To play exit motion before an element unmounts, use {usePresence}.',
      },
      {
        title: 'Hooks/Layout/useMediaQuery',
        text: 'For any other media query, use {useMediaQuery}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
  },
}

export default meta
type Story = StoryObj<typeof MotionDemo>

export const Default: Story = {}
