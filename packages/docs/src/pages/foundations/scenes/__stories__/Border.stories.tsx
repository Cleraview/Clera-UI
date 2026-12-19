import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  BorderAnatomyScene,
  BorderWidthScene,
  DividerDoScene,
  DividerDontScene,
  DividersScene,
  DoubleBorderDoScene,
  DoubleBorderDontScene,
} from '../border'

const meta: Meta = {
  title: 'Scenes/Border',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const BorderAnatomy: Story = { render: () => <BorderAnatomyScene /> }

export const BorderWidth: Story = { render: () => <BorderWidthScene /> }

export const Dividers: Story = { render: () => <DividersScene /> }

export const DoubleBorderDo: Story = { render: () => <DoubleBorderDoScene /> }

export const DoubleBorderDont: Story = {
  render: () => <DoubleBorderDontScene />,
}

export const DividerDo: Story = { render: () => <DividerDoScene /> }

export const DividerDont: Story = { render: () => <DividerDontScene /> }
