import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { action } from 'storybook/actions'
import { Button } from '@/components/button'
import { SearchDialog, type SearchDialogProps } from '..'
import { nestedGroups, popularGroups, sampleGroups } from './searchDialogSample'

type DemoArgs = SearchDialogProps & {
  initialQuery?: string
  filter?: boolean
}

const filterGroups = (query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return popularGroups
  return sampleGroups
    .map(group => ({
      ...group,
      results: group.results.filter(result =>
        words.every(word =>
          [result.title, result.subtitle, result.excerpt]
            .join(' ')
            .toLowerCase()
            .includes(word)
        )
      ),
    }))
    .filter(group => group.results.length)
}

const SearchDialogDemo = ({
  initialQuery = '',
  filter = true,
  groups,
  ...args
}: DemoArgs) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState(initialQuery)
  return (
    <>
      <Button
        variant="outlineSecondary"
        icon={<FiSearch aria-hidden />}
        onClick={() => setOpen(true)}
      >
        Search docs
      </Button>
      <SearchDialog
        {...args}
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        groups={filter ? filterGroups(query) : groups}
        onSelect={result => {
          action('select')(result.id)
          setOpen(false)
        }}
        onShowAll={action('showAll')}
        onRetry={action('retry')}
      />
    </>
  )
}

const meta: Meta<DemoArgs> = {
  title: 'Components/Search Dialog',
  component: SearchDialog,
  tags: ['dev', 'category:overlays'],
  render: args => <SearchDialogDemo {...args} />,
  args: {
    open: false,
    onOpenChange: () => undefined,
    query: '',
    onQueryChange: () => undefined,
    groups: [],
    onSelect: () => undefined,
  },
  parameters: {
    related: [
      {
        title: 'Components/Command',
        text: 'To run actions by name, use a {command} menu.',
      },
      {
        title: 'Components/Form/Combo Box',
        text: 'To search inside a form field, use a {combo box}.',
      },
    ],
    layout: 'centered',
    docs: {
      description: {
        component:
          'A search box in a dialog that lists grouped results with the matched words marked. It shows what you give it, so connect it to any search index.',
      },
    },
  },
  argTypes: {
    query: {
      control: false,
      description:
        'The text in the search box. The dialog is controlled, so keep it in state.',
      table: { type: { summary: 'string' } },
    },
    onQueryChange: {
      control: false,
      description:
        'Called with the new text on every keystroke. Run your search here.',
      table: { type: { summary: '(query: string) => void' } },
    },
    groups: {
      control: false,
      description:
        'Results in groups. Each group has an `id`, a `label`, its `results` and an optional `total`. Each result has an `id`, a `title`, an optional `subtitle`, `excerpt`, `icon`, `badge`, `nested` and match ranges for each text.',
      table: { type: { summary: 'SearchDialogGroup[]' } },
    },
    open: {
      control: false,
      description: 'Whether the dialog is open.',
      table: { type: { summary: 'boolean' } },
    },
    onOpenChange: {
      control: false,
      description:
        'Called when the dialog opens or closes, from Escape, the overlay or the cancel button.',
      table: { type: { summary: '(open: boolean) => void' } },
    },
    onSelect: {
      control: false,
      description: 'Called with the result picked by click or Enter.',
      table: { type: { summary: '(result: SearchDialogResult) => void' } },
    },
    onShowAll: {
      control: false,
      description:
        'Called with a group id from the show all row. The row appears when a group has a `total` larger than its results.',
      table: { type: { summary: '(groupId: string) => void' } },
    },
    status: {
      control: 'select',
      options: ['idle', 'loading', 'partial', 'ready', 'error'],
      description:
        'Where your index is. `loading` waits instead of saying no results, `partial` notes that more content is still loading and `error` shows the error text with a retry.',
      table: {
        type: { summary: "'idle' | 'loading' | 'partial' | 'ready' | 'error'" },
        defaultValue: { summary: 'ready' },
      },
    },
    onRetry: {
      control: false,
      description: 'Called from the retry row shown when `status` is `error`.',
      table: { type: { summary: '() => void' } },
    },
    emptyContent: {
      control: false,
      description:
        'Shown before anything is typed when there are no groups. Pass groups instead to offer links people can pick.',
      table: { type: { summary: 'ReactNode' } },
    },
    label: {
      control: 'text',
      description: 'Accessible name of the dialog and the search box.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Search' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder in the search box.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Search' },
      },
    },
    closeLabel: {
      control: 'text',
      description: 'Text of the close button shown on small screens.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Cancel' },
      },
    },
    partialLabel: {
      control: 'text',
      description: 'Note shown while results are still loading.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Searching all content…' },
      },
    },
    errorLabel: {
      control: 'text',
      description: 'Text shown when the index fails to load.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Search could not load.' },
      },
    },
    retryLabel: {
      control: 'text',
      description: 'Text of the retry row.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Retry' },
      },
    },
    noResults: {
      control: false,
      description: 'Message for a query without results.',
      table: {
        type: { summary: '(query: string) => ReactNode' },
        defaultValue: { summary: 'No results for “query”' },
      },
    },
    resultsLabel: {
      control: false,
      description:
        'Text announced to screen readers and shown in the footer with the result count.',
      table: {
        type: { summary: '(count: number) => string' },
        defaultValue: { summary: 'N results' },
      },
    },
    showAllLabel: {
      control: false,
      description: 'Text of the show all row for a group.',
      table: {
        type: { summary: '(group: SearchDialogGroup) => string' },
        defaultValue: { summary: 'Show all N label results' },
      },
    },
    showHints: {
      control: 'boolean',
      description: 'Shows the keyboard hints footer on larger screens.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the dialog panel.',
      table: { type: { summary: 'string' } },
    },
    initialQuery: { table: { disable: true } },
    filter: { table: { disable: true } },
  },
}

export default meta

type Story = StoryObj<DemoArgs>

export const Playground: Story = {
  args: { placeholder: 'Search components, hooks and tokens', status: 'ready' },
}

export const Results: Story = {
  args: { initialQuery: 'button size' },
}

export const PagesAndSections: Story = {
  args: { initialQuery: 'button size', filter: false, groups: nestedGroups },
  parameters: {
    docs: {
      description: {
        story:
          'Set `nested` on results that belong to the result before them. A line runs from the parent icon to the last nested result, so sections read as part of their page.',
      },
    },
  },
}

export const Partial: Story = {
  args: { initialQuery: 'button size', status: 'partial' },
}

export const NoResults: Story = {
  args: { initialQuery: 'xyzzy', filter: false },
}

export const Failed: Story = {
  args: { initialQuery: 'button', filter: false, status: 'error' },
}
