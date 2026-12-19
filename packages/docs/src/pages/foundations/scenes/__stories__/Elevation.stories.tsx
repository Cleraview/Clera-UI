import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  DarkLevelsScene,
  LayeringScene,
  LevelsScene,
  NestedShadowDoScene,
  NestedShadowDontScene,
  ShadowPairDoScene,
  ShadowPairDontScene,
  ShadowsScene,
} from '../elevation'

const meta: Meta = {
  title: 'Scenes/Elevation',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Levels: Story = { render: () => <LevelsScene /> }

export const DarkLevels: Story = { render: () => <DarkLevelsScene /> }

export const Shadows: Story = { render: () => <ShadowsScene /> }

export const Layering: Story = { render: () => <LayeringScene /> }

export const ShadowPairDo: Story = { render: () => <ShadowPairDoScene /> }

export const ShadowPairDont: Story = { render: () => <ShadowPairDontScene /> }

export const NestedShadowDo: Story = { render: () => <NestedShadowDoScene /> }

export const NestedShadowDont: Story = {
  render: () => <NestedShadowDontScene />,
}
