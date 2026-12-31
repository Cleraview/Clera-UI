import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { RiArrowDownCircleLine, RiSettings3Line } from 'react-icons/ri'
import { Button } from '@/components/button'
import { Collapsible } from '@/components/collapsible'
import { Input, Switch } from '@/components/form'
import { elementRadiusKeys } from '@/components/_core/element-config'
import { OnboardingProgress, OnboardingSteps } from './onboardingChecklist'
import type {
  CollapsibleProps,
  CollapsibleSlot,
} from '@/components/collapsible'

const AdvancedFields = () => (
  <div className="flex flex-col gap-space-md">
    <Input label="Proxy address" />
    <Switch label="Cache responses for 5 minutes" />
  </div>
)

const COLLAPSIBLE_SLOTS: CollapsibleSlot[] = [
  'header',
  'trigger',
  'icon',
  'title',
  'description',
  'indicator',
  'action',
  'content',
]

const meta: Meta<typeof Collapsible> = {
  title: 'Components/Collapsible',
  component: Collapsible,
  parameters: {
    playground: {
      fields: {
        classNames: { $keys: { options: COLLAPSIBLE_SLOTS, strict: true } },
      },
    },
    related: [
      {
        title: 'Components/Accordion',
        text: 'For a group of sections that open and close together, use an {accordion}.',
      },
      {
        title: 'Components/Collapsible/Collapsible Group',
        text: 'To tie several collapsibles together with your own markup, use a {Collapsible Group}.',
      },
    ],
    layout: 'centered',
  },
  tags: ['dev', 'category:content-and-media'],
  args: {
    title: 'Advanced settings',
    children: <AdvancedFields />,
    variant: 'ghost',
    size: 'md',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Text of the trigger that opens and closes the content.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'required' },
      },
    },
    description: {
      control: 'text',
      description: 'Smaller text under the title.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    icon: {
      control: false,
      description: 'Icon before the title. It is hidden from screen readers.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    action: {
      control: false,
      description:
        'Content next to the trigger, like a button. It is not part of the trigger.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    children: {
      control: false,
      description: 'The content that opens and closes.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'required' },
      },
    },
    open: {
      control: 'boolean',
      description:
        'Whether the content is shown, when you control it yourself. Pair it with `onOpenChange`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Whether the content starts shown, when it controls itself.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onOpenChange: {
      action: 'open changed',
      description: 'Runs with the new state when someone uses the trigger.',
      table: {
        type: { summary: '(open: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Stops the trigger from opening or closing the content.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['ghost', 'outline', 'filled'],
      description:
        '`ghost` has no box and fits inside forms and cards. `outline` draws a bordered box. `filled` uses a soft fill and lifts onto a raised surface when open.',
      table: {
        type: { summary: "'ghost' | 'outline' | 'filled'" },
        defaultValue: { summary: 'ghost' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg'],
      description: 'Text size and spacing of the trigger and the content.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: { type: 'inline-radio' },
      options: elementRadiusKeys,
      description: 'Corner radius of the box when `variant` is `outline`.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    indicator: {
      control: { type: 'inline-radio' },
      options: ['chevron', 'plus'],
      description:
        'The icon that shows whether it is open. A `plus` turns into a cross when open. Pass your own icon, image or SVG and it turns like the chevron, or pass a function that gets `{ isOpen }` to draw each state yourself.',
      table: {
        type: {
          summary:
            "'chevron' | 'plus' | ReactNode | (state: { isOpen: boolean }) => ReactNode",
        },
        defaultValue: { summary: 'chevron' },
      },
    },
    contentStyle: {
      control: { type: 'inline-radio' },
      options: ['plain', 'inset'],
      description: '`inset` puts the content in a rounded, sunken panel.',
      table: {
        type: { summary: "'plain' | 'inset'" },
        defaultValue: { summary: 'plain' },
      },
    },
    iconAlign: {
      control: { type: 'inline-radio' },
      options: ['start', 'center'],
      description:
        'Aligns the icon, action and indicator. `start` lines them up with the title, `center` centers them on the whole header. By default it is `start` when there is a `description` and `center` otherwise.',
      table: {
        type: { summary: "'start' | 'center'" },
        defaultValue: { summary: 'start with a description, else center' },
      },
    },
    indicatorPosition: {
      control: { type: 'inline-radio' },
      options: ['start', 'end'],
      description:
        'Where the indicator sits. Content lines up with the title either way.',
      table: {
        type: { summary: "'start' | 'end'" },
        defaultValue: { summary: 'end' },
      },
    },
    value: {
      control: false,
      description:
        'Ties it to a `CollapsibleGroup`. Inside a group the group decides whether it is open, and `open`, `defaultOpen` and `onOpenChange` are ignored. Outside a group it does nothing.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    headingLevel: {
      control: { type: 'select' },
      options: [2, 3, 4, 5, 6],
      description:
        'Heading tag (`h2` to `h6`) that wraps the trigger. It only changes the page outline for screen readers, not how the title looks. Pick the level that follows the heading above the collapsible.',
      table: {
        type: { summary: '2 | 3 | 4 | 5 | 6' },
        defaultValue: { summary: '3' },
      },
    },
    hoverEffect: {
      control: 'boolean',
      description:
        'Whether the header reacts to the mouse. The `ghost` variant underlines the title and the others fill the header. The focus ring and the pointer cursor stay when it is off.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `header`, `trigger`, `icon`, `title`, `description`, `indicator`, `action` and `content`.',
      table: {
        type: { summary: 'Partial<Record<CollapsibleSlot, string>>' },
        defaultValue: { summary: '{}' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the root element.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
  decorators: [
    Story => (
      <div className="w-full max-w-[480px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Collapsible>

export const Basic: Story = {}

export const Outline: Story = {
  args: { variant: 'outline', defaultOpen: true },
  parameters: {
    docs: {
      description: {
        story:
          'Set `variant="outline"` to draw a box around the trigger and the content.',
      },
    },
  },
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    indicator: 'plus',
    defaultOpen: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Set `variant="filled"` for a soft box without borders. It lifts onto a raised surface while open.',
      },
    },
  },
}

export const WithProgress: Story = {
  args: {
    title: 'Getting started',
    variant: 'filled',
    indicatorPosition: 'start',
    defaultOpen: true,
    action: <OnboardingProgress />,
    children: <OnboardingSteps />,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'An onboarding checklist. A `Progress` bar sits in the `action`, and the step in progress shows a spinner that stops when reduced motion is on. Each step also tells screen readers its status.',
      },
    },
  },
}

export const WithDescriptionAndIcon: Story = {
  args: {
    variant: 'outline',
    description: 'Proxy and cache',
    icon: <RiSettings3Line />,
  },
}

export const WithAction: Story = {
  args: {
    variant: 'outline',
    action: (
      <Button size="xs" variant="outlineSecondary">
        Reset
      </Button>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'An `action` sits next to the trigger, so it stays a separate button.',
      },
    },
  },
}

export const CustomIndicator: Story = {
  args: {
    variant: 'outline',
    indicator: <RiArrowDownCircleLine />,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass your own icon, `img` or `svg` to `indicator`. It is sized to match and turns like the chevron when it opens. Pass a function that gets `{ isOpen }` to draw each state yourself.',
      },
    },
  },
}

export const NoHoverEffect: Story = {
  args: { hoverEffect: false, variant: 'outline' },
  parameters: {
    docs: {
      description: {
        story:
          'Set `hoverEffect={false}` to keep the header still when the mouse is over it. The arrow, the pointer cursor and the focus ring still show that it opens.',
      },
    },
  },
}

export const Disabled: Story = {
  args: { disabled: true, description: 'Available on the Pro plan' },
}

const ControlledCollapsible = (args: CollapsibleProps) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="flex flex-col gap-space-md">
      <Button
        size="sm"
        variant="outlineSecondary"
        className="self-start"
        onClick={() => setIsOpen(previous => !previous)}
      >
        {isOpen ? 'Hide' : 'Show'} advanced settings
      </Button>
      <Collapsible {...args} open={isOpen} onOpenChange={setIsOpen} />
    </div>
  )
}

export const Controlled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Control it with `open` and `onOpenChange`, for example to open it when a field inside has an error.',
      },
    },
  },
  render: args => <ControlledCollapsible {...args} />,
}
