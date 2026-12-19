import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  TokenAnatomyScene,
  TokensOverviewScene,
  TokenThemesScene,
} from '../tokens'

const meta: Meta = {
  title: 'Scenes/Tokens',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Overview: Story = { render: () => <TokensOverviewScene /> }

export const Anatomy: Story = { render: () => <TokenAnatomyScene /> }

export const Themes: Story = { render: () => <TokenThemesScene /> }
