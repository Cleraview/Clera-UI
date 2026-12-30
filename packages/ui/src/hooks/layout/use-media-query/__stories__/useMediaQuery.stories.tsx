import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useMediaQuery } from '..'

type DemoProps = { query: string; serverValue?: boolean }

const QueryDemo = ({ query, serverValue }: DemoProps) => {
  const matches = useMediaQuery(query, serverValue)
  return (
    <div className="flex w-80 flex-col gap-space-xs rounded-md border border-ds-input p-space-sm">
      <code className="text-ds-label-sm text-ds-subtle">{query}</code>
      <span
        className={
          matches
            ? 'text-ds-label-lg font-semibold text-ds-success'
            : 'text-ds-label-lg font-semibold text-ds-subtle'
        }
      >
        {matches ? 'Matches' : 'Does not match'}
      </span>
    </div>
  )
}

const meta: Meta<typeof QueryDemo> = {
  title: 'Hooks/Layout/useMediaQuery',
  component: QueryDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Layout/useElementSize',
        text: "To respond to an element's size instead, use {useElementSize}.",
      },
      {
        title: 'Hooks/Motion/useReducedMotion',
        text: 'For the motion preference only, use {useReducedMotion}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
  },
  argTypes: {
    query: {
      control: 'text',
      description: 'Any CSS media query.',
    },
    serverValue: {
      control: 'boolean',
      description: 'The value used on the server and during hydration.',
    },
  },
  args: {
    query: '(min-width: 768px)',
    serverValue: false,
  },
}

export default meta
type Story = StoryObj<typeof QueryDemo>

export const Default: Story = {}

export const CommonQueries: Story = {
  render: () => (
    <div className="flex flex-col gap-space-sm">
      <QueryDemo query="(min-width: 768px)" />
      <QueryDemo query="(prefers-color-scheme: dark)" />
      <QueryDemo query="(hover: hover) and (pointer: fine)" />
      <QueryDemo query="(orientation: portrait)" />
    </div>
  ),
}
