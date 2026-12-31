import { useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Input } from '@/components/form'
import { useTextHighlight } from '..'

const ARTICLE = [
  'Buttons start actions. Pick a size that matches the controls around it, and keep one primary button per view so the main action is easy to find.',
  'Icon only buttons need an accessible name. Pass a label so screen readers announce what the button does.',
  'Loading buttons keep their width and stay focusable while the action runs.',
]

const TextHighlightDemo = ({ initialQuery = 'button size' }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState(initialQuery)
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  useTextHighlight(ref, terms, { clearOnInteraction: false })

  return (
    <div className="flex w-[32rem] max-w-full flex-col gap-space-md">
      <Input
        label="Words to highlight"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      <div
        ref={ref}
        className="flex flex-col gap-space-sm text-ds-body-md text-ds-default"
      >
        {ARTICLE.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}

const meta: Meta<typeof TextHighlightDemo> = {
  title: 'Hooks/Utilities/useTextHighlight',
  component: TextHighlightDemo,
  tags: ['dev'],
  render: args => <TextHighlightDemo key={args.initialQuery} {...args} />,
  parameters: {
    related: [
      {
        title: 'Components/Search Dialog',
        text: 'To search pages with matches highlighted, use a {search dialog}.',
      },
    ],
    layout: 'centered',
  },
  argTypes: {
    initialQuery: {
      control: 'text',
      description: 'Words highlighted when the story opens.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'button size' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof TextHighlightDemo>

export const Default: Story = {}

export const Prefix: Story = {
  args: { initialQuery: 'acce focus' },
}
