import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Badge } from '..'
import { FiUser, FiArrowRight } from 'react-icons/fi'
import {
  elementRadiusKeys,
  elementPaddingKeys,
  elementVariantKeys,
} from '@/components/_core/element-config'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    related: [
      {
        title: 'Components/Message/Callout',
        text: 'For a message with more detail, use a {callout}.',
      },
      {
        title: 'Components/Avatar',
        text: 'To show a picture or initials for a person, use an {avatar}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          icon: {
            none: null,
            user: {
              jsx: '<FiUser />',
              imports: ["import { FiUser } from 'react-icons/fi'"],
            },
            arrow: {
              jsx: '<FiArrowRight />',
              imports: ["import { FiArrowRight } from 'react-icons/fi'"],
            },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:feedback-and-status'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: elementVariantKeys,
      description:
        'Visual style of the badge, reflecting different semantic purposes.',
      table: {
        type: { summary: elementVariantKeys.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'radio' },
      options: elementPaddingKeys,
      description:
        "Defines the badge's size to match different contexts (small, medium, or large).",
      table: {
        type: { summary: elementPaddingKeys.join(' | ') },
        defaultValue: { summary: 'xs' },
      },
    },
    rounded: {
      control: { type: 'radio' },
      options: elementRadiusKeys,
      description:
        'Controls the border radius of the badge for square, subtle rounding, or fully pill-shaped badges.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['none', 'user', 'arrow'],
      description: 'Optional icon to display inside the badge.',
      mapping: {
        none: null,
        user: <FiUser />,
        arrow: <FiArrowRight />,
      },
      labels: {
        none: 'None',
        user: 'User Icon',
        arrow: 'Arrow Right Icon',
      },
      table: {
        type: { summary: 'ReactNode | null' },
        defaultValue: { summary: 'null' },
      },
    },
    iconPosition: {
      control: { type: 'radio' },
      options: ['left', 'right'],
      description:
        'Determines whether the icon (if provided) is placed before or after the badge label.',
      table: {
        type: { summary: "'left' | 'right'" },
        defaultValue: { summary: 'left' },
      },
    },
    children: {
      control: 'text',
      description: 'The badge label or content.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: "'Feature'" },
      },
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Feature',
    icon: 'none' as never,
    iconPosition: 'left',
  },
}

export default meta

type Story = StoryObj<typeof Badge>

export const Playground: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  ),
}

export const OutlineVariants: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-2">
      <Badge variant="outlinePrimary" size="sm">
        Outline Primary
      </Badge>
      <Badge variant="outlineSecondary" size="sm">
        Outline Secondary
      </Badge>
      <Badge variant="outlineSuccess" size="sm">
        Outline Success
      </Badge>
      <Badge variant="outlineInfo" size="sm">
        Outline Info
      </Badge>
      <Badge variant="outlineWarning" size="sm">
        Outline Warning
      </Badge>
      <Badge variant="outlineDestructive" size="sm">
        Outline Destructive
      </Badge>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-2 [&>*]:self-end">
      <Badge size="xs">Extra Small</Badge>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
}

export const Rounded: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge rounded="none">None</Badge>
      <Badge rounded="sm">Small</Badge>
      <Badge rounded="md">Medium</Badge>
      <Badge rounded="full">Full</Badge>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge icon={<FiUser />} iconPosition="left">
        User
      </Badge>
      <Badge icon={<FiArrowRight />} iconPosition="right">
        Arrow
      </Badge>
    </div>
  ),
}
