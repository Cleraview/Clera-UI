import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { BrandLogo } from '..'

const meta: Meta<typeof BrandLogo> = {
  title: 'Components/Brand Logo',
  parameters: {
    related: [
      {
        title: 'Components/Avatar',
        text: 'To show a picture or initials for a person, use an {avatar}.',
      },
    ],
  },
  component: BrandLogo,
  tags: ['dev', 'no-landing'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'console'],
      description: 'Which logo to show.',
      table: {
        type: { summary: "'default' | 'console'" },
        defaultValue: { summary: 'default' },
      },
    },
    'aria-label': {
      control: 'text',
      description:
        'Accessible name of the home link. Name the place it goes, not the picture.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Clera home' or 'Clera Console home'" },
      },
    },
  },
  args: {
    variant: 'default',
  },
}

export default meta

type Story = StoryObj<typeof BrandLogo>

export const Default: Story = {
  args: {},
}
