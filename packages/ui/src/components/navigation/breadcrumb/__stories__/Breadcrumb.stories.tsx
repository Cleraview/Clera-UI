import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiFolder, FiHome, FiSlash } from 'react-icons/fi'
import { action } from 'storybook/actions'
import { Breadcrumb, type BreadcrumbItem, type BreadcrumbLinkProps } from '..'

const noop = (event: React.MouseEvent<HTMLElement>) => event.preventDefault()

const pages: BreadcrumbItem[] = [
  { label: 'Home', href: '#home', onClick: noop },
  { label: 'Projects', href: '#projects', onClick: noop },
  { label: 'Clera Design System', href: '#clera', onClick: noop },
  { label: 'Settings', href: '#settings', onClick: noop },
  { label: 'Members' },
]

const withIcons: BreadcrumbItem[] = [
  { label: 'Home', href: '#home', icon: <FiHome />, onClick: noop },
  { label: 'Documents', href: '#documents', icon: <FiFolder />, onClick: noop },
  { label: 'Quarterly report.pdf' },
]

const routerLink = (item: BreadcrumbItem, props: BreadcrumbLinkProps) => (
  <a
    {...props}
    data-router-link=""
    onClick={event => {
      event.preventDefault()
      action('navigate')(item.href)
    }}
  />
)

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['dev', 'category:navigation'],
  parameters: {
    related: [
      {
        title: 'Components/Navigation/Tree Nav',
        text: 'To browse a deep hierarchy, use a {tree nav}.',
      },
      {
        title: 'Components/Navigation/Menu',
        text: 'For top level site navigation, use a {navigation menu}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          separator: {
            chevron: null,
            slash: {
              jsx: '<FiSlash />',
              imports: ["import { FiSlash } from 'react-icons/fi'"],
            },
            text: { jsx: '"/"' },
          },
          renderLink: {
            anchor: null,
            'router link': {
              jsx: '(item, props) => <Link {...props} href={item.href ?? "#"} />',
              imports: ["import Link from 'next/link'"],
            },
          },
        },
      },
    },
  },
  argTypes: {
    items: {
      control: 'object',
      description:
        'Pages from the top level down to the current page. Each has a `label` and an `href`, an `onClick` or both, plus an optional `icon` and `id`. The last item is the current page and is never a link.',
      table: { type: { summary: 'BreadcrumbItem[]' } },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Text size. `sm` is 12px and `md` is 14px.',
      table: {
        type: { summary: "'sm' | 'md'" },
        defaultValue: { summary: 'md' },
      },
    },
    separator: {
      control: { type: 'inline-radio' },
      options: ['chevron', 'slash', 'text'],
      mapping: { chevron: undefined, slash: <FiSlash />, text: '/' },
      description:
        'What goes between items. Takes text or an icon. It is hidden from screen readers.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'chevron' },
      },
    },
    maxItems: {
      control: { type: 'number', min: 2, max: 6 },
      description:
        'When there are more items than this, the middle ones collapse into a menu.',
      table: { type: { summary: 'number' } },
    },
    itemsBeforeCollapse: {
      control: { type: 'number', min: 0, max: 3 },
      description: 'How many items stay before the collapsed menu.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    itemsAfterCollapse: {
      control: { type: 'number', min: 1, max: 3 },
      description:
        'How many items stay after the collapsed menu, counting the current page.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    collapsedLabel: {
      control: 'text',
      description:
        'Accessible name of the button that opens the collapsed menu.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Show hidden pages' },
      },
    },
    renderLink: {
      control: { type: 'inline-radio' },
      options: ['anchor', 'router link'],
      mapping: { anchor: undefined, 'router link': routerLink },
      description:
        'Renders each link, for a router link like Next.js `Link`. Gets the item and the props to spread, `href`, `className`, `onClick` and `children`.',
      table: {
        type: {
          summary:
            '(item: BreadcrumbItem, props: BreadcrumbLinkProps) => ReactNode',
        },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the `nav` element.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    items: pages,
    size: 'md',
    separator: 'chevron' as never,
  },
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Default: Story = {}

export const WithIcons: Story = {
  args: { items: withIcons },
}

export const Collapsed: Story = {
  args: {
    maxItems: 3,
    itemsAfterCollapse: 2,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Five pages with `maxItems` set to 3. Home stays, the middle pages move into the menu, and the last two stay visible.',
      },
    },
  },
}

export const Separators: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      <Breadcrumb {...args} />
      <Breadcrumb {...args} separator="/" />
      <Breadcrumb {...args} separator={<FiSlash />} />
    </div>
  ),
  args: { items: pages.slice(2) },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col gap-space-sm">
      <Breadcrumb {...args} size="sm" />
      <Breadcrumb {...args} size="md" />
    </div>
  ),
  args: { items: withIcons },
}

export const LongLabels: Story = {
  args: {
    items: [
      { label: 'Home', href: '#home', onClick: noop },
      {
        label: 'A folder with a very long name that keeps going',
        href: '#folder',
        onClick: noop,
      },
      { label: 'Another document with a long and descriptive title.pdf' },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Labels longer than 240px end with an ellipsis, and the list wraps to a new line when it runs out of room.',
      },
    },
  },
}
