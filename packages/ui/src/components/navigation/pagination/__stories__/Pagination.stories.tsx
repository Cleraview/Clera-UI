import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState, type ComponentProps } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { Button } from '@/components/button'
import { Card } from '@/components/card'
import {
  Pagination,
  PaginationInfo,
  PaginationJump,
  PaginationNav,
  PaginationPageSelect,
  PaginationPageSize,
  PaginationPages,
  PaginationProvider,
  PAGINATION_COLORS,
  PAGINATION_SHAPES,
  PAGINATION_VARIANTS,
} from '..'

const sizeOptions = ['xs', 'sm', 'md', 'lg', 'xl']

const meta: Meta<typeof Pagination> = {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  parameters: {
    related: [
      {
        title: 'Components/Skeleton',
        text: 'To hold the space while the next page loads, use a {skeleton}.',
      },
    ],
    playground: {
      actions: {
        onPageChange: {
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [page, setPage] = useState(1)'],
            handler: 'setPage',
            bind: { currentPage: 'page' },
          },
        },
      },
    },
    layout: 'centered',
  },
  tags: ['dev', 'category:navigation'],
  argTypes: {
    currentPage: {
      control: 'number',
      description:
        'The active page, starting at 1. Pass it with `onPageChange` to control the page, or use `defaultPage` to let the component keep it.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
    },
    defaultPage: {
      control: 'number',
      description: 'The first active page when the page is not controlled.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '1' } },
    },
    totalCount: {
      control: 'number',
      description: 'The total number of items across every page.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
    },
    pageSize: {
      control: 'number',
      description:
        'Items per page. Pass it with `onPageSizeChange` to control it, or use `defaultPageSize`.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '10' } },
    },
    siblingCount: {
      control: 'number',
      description:
        'How many page numbers show on each side of the active page.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '1' } },
    },
    size: {
      control: { type: 'inline-radio' },
      options: sizeOptions,
      description:
        'Height, padding and text size of every control, on the same scale as `Button`.',
      table: {
        type: { summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'" },
        defaultValue: { summary: 'md' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: PAGINATION_VARIANTS,
      description:
        'How the pages that are not active look. `outline` gives every page a border and `light` a soft fill.',
      table: {
        type: { summary: "'ghost' | 'outline' | 'light'" },
        defaultValue: { summary: 'ghost' },
      },
    },
    shape: {
      control: { type: 'inline-radio' },
      options: PAGINATION_SHAPES,
      description:
        'The shape of each page. `underline` marks the active page with a bottom border only.',
      table: {
        type: { summary: "'rounded' | 'square' | 'circle' | 'underline'" },
        defaultValue: { summary: 'rounded' },
      },
    },
    color: {
      control: { type: 'select' },
      options: PAGINATION_COLORS,
      description: 'The color of the active page.',
      table: {
        type: {
          summary:
            "'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'destructive'",
        },
        defaultValue: { summary: 'primary' },
      },
    },
    accentColor: {
      control: 'color',
      description:
        'Any CSS color for the active page. It overrides `color`, so you can match a brand color.',
      table: { type: { summary: 'string' }, defaultValue: { summary: '-' } },
    },
    accentForegroundColor: {
      control: 'color',
      description:
        'The text color on the active page when you set `accentColor`.',
      table: { type: { summary: 'string' }, defaultValue: { summary: '-' } },
    },
    navigation: {
      control: { type: 'inline-radio' },
      options: ['label', 'icon', 'none'],
      description:
        'How the previous and next buttons show. `icon` keeps only the arrows and `none` hides them.',
      table: {
        type: { summary: "'label' | 'icon' | 'none'" },
        defaultValue: { summary: 'label' },
      },
    },
    showFirstLast: {
      control: 'boolean',
      description: 'Adds buttons that jump to the first and the last page.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    showPrevious: {
      control: 'boolean',
      description:
        'Shows the previous button, and the first page button with `showFirstLast`. Turn it off to place the two sides apart.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    showNext: {
      control: 'boolean',
      description:
        'Shows the next button, and the last page button with `showFirstLast`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    showPages: {
      control: 'boolean',
      description:
        'Shows the page numbers. Turn it off to keep only the arrows.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    previousLabel: {
      control: 'text',
      description: 'Text of the previous button when `navigation` is `label`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Previous' },
      },
    },
    nextLabel: {
      control: 'text',
      description: 'Text of the next button when `navigation` is `label`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Next' },
      },
    },
    firstLabel: {
      control: 'text',
      description:
        'Text of the first page button when `navigation` is `label`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'First' },
      },
    },
    lastLabel: {
      control: 'text',
      description: 'Text of the last page button when `navigation` is `label`.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Last' },
      },
    },
    previousIcon: {
      control: false,
      description: 'Replaces the previous arrow.',
      table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
    },
    nextIcon: {
      control: false,
      description: 'Replaces the next arrow.',
      table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
    },
    firstIcon: {
      control: false,
      description: 'Replaces the first page arrow.',
      table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
    },
    lastIcon: {
      control: false,
      description: 'Replaces the last page arrow.',
      table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
    },
    renderPage: {
      control: false,
      description:
        'Renders the content of each page button. It gets the page number and whether it is active or disabled.',
      table: {
        type: {
          summary:
            '(page: number, state: { active: boolean; disabled: boolean }) => ReactNode',
        },
        defaultValue: { summary: '-' },
      },
    },
    getPageHref: {
      control: false,
      description:
        'Turns every page into a real link with this address, so pages work without JavaScript and can be crawled.',
      table: {
        type: { summary: '(page: number) => string' },
        defaultValue: { summary: '-' },
      },
    },
    hideOnSinglePage: {
      control: 'boolean',
      description: 'Renders nothing when everything fits on one page.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables every control, for example while a page loads.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onPageChange: {
      control: false,
      description: 'Called with the new page number.',
      table: {
        type: { summary: '(page: number) => void' },
        defaultValue: { summary: '-' },
      },
    },
    onPageSizeChange: {
      control: false,
      description: 'Called with the new page size.',
      table: {
        type: { summary: '(pageSize: number) => void' },
        defaultValue: { summary: '-' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Pagination>

const PaginationWithState = (args: ComponentProps<typeof Pagination>) => {
  const [page, setPage] = useState(args.currentPage ?? 1)
  return (
    <Pagination
      {...args}
      currentPage={page}
      onPageChange={newPage => setPage(newPage)}
    />
  )
}

const baseArgs = { totalCount: 100, pageSize: 10, siblingCount: 1 }

export const Default: Story = {
  render: args => <PaginationWithState {...args} />,
  args: baseArgs,
}

export const ManyPages: Story = {
  render: args => <PaginationWithState {...args} />,
  args: { ...baseArgs, totalCount: 500 },
}

export const FewPages: Story = {
  render: args => <PaginationWithState {...args} />,
  args: { totalCount: 25, pageSize: 10 },
}

export const CustomSiblings: Story = {
  render: args => <PaginationWithState {...args} />,
  args: { ...baseArgs, siblingCount: 2 },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-md">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
        <div key={size} className="flex items-center gap-space-md">
          <PaginationWithState {...args} size={size} />
          <Button size={size} variant="outlinePrimary">
            Export
          </Button>
        </div>
      ))}
    </div>
  ),
  args: baseArgs,
  parameters: {
    controls: { exclude: ['size'] },
    docs: {
      description: {
        story:
          'Every size shares its height, padding, text size and weight with the `Button` of the same size.',
      },
    },
  },
}

