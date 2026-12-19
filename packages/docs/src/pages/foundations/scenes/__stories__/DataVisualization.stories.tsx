import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  AnatomyScene,
  DirectLabelsDoScene,
  DirectLabelsDontScene,
  HighlightDoScene,
  HighlightDontScene,
  HoverStateScene,
  MeaningfulScene,
  OtherDoScene,
  OtherDontScene,
  StatusMisuseDoScene,
  StatusMisuseDontScene,
} from '../dataviz'

const meta: Meta = {
  title: 'Scenes/Data Visualization',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Anatomy: Story = { render: () => <AnatomyScene /> }

export const HoverState: Story = { render: () => <HoverStateScene /> }

export const Meaningful: Story = { render: () => <MeaningfulScene /> }

export const HighlightDo: Story = { render: () => <HighlightDoScene /> }

export const HighlightDont: Story = { render: () => <HighlightDontScene /> }

export const OtherDo: Story = { render: () => <OtherDoScene /> }

export const OtherDont: Story = { render: () => <OtherDontScene /> }

export const StatusMisuseDo: Story = { render: () => <StatusMisuseDoScene /> }

export const StatusMisuseDont: Story = {
  render: () => <StatusMisuseDontScene />,
}

export const DirectLabelsDo: Story = { render: () => <DirectLabelsDoScene /> }

export const DirectLabelsDont: Story = {
  render: () => <DirectLabelsDontScene />,
}
