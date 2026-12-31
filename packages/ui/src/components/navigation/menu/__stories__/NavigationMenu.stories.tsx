import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { FiMenu } from 'react-icons/fi'
import { Button } from '@/components/button'
import {
  NavigationMenu,
  NavigationMenuCard,
  NavigationMenuContent,
  NavigationMenuDrawer,
  NavigationMenuFooterLink,
  NavigationMenuGrid,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuToggle,
  NavigationMenuTrigger,
} from '..'
import { navigationMenuArgTypes } from './navigationMenuArgTypes'
import {
  megaStoryItems,
  soonStoryItems,
  storyItems,
} from './navigationMenuStoryItems'

const meta: Meta<typeof NavigationMenu> = {
  title: 'Components/Navigation/Menu',
  component: NavigationMenu,
  tags: ['dev', 'category:navigation'],
  parameters: {
    related: [
      {
        title: 'Components/Navigation/Tree Nav',
        text: 'For a sidebar with nested pages, use a {tree nav}.',
      },
      {
        title: 'Components/Navigation/Breadcrumb',
        text: 'To show where a page sits, use a {breadcrumb}.',
      },
      {
        title: 'Components/Dropdown Menu',
        text: 'For actions instead of navigation, use a {dropdown menu}.',
      },
    ],
    layout: 'padded',
    playground: {
      code: { skip: ['items', 'linkAs', 'isActive', 'renderItem'] },
    },
  },
  decorators: [
    Story => (
      <div className="min-h-[28rem]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    ...navigationMenuArgTypes,
    value: {
      control: 'text',
      description:
        'The open section when controlled. Pair it with `onValueChange`. An empty string closes every panel.',
      table: { type: { summary: 'string' } },
    },
    defaultValue: {
      control: 'text',
      description: 'The section open on the first render when not controlled.',
      table: { type: { summary: 'string' } },
    },
    onValueChange: {
      control: false,
      description:
        'Called with the value of the section that opens, or an empty string when all close.',
      table: { type: { summary: '(value: string) => void' } },
    },
  },
  args: {
    items: storyItems,
    'aria-label': 'Main',
    activeHref: '#button',
    align: 'start',
    layout: 'dropdown',
    variant: 'outlined',
    openDelay: 150,
    skipDelay: 300,
  },
}

export default meta
type Story = StoryObj<typeof NavigationMenu>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Pass the sections as `items`. Hover or click a section to open its panel. Foundations is a plain link, Components and Charts open cards, and Showcases opens its own panel.',
      },
    },
  },
}

export const Elevated: Story = {
  args: { variant: 'elevated' },
  parameters: {
    docs: {
      description: {
        story:
          '`variant="elevated"` drops the border and lifts the panel with a shadow on the raised surface.',
      },
    },
  },
}

export const Mega: Story = {
  args: {
    items: megaStoryItems,
    layout: 'mega',
    variant: 'elevated',
    classNames: { container: 'max-w-5xl px-space-md' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          '`layout="mega"` opens full width panels. A section with `groups` lists its links in titled groups on the left, ends them with the footer link and shows its cards on the right. `groupsTitle` and `itemsTitle` name the two sides. A section without groups shows its `title` and `description` above the cards.',
      },
    },
  },
}

export const ComingSoon: Story = {
  args: {
    items: soonStoryItems,
    layout: 'mega',
    variant: 'elevated',
    classNames: { container: 'max-w-5xl px-space-md' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'Leave out `href` on a link, card or footer for a page that is not ready. It shows as plain text without hover, is skipped by Tab and arrow keys, and is never marked active. Pass a `badge` like "Coming soon" so everyone knows why it is not a link, because screen readers read the badge with the title.',
      },
    },
  },
}

export const SectionOptions: Story = {
  args: {
    items: [
      {
        ...storyItems[1],
        badge: 'New',
        classNames: { card: 'bg-ds-neutral-subtle' },
      },
      { ...storyItems[2], columns: 1 },
      {
        ...storyItems[3],
        renderItem: card => (
          <li key={card.href}>
            <a
              href={card.href}
              className="flex flex-col rounded-md border border-dashed border-ds-bold p-space-md text-ds-default"
            >
              <span className="text-ds-label-md">{card.title}</span>
              <span className="text-ds-body-sm text-ds-subtle">
                {card.description}
              </span>
            </a>
          </li>
        ),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Each section can change its own `columns`, `badge`, `icon`, `classNames` and `renderItem`, or replace the whole panel with `content`.',
      },
    },
  },
}

export const Compound: Story = {
  render: args => (
    <NavigationMenu aria-label={args['aria-label']} align={args.align}>
      <NavigationMenuItem>
        <NavigationMenuLink href="#guides" active>
          Guides
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
        <NavigationMenuContent
          footer={
            <NavigationMenuFooterLink href="#resources">
              All resources
            </NavigationMenuFooterLink>
          }
        >
          <NavigationMenuGrid columns={2}>
            <NavigationMenuCard
              href="#changelog"
              title="Changelog"
              description="What changed in each release."
            />
            <NavigationMenuCard
              href="#roadmap"
              title="Roadmap"
              description="What we are building next."
            />
          </NavigationMenuGrid>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenu>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Compose the menu from its parts when you need full control. The parts are the same ones `items` renders.',
      },
    },
  },
}

export const MobileDrawer: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button
          variant="ghost"
          aria-label="Open menu"
          aria-expanded={open}
          icon={<FiMenu aria-hidden />}
          onClick={() => setOpen(true)}
        />
        <NavigationMenuDrawer
          open={open}
          onClose={() => setOpen(false)}
          items={args.items ?? storyItems}
          activeHref={args.activeHref}
        />
      </>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          '`NavigationMenuDrawer` takes the same `items` and lists them in a `Drawer` with larger text and no previews, for small screens.',
      },
    },
  },
}

export const MobileHeader: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <div className="flex h-16 items-center justify-between border-b border-ds-default px-space-md">
          <span className="text-ds-heading-md text-ds-default">Clera</span>
          <NavigationMenuToggle
            open={open}
            aria-controls="mobile-header-menu"
            onClick={() => setOpen(value => !value)}
          />
        </div>
        <NavigationMenuDrawer
          open={open}
          onClose={() => setOpen(false)}
          items={args.items ?? megaStoryItems}
          activeHref={args.activeHref}
          depth="top"
          position="top"
          offset={64}
          showCloseButton={false}
          aria-label="Menu"
          footer={<Button href="/getting-started/">Get started</Button>}
        />
      </>
    )
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          '`depth="top"` lists only the top level sections in large text. `NavigationMenuToggle` morphs from a menu icon to a close icon, and `offset` opens the drawer below the header so the toggle stays in place.',
      },
    },
  },
}
