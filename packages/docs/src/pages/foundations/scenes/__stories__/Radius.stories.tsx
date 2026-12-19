import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ConsistentRadiusDoScene,
  ConsistentRadiusDontScene,
  NestedRadiusDoScene,
  NestedRadiusDontScene,
  NestedRadiusScene,
  RadiusOverviewScene,
  RadiusScaleScene,
  ShapesScene,
} from '../radius'

const meta: Meta = {
  title: 'Scenes/Radius',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const RadiusOverview: Story = { render: () => <RadiusOverviewScene /> }

export const RadiusScale: Story = { render: () => <RadiusScaleScene /> }

export const NestedRadius: Story = { render: () => <NestedRadiusScene /> }

export const Shapes: Story = { render: () => <ShapesScene /> }

export const ConsistentRadiusDo: Story = {
  render: () => <ConsistentRadiusDoScene />,
}

export const ConsistentRadiusDont: Story = {
  render: () => <ConsistentRadiusDontScene />,
}

export const NestedRadiusDo: Story = { render: () => <NestedRadiusDoScene /> }

export const NestedRadiusDont: Story = {
  render: () => <NestedRadiusDontScene />,
}
