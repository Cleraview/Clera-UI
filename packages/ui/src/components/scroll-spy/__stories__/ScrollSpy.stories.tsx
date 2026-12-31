import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  GuideWithButtons,
  GuideWithColors,
  GuideWithDots,
  GuideWithSpy,
} from './scrollSpyUsage'
import { ScrollSpy } from '@/components/scroll-spy'
import type {
  ScrollSpySlot,
  ScrollSpyWithItemsProps,
} from '@/components/scroll-spy'

const SCROLL_SPY_SLOTS: ScrollSpySlot[] = [
  'panel',
  'title',
  'list',
  'item',
  'link',
  'label',
  'tick',
  'dot',
  'indicator',
]

const meta: Meta<ScrollSpyWithItemsProps> = {
  title: 'Components/Navigation/Scroll Spy',
  component: ScrollSpy,
  tags: ['dev', 'category:navigation'],
  parameters: {
    layout: 'centered',
    notices: [
      {
        type: 'info',
        title: 'Need your own design?',
        message:
          'Use the [useScrollSpy](?path=/docs/hooks-layout-usescrollspy--docs) hook and draw it yourself.',
      },
    ],
    related: [
      {
        title: 'Components/Affix',
        text: 'To keep the list in view while the page scrolls, wrap it in an {affix}.',
      },
      {
        title: 'Components/Navigation/Tree Nav',
        text: 'To move between pages instead of sections, use a {tree nav}.',
      },
      {
        title: 'Hooks/Layout/useScrollSpy',
        text: 'For your own design, use the {useScrollSpy} hook.',
      },
    ],
    playground: {
      fields: {
        classNames: { $keys: { options: SCROLL_SPY_SLOTS, strict: true } },
      },
      code: {
        props: {
          items: {},
        },
        skip: ['items'],
        hooks: [
          "const items = [\n  { id: 'overview', label: 'Overview' },\n  { id: 'install', label: 'Install' },\n]",
        ],
        bind: { items: 'items' },
      },
    },
  },
  args: {
    label: 'On this page',
    offset: 0,
    variant: 'line',
    align: 'end',
    size: 'sm',
  },
  argTypes: {
    items: {
      control: false,
      description:
        'The links. Each `id` is the `id` of a section on the page, `children` nests links under it, and `classNames` styles only that item. Its `indicator` classes apply while the section is current.',
      table: {
        type: { summary: 'ScrollSpyItem[]' },
        defaultValue: { summary: 'required without children' },
      },
    },
    children: {
      control: false,
      description:
        'Your own elements in place of `items`. Wrap each one in a `ScrollSpy.Item` with the `id` of its section as `target`. Set `asChild` to use your element as the link. The default variant is then `plain`, and `ticks` and `dots` need `items`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    title: {
      control: 'text',
      description:
        'A visible title above the links. It also names the list for screen readers, in place of `label`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    label: {
      control: 'text',
      description: 'Name for screen readers when there is no `title`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'On this page' },
      },
    },
    offset: {
      control: { type: 'number', min: 0 },
      description:
        'Height of a header that covers the top, in pixels or as a part of the height like `50%`. A section counts once it is below it, and a click stops there too. `scroll-margin-top` and `scroll-padding-top` in your CSS are respected without it.',
      table: {
        type: { summary: 'number | `${number}%`' },
        defaultValue: { summary: '0' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: ['line', 'plain', 'pill', 'progress', 'ticks', 'dots', 'bar'],
      description:
        'With `line` a marker moves along a line. With `plain` only the text changes. With `pill` a soft background slides behind the current name. With `progress` the line fills as people read. With `ticks` the list folds into short lines and opens on hover, focus or tap. With `dots` a dot stretches to the next section and names show on hover and focus. With `bar` the names sit in a row that scrolls sideways.',
      table: {
        type: {
          summary:
            "'line' | 'plain' | 'pill' | 'progress' | 'ticks' | 'dots' | 'bar'",
        },
        defaultValue: { summary: 'line' },
      },
    },
    align: {
      control: { type: 'inline-radio' },
      options: ['start', 'end'],
      description:
        'Side of the page the list sits on with `ticks` and `dots`. The names open towards the other side.',
      table: {
        type: { summary: "'start' | 'end'" },
        defaultValue: { summary: 'end' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Size of the text.',
      table: {
        type: { summary: "'sm' | 'md'" },
        defaultValue: { summary: 'sm' },
      },
    },
    onActiveChange: {
      action: 'active changed',
      description: 'Runs with the `id` of the section when it changes.',
      table: {
        type: { summary: '(id: string) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `title`, `list`, `item`, `link` and `indicator`, plus `panel`, `label` and `tick` with `ticks`, and `label` and `dot` with `dots`. For the current link, use `aria-[current=location]:` classes. For the current tick, use `data-active:`, and for the open list `data-open:`.',
      table: {
        type: { summary: 'Partial<Record<ScrollSpySlot, string>>' },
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
  render: args => <GuideWithSpy {...args} />,
}
export default meta

type Story = StoryObj<ScrollSpyWithItemsProps>

export const Default: Story = {}

export const WithTitle: Story = { args: { title: 'Contents' } }

export const Plain: Story = { args: { variant: 'plain' } }

export const Pill: Story = { args: { variant: 'pill' } }

export const Progress: Story = { args: { variant: 'progress' } }

export const Dots: Story = { args: { variant: 'dots' } }

export const Bar: Story = { args: { variant: 'bar' } }

export const Ticks: Story = {
  args: { variant: 'ticks', title: 'On this page' },
}

export const TicksAtStart: Story = {
  args: { variant: 'ticks', align: 'start', title: 'On this page' },
}

export const CustomStyle: Story = {
  args: {
    className: 'border-s-2',
    classNames: {
      link: 'aria-[current=location]:text-ds-info',
      indicator: 'w-1 bg-ds-info-bold',
    },
  },
}

export const ButtonColumn: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GuideWithButtons />,
}

export const ButtonRow: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GuideWithButtons isRow />,
}

export const SectionColors: Story = {
  render: args => <GuideWithColors {...args} />,
}

export const OwnDesign: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GuideWithDots />,
}
