import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import {
  HighlightedText,
  SearchDialog,
  type SearchDialogProps,
} from '@/components/search-dialog'
import {
  nestedGroups,
  popularGroups,
  sampleGroups,
} from '@/components/search-dialog/__stories__/searchDialogSample'

jest.setTimeout(20000)

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.scrollIntoView = () => {}
})

const setup = (props: Partial<SearchDialogProps> = {}) => {
  const onSelect = jest.fn()
  const onOpenChange = jest.fn()
  const onShowAll = jest.fn()
  const onQueryChange = jest.fn()
  render(
    <SearchDialog
      open
      onOpenChange={onOpenChange}
      query="button size"
      onQueryChange={onQueryChange}
      groups={sampleGroups}
      onSelect={onSelect}
      onShowAll={onShowAll}
      {...props}
    />
  )
  return { onSelect, onOpenChange, onShowAll, onQueryChange }
}

describe('components/SearchDialog', () => {
  it('connects nested results to the result before them', () => {
    setup({ groups: nestedGroups })
    const options = screen.getAllByRole('option')
    const lines = options.map(
      option => option.querySelectorAll('span[aria-hidden].absolute').length
    )
    expect(lines).toEqual([1, 1, 1, 1, 1])
    expect(options[2].querySelector('.rounded-bl-md')).not.toBeNull()
    expect(options[1].querySelector('.rounded-bl-md')).toBeNull()
    expect(options[4].querySelector('.rounded-bl-md')).not.toBeNull()
  })

  it('shows a result badge next to its title', () => {
    setup({ query: '', groups: popularGroups })
    const option = screen.getByRole('option', { name: /Color/ })
    expect(within(option).getByText('Foundations')).toBeInTheDocument()
  })

  it('opens as a named dialog with a focused search box', () => {
    setup()
    expect(screen.getByRole('dialog', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toHaveFocus()
  })

  it('groups results under their headings with marked matches', () => {
    setup()
    const options = screen.getAllByRole('option')
    expect(options[0]).toHaveTextContent('ButtonSizes')
    expect(screen.getByText('Components')).toBeInTheDocument()
    expect(screen.getByText('Foundations')).toBeInTheDocument()
    const marks = within(options[0])
      .getAllByText((_, node) => node?.tagName === 'MARK')
      .map(node => node.textContent)
    expect(marks).toEqual(['Button', 'Sizes', 'button', 'size'])
  })

  it('selects a result with the keyboard', async () => {
    const user = userEvent.setup()
    const { onSelect } = setup()
    await user.keyboard('{ArrowDown}{Enter}')
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'button-icon-only' })
    )
  })

  it('selects a result with the pointer', async () => {
    const user = userEvent.setup()
    const { onSelect } = setup()
    await user.click(screen.getByRole('option', { name: /Control Sizes/ }))
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'control-sizes' })
    )
  })

  it('offers a show all row when a group has more results', async () => {
    const user = userEvent.setup()
    const { onShowAll } = setup()
    await user.click(
      screen.getByRole('option', { name: 'Show all 7 Components results' })
    )
    expect(onShowAll).toHaveBeenCalledWith('components')
    expect(
      screen.queryByRole('option', { name: /Show all 1 Tokens/ })
    ).not.toBeInTheDocument()
  })

  it('reports typing to the parent', () => {
    const { onQueryChange } = setup()
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'badge' },
    })
    expect(onQueryChange).toHaveBeenCalledWith('badge')
  })

  it('announces the result count politely', () => {
    setup()
    expect(screen.getByRole('status')).toHaveTextContent('10 results')
  })

  it('shows the no results message', () => {
    setup({ groups: [], query: 'xyzzy' })
    expect(screen.getAllByText('No results for “xyzzy”')).toHaveLength(2)
  })

  it('shows the empty groups before anything is typed', () => {
    setup({ groups: popularGroups, query: '' })
    expect(screen.getByText('Popular')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  it('shows the empty content when nothing is typed and there are no groups', () => {
    setup({ groups: [], query: '', emptyContent: <p>Start typing</p> })
    expect(screen.getByText('Start typing')).toBeInTheDocument()
  })

  it('says it is still searching while the full text loads', () => {
    setup({ status: 'partial' })
    expect(screen.getByText('Searching all content…')).toBeInTheDocument()
  })

  it('waits instead of saying no results while loading', () => {
    setup({ groups: [], status: 'loading' })
    expect(screen.queryByText(/No results/)).not.toBeInTheDocument()
    expect(screen.getByText('Searching all content…')).toBeInTheDocument()
  })

  it('offers a retry when the index fails to load', async () => {
    const user = userEvent.setup()
    const onRetry = jest.fn()
    setup({ groups: [], status: 'error', onRetry })
    expect(screen.getByText('Search could not load.')).toBeInTheDocument()
    await user.click(screen.getByRole('option', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('closes from the cancel button', async () => {
    const user = userEvent.setup()
    const { onOpenChange } = setup()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('works as a controlled search box', async () => {
    const user = userEvent.setup()
    const Controlled = () => {
      const [query, setQuery] = useState('')
      return (
        <SearchDialog
          open
          onOpenChange={() => {}}
          query={query}
          onQueryChange={setQuery}
          groups={query ? sampleGroups : popularGroups}
          onSelect={() => {}}
        />
      )
    }
    render(<Controlled />)
    expect(screen.getByText('Popular')).toBeInTheDocument()
    await user.type(screen.getByRole('combobox'), 'size')
    expect(screen.getByText('Components')).toBeInTheDocument()
  })
})

describe('components/HighlightedText', () => {
  const marks = (container: HTMLElement) =>
    [...container.querySelectorAll('mark')].map(node => node.textContent)

  it('wraps each range in a mark', () => {
    const { container } = render(
      <HighlightedText text="Button sizes" ranges={[[0, 6]]} />
    )
    expect(container).toHaveTextContent('Button sizes')
    expect(marks(container)).toEqual(['Button'])
  })

  it('merges overlapping ranges and ignores ranges outside the text', () => {
    const { container } = render(
      <HighlightedText
        text="Control sizes"
        ranges={[
          [8, 11],
          [10, 13],
          [40, 50],
          [3, 3],
        ]}
      />
    )
    expect(marks(container)).toEqual(['sizes'])
  })
})
