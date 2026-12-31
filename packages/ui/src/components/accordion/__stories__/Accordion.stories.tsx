import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { RiAddLine, RiSubtractLine } from 'react-icons/ri'
import { Accordion } from '@/components/accordion'
import { Button } from '@/components/button'
import { elementRadiusKeys } from '@/components/_core/element-config'
import {
  ACTION_ITEMS,
  CHECKLIST_ITEMS,
  DETAILED_ITEMS,
  DISABLED_ITEMS,
  FAQ_ITEMS,
  MANY_ACTION_ITEMS,
} from './accordionSamples'
import type { AccordionProps, AccordionSlot } from '@/components/accordion'

const ACCORDION_SLOTS: AccordionSlot[] = [
  'item',
  'header',
  'trigger',
  'icon',
  'title',
  'description',
  'indicator',
  'action',
  'content',
]

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    playground: {
      fields: {
        classNames: { $keys: { options: ACCORDION_SLOTS, strict: true } },
      },
    },
    related: [
      {
        title: 'Components/Collapsible',
        text: 'For one section that opens and closes on its own, use a {collapsible}.',
      },
      {
        title: 'Components/Navigation/Tabs',
        text: 'To switch between views that sit at the same level, use {tabs}.',
      },
    ],
    layout: 'centered',
    canvas: {
      options: [
        {
          title: 'Behavior',
          items: [
            {
              key: 'multiple',
              label: 'Open several',
              type: 'switch',
              default: (args: Record<string, unknown>) =>
                args.type === 'multiple',
              args: (isOn: boolean) =>
                isOn
                  ? { type: 'multiple', defaultValue: undefined }
                  : { type: 'single', defaultValue: undefined },
            },
            {
              key: 'chevronStart',
              label: 'Chevron at start',
              type: 'switch',
              default: (args: Record<string, unknown>) =>
                args.indicatorPosition === 'start',
              args: (isOn: boolean) => ({
                indicatorPosition: isOn ? 'start' : 'end',
              }),
            },
          ],
        },
      ],
    },
  },
  tags: ['dev', 'category:content-and-media'],
  args: {
    items: FAQ_ITEMS,
    variant: 'outline',
    size: 'md',
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'The sections to show. Each item has a unique `value`, a `title` and `content`, and can add a `description`, an `icon`, an `action` next to the trigger or `disabled`.',
      table: {
        type: {
          summary:
            '{ value: string, title: ReactNode, content: ReactNode, description?: ReactNode, icon?: ReactNode, action?: ReactNode, indicator?: AccordionIndicator, disabled?: boolean }[]',
        },
        defaultValue: { summary: 'required' },
      },
    },
    type: {
      control: { type: 'inline-radio' },
      options: ['single', 'multiple'],
      description:
        '`single` keeps one section open at a time. `multiple` lets several stay open.',
      table: {
        type: { summary: "'single' | 'multiple'" },
        defaultValue: { summary: 'single' },
      },
    },
    value: {
      control: false,
      description:
        'The open section, when you control it yourself. A `string` for `single` and a `string[]` for `multiple`. Pair it with `onValueChange`.',
      table: {
        type: { summary: 'string | string[]' },
        defaultValue: { summary: 'undefined' },
      },
    },
    defaultValue: {
      control: false,
      description: 'The section that starts open, when it controls itself.',
      table: {
        type: { summary: 'string | string[]' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onValueChange: {
      action: 'value changed',
      description:
        'Runs with the open value when a section opens or closes. `single` passes an empty string when every section is closed.',
      table: {
        type: {
          summary: '(value: string) => void | (value: string[]) => void',
        },
        defaultValue: { summary: 'undefined' },
      },
    },
    collapsible: {
      control: 'boolean',
      description:
        'With `type="single"`, whether the open section can be closed so that none is open.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['outline', 'separated', 'filled', 'ghost'],
      description:
        '`outline` draws one box with dividers, `separated` draws a box for each section, `filled` gives each section a soft fill and raises the open one, and `ghost` only draws lines between sections.',
      table: {
        type: { summary: "'outline' | 'separated' | 'filled' | 'ghost'" },
        defaultValue: { summary: 'outline' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg'],
      description: 'Text size and spacing of the triggers and the content.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: { type: 'inline-radio' },
      options: elementRadiusKeys,
      description:
        'Corner radius of the box for `outline`, or of each section for `separated`.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    indicator: {
      control: { type: 'inline-radio' },
      options: ['chevron', 'plus'],
      description:
        'The icon that shows whether a section is open. A `plus` turns into a cross when open. Pass your own icon, image or SVG and it turns like the chevron, or pass a function that gets `{ isOpen }` to draw each state yourself. An item can set its own `indicator`.',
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
      description:
        '`inset` puts the content in a rounded, sunken panel inside the section.',
      table: {
        type: { summary: "'plain' | 'inset'" },
        defaultValue: { summary: 'plain' },
      },
    },
    iconAlign: {
      control: { type: 'inline-radio' },
      options: ['start', 'center'],
      description:
        'Aligns the icon, action and indicator. `start` lines them up with the title, `center` centers them on the whole header. By default it is `start` when an item has a `description` and `center` otherwise.',
      table: {
        type: { summary: "'start' | 'center'" },
        defaultValue: { summary: 'start with a description, else center' },
      },
    },
    indicatorPosition: {
      control: { type: 'inline-radio' },
      options: ['start', 'end'],
      description:
        'Where the indicator sits. A chevron at the `start` points right when closed and down when open. Content lines up with the title either way.',
      table: {
        type: { summary: "'start' | 'end'" },
        defaultValue: { summary: 'end' },
      },
    },
    headingLevel: {
      control: { type: 'select' },
      options: [2, 3, 4, 5, 6],
      description:
        'Heading tag (`h2` to `h6`) that wraps each trigger. It only changes the page outline for screen readers, not how the title looks. Pick the level that follows the heading above the accordion.',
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
    disabled: {
      control: 'boolean',
      description: 'Disables every section.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `item`, `header`, `trigger`, `icon`, `title`, `description`, `indicator`, `action` and `content`. Use `ds-*` token classes so light and dark keep working.',
      table: {
        type: { summary: 'Partial<Record<AccordionSlot, string>>' },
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
      <div className="w-full max-w-[520px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Basic: Story = {
  args: { defaultValue: 'billing' },
}

export const Multiple: Story = {
  args: { type: 'multiple', defaultValue: ['billing', 'security'] },
  parameters: {
    docs: {
      description: {
        story:
          'Set `type="multiple"` to let several sections stay open, for example when people compare answers.',
      },
    },
  },
}

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`outline` groups sections in one box, `separated` gives each section its own box, `filled` uses soft fills with no borders and `ghost` fits inside cards and side panels.',
      },
    },
  },
  render: args => (
    <div className="flex flex-col gap-space-xl">
      {(['outline', 'separated', 'filled', 'ghost'] as const).map(variant => (
        <div key={variant} className="flex flex-col gap-space-sm">
          <span className="text-ds-label-md font-semibold text-ds-subtle">
            {variant}
          </span>
          <Accordion
            items={args.items}
            size={args.size}
            variant={variant}
            defaultValue="billing"
          />
        </div>
      ))}
    </div>
  ),
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    contentStyle: 'inset',
    indicator: 'plus',
    defaultValue: 'billing',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Combine `variant="filled"`, `contentStyle="inset"` and `indicator="plus"` for soft cards. Closed sections sit on a muted fill and the open one lifts onto a raised surface, with the answer in its own panel.',
      },
    },
  },
}