export const Variants: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-md">
      {PAGINATION_VARIANTS.map(variant => (
        <PaginationWithState key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
  args: baseArgs,
  parameters: {
    controls: { exclude: ['variant'] },
    docs: {
      description: {
        story:
          'The look of the pages that are not active. `ghost` stays quiet, `outline` boxes every page and `light` gives each page a soft fill.',
      },
    },
  },
}

export const Shapes: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-md">
      {PAGINATION_SHAPES.map(shape => (
        <PaginationWithState key={shape} {...args} shape={shape} />
      ))}
    </div>
  ),
  args: { ...baseArgs, variant: 'outline' },
  parameters: {
    controls: { exclude: ['shape'] },
    docs: {
      description: {
        story:
          'Rounded, square, circle, or an underline that marks only the active page.',
      },
    },
  },
}

export const Colors: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-md">
      {PAGINATION_COLORS.map(color => (
        <PaginationWithState key={color} {...args} color={color} />
      ))}
      <PaginationWithState
        {...args}
        accentColor="#0f766e"
        accentForegroundColor="#ffffff"
      />
    </div>
  ),
  args: { ...baseArgs, navigation: 'icon' },
  parameters: {
    controls: { exclude: ['color', 'accentColor', 'accentForegroundColor'] },
    docs: {
      description: {
        story:
          'Pick a theme color with `color`, or pass any CSS color with `accentColor` as the last row does.',
      },
    },
  },
}

