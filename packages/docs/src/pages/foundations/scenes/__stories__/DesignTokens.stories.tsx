import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ColorExampleScene,
  ElevationExampleScene,
  EnvironmentsScene,
  IconDoScene,
  IconDontScene,
  IconTokenScene,
  SpacingExampleScene,
  TypographyExampleScene,
} from '../designTokens'

const meta: Meta = {
  title: 'Scenes/Design Tokens',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const IconToken: Story = { render: () => <IconTokenScene /> }

export const IconDo: Story = { render: () => <IconDoScene /> }

export const IconDont: Story = { render: () => <IconDontScene /> }

export const Environments: Story = { render: () => <EnvironmentsScene /> }

export const ColorExample: Story = { render: () => <ColorExampleScene /> }

export const ElevationExample: Story = {
  render: () => <ElevationExampleScene />,
}

export const SpacingExample: Story = { render: () => <SpacingExampleScene /> }

export const TypographyExample: Story = {
  render: () => <TypographyExampleScene />,
}
