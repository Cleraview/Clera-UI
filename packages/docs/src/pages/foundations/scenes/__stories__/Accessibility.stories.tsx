import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ErrorTextDoScene,
  ErrorTextDontScene,
  FocusDoScene,
  FocusDontScene,
  FocusScene,
  IconNameDoScene,
  IconNameDontScene,
  NamesScene,
  TargetDoScene,
  TargetDontScene,
  TargetScene,
} from '../accessibility'

const meta: Meta = {
  title: 'Scenes/Accessibility',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Focus: Story = { render: () => <FocusScene /> }

export const Target: Story = { render: () => <TargetScene /> }

export const Names: Story = { render: () => <NamesScene /> }

export const IconNameDo: Story = { render: () => <IconNameDoScene /> }

export const IconNameDont: Story = { render: () => <IconNameDontScene /> }

export const ErrorTextDo: Story = { render: () => <ErrorTextDoScene /> }

export const ErrorTextDont: Story = { render: () => <ErrorTextDontScene /> }

export const FocusDo: Story = { render: () => <FocusDoScene /> }

export const FocusDont: Story = { render: () => <FocusDontScene /> }

export const TargetDo: Story = { render: () => <TargetDoScene /> }

export const TargetDont: Story = { render: () => <TargetDontScene /> }
