import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { FiUser, FiArrowRight } from 'react-icons/fi'
import { Button } from '..'
import { Switch } from '@/components/form'
import {
  elementVariantKeys,
  elementPaddingKeys,
} from '@/components/_core/element-config'

const variantKeys = [...elementVariantKeys, 'outlineNeutral']
const fillKeys = [
  'primary',
  'info',
  'success',
  'warning',
  'destructive',
  'neutral',
]
const toneKeys = [
  'default',
  'subtle',
  'primary',
  'info',
  'success',
  'warning',
  'destructive',
]

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    related: [
      {
        title: 'Components/Dropdown Menu',
        text: 'To put several actions behind one button, use a {dropdown menu}.',
      },
      {
        title: 'Components/Dialog/Alert Dialog',
        text: 'To confirm a destructive action, use an {alert dialog}.',
      },
      {
        title: 'Components/Form/Switch',
        text: 'For a setting that applies right away, use a {switch}.',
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
  tags: ['category:forms-and-inputs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: variantKeys,
      description:
        'Visual style of the button, reflecting different semantic purposes (e.g., primary for main actions, destructive for dangerous actions). `outlineNeutral` is a transparent button with a gray border, made to pair with `hoverFill`.',
      table: {
        type: { summary: variantKeys.join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'radio' },
      options: ['sm', 'md', 'lg'],
      description:
        "Defines the button's size to match different contexts (small, medium, or large).",
      table: {
        type: { summary: elementPaddingKeys.join(' | ') },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: { type: 'radio' },
      options: ['none', 'sm', 'md', 'full'],
      description:
        'Controls the border radius of the button for square, subtle rounding, or fully pill-shaped buttons.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description:
        'When true, the button expands to take up the full width of its parent container.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    loading: {
      control: 'boolean',
      description:
        'Shows a loading spinner and disables interaction when set to true.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button, preventing user interaction.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    iconPosition: {
      control: { type: 'radio' },
      options: ['left', 'right'],
      description:
        'Determines whether the icon (if provided) is placed before or after the button label.',
      table: {
        type: { summary: "'left' | 'right'" },
        defaultValue: { summary: 'left' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['none', 'user', 'arrow'],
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
      description: 'Optional icon to display inside the button.',
      table: {
        type: { summary: 'ReactNode | null' },
        defaultValue: { summary: 'null' },
      },
    },
    children: {
      control: 'text',
      description: 'The button label or content.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: "'Click me!'" },
      },
    },
    innerClassName: {
      control: 'text',
      description:
        'Custom class name applied to the inner content wrapper of the button (e.g., to override padding or spacing).',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    asChild: {
      control: 'boolean',
      description:
        'Render the button as a child component using `Slot` (useful for integrating with other UI primitives).',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    hoverFill: {
      control: { type: 'select' },
      options: [undefined, ...fillKeys],
      description:
        'Fills the button with this solid color on hover and keyboard focus, turns the text and icon inverse and underlines the label. Skipped while disabled.',
      table: {
        type: { summary: fillKeys.join(' | ') },
        defaultValue: { summary: '-' },
      },
    },
    href: {
      control: 'text',
      description:
        'Renders the button as a link with the same layout, icon and sizes. A disabled link drops its href and gets `aria-disabled`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    linkAs: {
      control: false,
      description:
        'Link component used when `href` is set. Defaults to `next/link`, pass your own router link outside Next.js.',
      table: {
        type: { summary: 'ElementType' },
        defaultValue: { summary: 'next/link' },
      },
    },
    target: {
      control: 'text',
      description: 'Link target, only used with `href`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    rel: {
      control: 'text',
      description: 'Link relationship, only used with `href`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    iconTone: {
      control: { type: 'select' },
      options: [undefined, ...toneKeys],
      description:
        'Color token for the icon. With `hoverFill` the icon turns inverse on hover and focus.',
      table: {
        type: { summary: toneKeys.join(' | ') },
        defaultValue: { summary: 'inherits the text color' },
      },
    },
    iconClassName: {
      control: 'text',
      description: 'Custom class name for the icon wrapper.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
    onClick: {
      action: 'clicked',
      description: 'Event handler triggered when the button is clicked.',
      table: {
        type: { summary: '() => void' },
      },
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Click me!',
    fullWidth: false,
    loading: false,
    icon: null,
    iconPosition: 'left',
    onClick: action('You clicked me!'),
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Solid: Story = {
  args: {
    size: 'sm',
  },
  render: args => {
    return (
      <div className="flex gap-space-sm">
        <Button {...args} variant="primary">
          Primary
        </Button>
        <Button {...args} variant="secondary">
          Secondary
        </Button>
        <Button {...args} variant="destructive">
          Destructive
        </Button>
        <Button {...args} variant="light">
          Light
        </Button>
        <Button {...args} variant="ghost">
          Ghost
        </Button>
      </div>
    )
  },
}

export const Outline: Story = {
  args: {
    size: 'sm',
  },
  render: args => {
    return (
      <div className="flex gap-space-sm">
        <Button variant="outlinePrimary" size={args.size}>
          Outline Primary
        </Button>
        <Button variant="outlineSecondary" size={args.size}>
          Outline Secondary
        </Button>
        <Button variant="outlineDestructive" size={args.size}>
          Outline Destructive
        </Button>
        <Button variant="outlineLight" size={args.size}>
          Outline Light
        </Button>
      </div>
    )
  },
}

export const HoverFill: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A transparent `outlineNeutral` button that fills with a solid color only on hover and keyboard focus. The label underlines at the same time, and `iconTone` colors the icon until the fill turns it inverse.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-space-md">
      <Button
        variant="outlineNeutral"
        hoverFill="info"
        size="xl"
        rounded="full"
        icon={<FiArrowRight />}
        iconPosition="right"
        iconTone="info"
      >
        Get started
      </Button>
      <Button
        variant="outlineNeutral"
        hoverFill="primary"
        size="lg"
        rounded="full"
        icon={<FiArrowRight />}
        iconPosition="right"
        iconTone="primary"
      >
        Primary fill
      </Button>
      <Button variant="outlineNeutral" hoverFill="neutral" rounded="full">
        Neutral fill
      </Button>
    </div>
  ),
}

export const AsLink: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Pass `href` to render a link that keeps the button layout, icon and sizes. It renders `next/link` by default, use `linkAs` for another router. A disabled link has no href and is announced as disabled.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button
        href="#getting-started"
        variant="outlineNeutral"
        hoverFill="info"
        size="lg"
        rounded="full"
        icon={<FiArrowRight />}
        iconPosition="right"
        iconTone="info"
      >
        Read the guide
      </Button>
      <Button href="#components" variant="primary">
        Browse components
      </Button>
      <Button href="#archive" variant="outlineSecondary" disabled>
        Archived docs
      </Button>
    </div>
  ),
}

export const Loading: Story = {
  render: () => {
    const [isLoading, setIsLoading] = useState(false)

    return (
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <Switch
            label="Enable loading state"
            onChange={(checked: boolean) => setIsLoading(checked)}
            checked={isLoading}
          />
        </div>

        <div className="self-start">
          <Button variant="primary" loading={isLoading}>
            Change State
          </Button>
        </div>
      </div>
    )
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: args => {
    return (
      <div className="flex flex-col gap-space-sm">
        <div className="flex gap-space-sm">
          <Button {...args} variant="primary">
            Primary
          </Button>
          <Button {...args} variant="secondary">
            Secondary
          </Button>
          <Button {...args} variant="destructive">
            Destructive
          </Button>
          <Button {...args} variant="info">
            Info
          </Button>
          <Button {...args} variant="success">
            Success
          </Button>
          <Button {...args} variant="warning">
            Warning
          </Button>
          <Button {...args} variant="ghost">
            Ghost
          </Button>
        </div>
        <div className="flex gap-space-sm">
          <Button {...args} variant="outlinePrimary">
            Outline Primary
          </Button>
          <Button {...args} variant="outlineSecondary">
            Outline Secondary
          </Button>
          <Button {...args} variant="outlineDestructive">
            Outline Destructive
          </Button>
          <Button {...args} variant="outlineNeutral" hoverFill="info">
            Outline Neutral
          </Button>
        </div>
      </div>
    )
  },
}

export const Playground: Story = {
  args: { icon: 'none' as never },
}
