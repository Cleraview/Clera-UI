import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ControlAnatomyScene,
  DensityScene,
  IconSizesScene,
  MatchedSizesDoScene,
  MatchedSizesDontScene,
  SizeRowScene,
  TargetSizeScene,
} from '../sizing'

const meta: Meta = {
  title: 'Scenes/Sizing',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const ControlAnatomy: Story = { render: () => <ControlAnatomyScene /> }

export const SizeRow: Story = { render: () => <SizeRowScene /> }

export const IconSizes: Story = { render: () => <IconSizesScene /> }

export const TargetSize: Story = { render: () => <TargetSizeScene /> }

export const Density: Story = { render: () => <DensityScene /> }

export const MatchedSizesDo: Story = { render: () => <MatchedSizesDoScene /> }

export const MatchedSizesDont: Story = {
  render: () => <MatchedSizesDontScene />,
}
