import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState, ComponentProps } from 'react'
import { Pagination } from '../Pagination'

const meta: Meta<typeof Pagination> = {
  title: 'UI/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['dev'],
  argTypes: {
    currentPage: { control: 'number' },
    totalCount: { control: 'number' },
    pageSize: { control: 'number' },
    siblingCount: { control: 'number' },
    disabled: { control: 'boolean' },
    size: {
      control: { type: 'inline-radio' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description:
        'Height and text size of every page link, on the same scale as `Button` so the two line up when used together.',
      table: {
        type: { summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'" },
        defaultValue: { summary: 'md' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Pagination>

const PaginationWithState = (args: ComponentProps<typeof Pagination>) => {
  const [page, setPage] = useState(1)
  return (
    <Pagination
      {...args}
      currentPage={page}
      onPageChange={newPage => setPage(newPage)}
    />
  )
}

export const Default: Story = {
  render: args => <PaginationWithState {...args} />,
  args: {
    totalCount: 100,
    pageSize: 10,
    siblingCount: 1,
  },
}

export const ManyPages: Story = {
  render: args => <PaginationWithState {...args} />,
  args: {
    totalCount: 500,
    pageSize: 10,
    siblingCount: 1,
  },
}

export const FewPages: Story = {
  render: args => <PaginationWithState {...args} />,
  args: {
    totalCount: 25,
    pageSize: 10,
  },
}

export const CustomSiblings: Story = {
  render: args => <PaginationWithState {...args} />,
  args: {
    totalCount: 100,
    pageSize: 10,
    siblingCount: 2,
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-md">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
        <PaginationWithState key={size} {...args} size={size} />
      ))}
    </div>
  ),
  args: {
    totalCount: 100,
    pageSize: 10,
    siblingCount: 1,
  },
  parameters: {
    controls: { exclude: ['size'] },
    docs: {
      description: {
        story:
          'Each size matches the height of the `Button` size with the same name.',
      },
    },
  },
}

export const Disabled: Story = {
  render: args => <PaginationWithState {...args} />,
  args: {
    totalCount: 100,
    pageSize: 10,
    currentPage: 5,
    disabled: true,
  },
}