export const Checklist: Story = {
  args: {
    items: CHECKLIST_ITEMS,
    size: 'sm',
    defaultValue: 'app',
  },
  parameters: {
    docs: {
      description: {
        story:
          'A setup checklist with a status `icon` on each step and a `Badge` as the `action`. The content lines up with the title, not the icon.',
      },
    },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-space-xl">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <div key={size} className="flex flex-col gap-space-sm">
          <span className="text-ds-label-md font-semibold text-ds-subtle">
            {size}
          </span>
          <Accordion {...args} size={size} items={FAQ_ITEMS.slice(0, 2)} />
        </div>
      ))}
    </div>
  ),
}

export const WithDescriptionAndIcon: Story = {
  args: { items: DETAILED_ITEMS, variant: 'separated' },
  parameters: {
    docs: {
      description: {
        story:
          'Add a `description` and an `icon` to an item to help people find the right section before they open it.',
      },
    },
  },
}

export const WithAction: Story = {
  args: { items: ACTION_ITEMS },
  parameters: {
    docs: {
      description: {
        story:
          'An `action` sits next to the trigger, not inside it, so it stays a separate button for keyboard and screen reader users.',
      },
    },
  },
}

export const WithManyActions: Story = {
  args: { items: MANY_ACTION_ITEMS, defaultValue: 'production' },
  parameters: {
    docs: {
      description: {
        story:
          'When the title and the `action` do not fit on one line, the action moves below the title and lines up with it. Buttons inside it wrap onto more lines instead of squeezing the title.',
      },
    },
  },
}

export const ChevronStart: Story = {
  args: { indicatorPosition: 'start', variant: 'ghost' },
  parameters: {
    docs: {
      description: {
        story:
          'Set `indicatorPosition="start"` to put the chevron before the title, like a tree. It points right when closed and down when open.',
      },
    },
  },
}

export const CustomIndicator: Story = {
  args: {
    variant: 'separated',
    defaultValue: 'billing',
    indicator: ({ isOpen }) => (isOpen ? <RiSubtractLine /> : <RiAddLine />),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass a function to `indicator` to draw each state yourself, here a plus that becomes a minus. A node like your own icon, an `img` or an `svg` turns like the chevron instead.',
      },
    },
  },
}

export const NoHoverEffect: Story = {
  args: { hoverEffect: false },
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
  args: { items: DISABLED_ITEMS },
  parameters: {
    docs: {
      description: {
        story:
          'Set `disabled` on an item to keep it closed and skip it with the keyboard, or on the accordion to disable every section.',
      },
    },
  },
}

const ControlledAccordion = (args: AccordionProps) => {
  const [value, setValue] = useState('billing')
  return (
    <div className="flex flex-col gap-space-md">
      <div className="flex gap-space-sm">
        <Button
          size="sm"
          variant="outlineSecondary"
          onClick={() => setValue('cancel')}
        >
          Open cancellation
        </Button>
        <Button
          size="sm"
          variant="outlineSecondary"
          onClick={() => setValue('')}
        >
          Close all
        </Button>
      </div>
      <Accordion
        items={args.items}
        variant={args.variant}
        size={args.size}
        value={value}
        onValueChange={setValue}
      />
    </div>
  )
}

export const Controlled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Control the open section with `value` and `onValueChange`, for example to open an answer from a link or to remember it in the URL.',
      },
    },
  },
  render: args => <ControlledAccordion {...args} />,
}

export const CustomSections: Story = {
  args: {
    items: DETAILED_ITEMS,
    defaultValue: 'billing',
    classNames: {
      item: 'bg-ds-elevation-surface-sunken',
      title: 'text-ds-heading-sm',
      content: 'text-ds-body-sm text-ds-subtle',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Use `classNames` to style one part without touching the rest. Here each section has a sunken surface, the title uses a heading size and the content is smaller and lighter.',
      },
    },
  },
}
