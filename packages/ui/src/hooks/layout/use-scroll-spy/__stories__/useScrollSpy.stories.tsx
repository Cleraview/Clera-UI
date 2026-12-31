import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  GuideWithDots,
  GuideWithStretchingDots,
} from '@/components/scroll-spy/__stories__/scrollSpyUsage'

const meta: Meta<typeof GuideWithDots> = {
  title: 'Hooks/Layout/useScrollSpy',
  component: GuideWithDots,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Components/Navigation/Scroll Spy',
        text: 'For a ready list of links, use {scroll spy}.',
      },
      {
        title: 'Hooks/Layout/useInView',
        text: 'To know whether one element is on screen, use {useInView}.',
      },
    ],
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof GuideWithDots>

export const Default: Story = {}

export const StretchingDots: Story = {
  render: () => <GuideWithStretchingDots />,
}
