import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  CodeScene,
  FontsScene,
  HeadingOrderDoScene,
  HeadingOrderDontScene,
  HierarchyScene,
  LineLengthDoScene,
  LineLengthDontScene,
  TypeScaleScene,
} from '../typography'

const meta: Meta = {
  title: 'Scenes/Typography',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Hierarchy: Story = { render: () => <HierarchyScene /> }

export const Fonts: Story = { render: () => <FontsScene /> }

export const TypeScale: Story = { render: () => <TypeScaleScene /> }

export const Code: Story = { render: () => <CodeScene /> }

export const HeadingOrderDo: Story = { render: () => <HeadingOrderDoScene /> }

export const HeadingOrderDont: Story = {
  render: () => <HeadingOrderDontScene />,
}

export const LineLengthDo: Story = { render: () => <LineLengthDoScene /> }

export const LineLengthDont: Story = { render: () => <LineLengthDontScene /> }
