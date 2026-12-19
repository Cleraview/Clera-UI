import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ComponentSpacingScene,
  LayoutScene,
  OnScaleDoScene,
  OnScaleDontScene,
  ProximityDoScene,
  ProximityDontScene,
  SpacingOverviewScene,
  SpacingScaleScene,
} from '../spacing'

const meta: Meta = {
  title: 'Scenes/Spacing',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const SpacingOverview: Story = { render: () => <SpacingOverviewScene /> }

export const SpacingScale: Story = { render: () => <SpacingScaleScene /> }

export const ComponentSpacing: Story = {
  render: () => <ComponentSpacingScene />,
}

export const Layout: Story = { render: () => <LayoutScene /> }

export const ProximityDo: Story = { render: () => <ProximityDoScene /> }

export const ProximityDont: Story = { render: () => <ProximityDontScene /> }

export const OnScaleDo: Story = { render: () => <OnScaleDoScene /> }

export const OnScaleDont: Story = { render: () => <OnScaleDontScene /> }
