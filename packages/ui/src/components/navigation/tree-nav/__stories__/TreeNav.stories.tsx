import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { TreeNav, type TreeNavItem, type TreeNavLinkProps } from '..'
import { docsSections } from './treeNavUsage'

const anchorLink = (_item: TreeNavItem, props: TreeNavLinkProps) => (
  <a {...props} onClick={event => event.preventDefault()} />
)

const routerLink = (item: TreeNavItem, props: TreeNavLinkProps) => (
  <a
    {...props}
    data-router-link=""
    onClick={event => {
      event.preventDefault()
      action('navigate')(item.href)
    }}
  />
)

const meta: Meta<typeof TreeNav> = {
  title: 'Components/Navigation/Tree Nav',
  component: TreeNav,
  tags: ['dev', 'category:navigation'],
  decorators: [
    Story => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
  parameters: {
    related: [
      {
        title: 'Components/Navigation/Menu',
        text: 'For top level site navigation, use a {navigation menu}.',
      },
      {
        title: 'Components/Navigation/Breadcrumb',
        text: 'To show where a page sits, use a {breadcrumb}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          renderLink: {
            anchor: null,
            'router link': {
              jsx: '(item, props) => <Link {...props} href={props.href} />',
              imports: ["import Link from 'next/link'"],
            },
          },
        },
      },
    },
  },
  argTypes: {
    sections: {
      control: 'object',
      description:
        'Groups of pages. A section has an `id`, an optional `label` shown as a heading, an optional `href` that turns the heading into a link, `collapsible` to let people fold it, and its `items`. Each item has an `id`, a `label` and an `href`, plus optional `children`, a `badge` and `disabled`.',
      table: { type: { summary: 'TreeNavSection[]' } },
    },
    currentHref: {
      control: 'text',
      description:
        'The URL of the current page. Its link gets `aria-current="page"` and the branches above it open. Trailing slashes, queries and hashes are ignored when matching.',
      table: { type: { summary: 'string' } },
    },
    expanded: {
      control: 'object',
      description:
        'Ids of the open sections and branches, for controlled use. Pair it with `onExpandedChange`.',
      table: { type: { summary: 'string[]' } },
    },
    defaultExpanded: {
      control: 'object',
      description:
        'Ids open on first render when uncontrolled. By default every section and the branches leading to the current page are open.',
      table: {
        type: { summary: 'string[]' },
        defaultValue: { summary: 'all sections and the current trail' },
      },
    },
    onExpandedChange: {
      action: 'expandedChange',
      description:
        'Called with the new list of open ids when a section or branch opens or closes.',
      table: { type: { summary: '(expanded: string[]) => void' } },
    },
    disabledHint: {
      control: 'text',
      description:
        'Text read by screen readers after a disabled page, so people know why it is not a link.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'coming soon' },
      },
    },
    renderLink: {
      control: { type: 'inline-radio' },
      options: ['anchor', 'router link'],
      mapping: { anchor: anchorLink, 'router link': routerLink },
      description:
        'Renders each page link, for a router link like Next.js `Link`. Gets the item and the props to spread, `href`, `className`, `aria-current` and `children`.',
      table: {
        type: {
          summary: '(item: TreeNavItem, props: TreeNavLinkProps) => ReactNode',
        },
        defaultValue: { summary: 'anchor' },
      },
    },
    'aria-label': {
      control: 'text',
      description: 'Accessible name of the `nav` element.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Pages' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the `nav` element.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    sections: docsSections,
    currentHref: '#switch',
    renderLink: 'anchor' as never,
    'aria-label': 'Documentation',
  },
}

export default meta
type Story = StoryObj<typeof TreeNav>

export const Default: Story = {}

export const DisabledPages: Story = {
  args: {
    sections: [docsSections[2]],
    currentHref: '#checkbox',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Tag input is `disabled`, so it shows as text instead of a link and screen readers hear "coming soon" after it.',
      },
    },
  },
}

export const Controlled: Story = {
  render: args => {
    const [expanded, setExpanded] = useState<string[]>(['components'])
    return (
      <TreeNav
        {...args}
        expanded={expanded}
        onExpandedChange={next => {
          setExpanded(next)
          args.onExpandedChange?.(next)
        }}
      />
    )
  },
  args: { currentHref: undefined },
  parameters: {
    docs: {
      description: {
        story:
          'Only Components starts open. The open ids live in state, so you can save them and restore them on the next visit.',
      },
    },
  },
}

export const Flat: Story = {
  args: {
    sections: [docsSections[0]],
    currentHref: '#start',
  },
}