export const ArrowsOnly: Story = {
  render: args => (
    <PaginationProvider totalCount={100}>
      <div className="flex items-center gap-space-md">
        <PaginationInfo format="page" />
        <PaginationNav
          size={args.size}
          variant={args.variant}
          shape={args.shape}
        />
      </div>
    </PaginationProvider>
  ),
  args: { variant: 'outline' },
  parameters: {
    docs: {
      description: {
        story:
          '`PaginationNav` keeps only the first, previous, next and last arrows, which suits feeds and compact toolbars.',
      },
    },
  },
}

export const CustomArrowsAndPages: Story = {
  render: args => (
    <PaginationWithState
      {...args}
      previousIcon={<FiArrowLeft />}
      nextIcon={<FiArrowRight />}
      previousLabel="Back"
      nextLabel="Forward"
      renderPage={(page, { active }) => (active ? `Page ${page}` : page)}
    />
  ),
  args: { ...baseArgs, shape: 'circle' },
  parameters: {
    docs: {
      description: {
        story:
          'Swap the arrows with the icon props, rename them with the label props, and change what each page shows with `renderPage`.',
      },
    },
  },
}

export const Disabled: Story = {
  render: args => <PaginationWithState {...args} />,
  args: { ...baseArgs, currentPage: 5, disabled: true },
}

export const RowsPerPageWithRange: Story = {
  render: () => (
    <PaginationProvider totalCount={248} defaultPageSize={10}>
      <div className="flex w-[640px] items-center justify-between gap-space-md">
        <PaginationPageSize options={[10, 25, 50]} />
        <div className="flex items-center gap-space-md">
          <PaginationInfo />
          <PaginationNav variant="outline" />
        </div>
      </div>
    </PaginationProvider>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'A rows per page select, the visible range, and first, previous, next and last arrows. A common table footer.',
      },
    },
  },
}

export const OutlineButtons: Story = {
  render: args => <PaginationWithState {...args} />,
  args: { ...baseArgs, variant: 'outline', showFirstLast: true },
  parameters: {
    docs: {
      description: {
        story: 'Every page and arrow gets a border with `variant="outline"`.',
      },
    },
  },
}

export const PageSelectWithFirstLast: Story = {
  render: () => (
    <PaginationProvider totalCount={500}>
      <div className="flex items-center gap-space-sm">
        <PaginationNav variant="outline" showNext={false} />
        <PaginationPageSelect />
        <PaginationNav variant="outline" showPrevious={false} />
      </div>
    </PaginationProvider>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'A page select between the arrows lets people reach any page in two clicks.',
      },
    },
  },
}

export const GoToPage: Story = {
  render: () => (
    <PaginationProvider totalCount={500} defaultPage={12}>
      <div className="flex flex-wrap items-center gap-space-md">
        <PaginationPages navigation="icon" />
        <PaginationJump />
      </div>
    </PaginationProvider>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Numbered pages with a go to page field. Press Enter or Go, and numbers outside the range land on the nearest page.',
      },
    },
  },
}

export const InfoPagesAndPerPage: Story = {
  render: () => (
    <PaginationProvider totalCount={1240} defaultPage={6} defaultPageSize={20}>
      <div className="flex w-[880px] items-center justify-between gap-space-md">
        <PaginationInfo />
        <PaginationPages navigation="icon" />
        <PaginationPageSize options={[20, 50, 100]} label="Per page" />
      </div>
    </PaginationProvider>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Page info on the left, numbered pages with ellipsis in the middle, and a per page select on the right.',
      },
    },
  },
}

export const InCard: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-space-md">
      <Card bordered roundedSize="lg" padding="sm" className="w-fit">
        <Card.Content>
          <PaginationProvider totalCount={100}>
            <PaginationPages />
          </PaginationProvider>
        </Card.Content>
      </Card>
      <Card bordered roundedSize="lg" padding="sm" className="w-[640px]">
        <Card.Content className="flex items-center justify-between gap-space-md">
          <PaginationProvider totalCount={248}>
            <PaginationInfo />
            <PaginationPages navigation="icon" />
          </PaginationProvider>
        </Card.Content>
      </Card>
    </div>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'The pages and arrows sit inside a `Card` with `bordered`, which turns the card into a plain frame for any content.',
      },
    },
  },
}

export const CenteredInfo: Story = {
  render: () => (
    <PaginationProvider totalCount={120}>
      <div className="flex w-[560px] items-center justify-between">
        <PaginationNav
          showFirstLast={false}
          showNext={false}
          navigation="label"
          variant="outline"
        />
        <PaginationInfo format="page" />
        <PaginationNav
          showFirstLast={false}
          showPrevious={false}
          navigation="label"
          variant="outline"
        />
      </div>
    </PaginationProvider>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Previous and next on the sides with the page info in the center.',
      },
    },
  },
}
